import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  GoogleAuthProvider, 
  signInWithPopup, 
  updateProfile as updateAuthProfile,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import { UserProfile, SavedAddress, CustomerOrder } from '../types';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const auth = getAuth(app);
export const db = firebaseConfig.firestoreDatabaseId && firebaseConfig.firestoreDatabaseId !== '(default)'
  ? getFirestore(app, firebaseConfig.firestoreDatabaseId)
  : getFirestore(app);

// Initialize or fetch user profile doc in Firestore
export const syncUserProfile = async (user: User, extraData?: { displayName?: string; phone?: string }): Promise<UserProfile> => {
  const userRef = doc(db, 'users', user.uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    const data = snap.data() as UserProfile;
    // Update phone if provided
    if (extraData?.phone && !data.phone) {
      await updateDoc(userRef, { phone: extraData.phone });
      data.phone = extraData.phone;
    }
    return data;
  } else {
    const newProfile: UserProfile = {
      uid: user.uid,
      email: user.email || '',
      displayName: extraData?.displayName || user.displayName || user.email?.split('@')[0] || 'Customer',
      phone: extraData?.phone || '',
      savedAddresses: [
        {
          id: 'def-1',
          label: 'Home',
          street: '73 Vulcan St',
          suburb: 'Moruya',
          postcode: '2537',
          instructions: 'Leave at front door near planter',
          isDefault: true,
        }
      ],
      createdAt: new Date().toISOString(),
    };
    await setDoc(userRef, newProfile);
    return newProfile;
  }
};

// Auth helper functions
export const signUpUser = async (email: string, pass: string, name: string, phone: string = '') => {
  const cred = await createUserWithEmailAndPassword(auth, email, pass);
  if (cred.user) {
    await updateAuthProfile(cred.user, { displayName: name });
    const profile = await syncUserProfile(cred.user, { displayName: name, phone });
    return { user: cred.user, profile };
  }
  throw new Error('User creation failed');
};

export const signInUser = async (email: string, pass: string) => {
  const cred = await signInWithEmailAndPassword(auth, email, pass);
  const profile = await syncUserProfile(cred.user);
  return { user: cred.user, profile };
};

export const signInWithGoogle = async () => {
  const provider = new GoogleAuthProvider();
  const cred = await signInWithPopup(auth, provider);
  const profile = await syncUserProfile(cred.user);
  return { user: cred.user, profile };
};

export const logOutUser = async () => {
  await signOut(auth);
};

export const resetUserPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};

// Profile & Address management
export const updateUserProfileData = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, data);
};

export const saveUserAddress = async (uid: string, address: SavedAddress) => {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return;

  const currentProfile = snap.data() as UserProfile;
  let addresses = currentProfile.savedAddresses || [];

  // If this address is set as default, clear other defaults
  if (address.isDefault) {
    addresses = addresses.map(a => ({ ...a, isDefault: false }));
  }

  const existingIdx = addresses.findIndex(a => a.id === address.id);
  if (existingIdx >= 0) {
    addresses[existingIdx] = address;
  } else {
    addresses.push(address);
  }

  await updateDoc(userRef, { savedAddresses: addresses });
  return addresses;
};

export const deleteUserAddress = async (uid: string, addressId: string) => {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return;

  const currentProfile = snap.data() as UserProfile;
  const addresses = (currentProfile.savedAddresses || []).filter(a => a.id !== addressId);
  await updateDoc(userRef, { savedAddresses: addresses });
  return addresses;
};

// Order saving & history fetching
export const saveOrderToFirestore = async (userId: string, order: CustomerOrder) => {
  try {
    const userOrdersRef = collection(db, 'users', userId, 'orders');
    const docData = {
      ...order,
      userId,
      firestoreCreatedAt: new Date().toISOString(),
    };
    await setDoc(doc(userOrdersRef, order.orderId), docData);

    // Also write to top-level orders collection for safety
    const topOrdersRef = doc(db, 'orders', order.orderId);
    await setDoc(topOrdersRef, docData);
  } catch (err) {
    console.error('Error saving order to Firestore:', err);
  }
};

export const fetchUserOrdersFromFirestore = async (userId: string): Promise<CustomerOrder[]> => {
  try {
    const userOrdersRef = collection(db, 'users', userId, 'orders');
    const q = query(userOrdersRef, orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    const orders: CustomerOrder[] = [];
    snap.forEach((docSnap) => {
      orders.push(docSnap.data() as CustomerOrder);
    });
    return orders;
  } catch (err) {
    console.error('Error fetching orders:', err);
    return [];
  }
};
