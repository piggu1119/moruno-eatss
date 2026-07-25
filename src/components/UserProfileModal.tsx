import React, { useState, useEffect } from 'react';
import { 
  X, User as UserIcon, MapPin, Clock, LogOut, Plus, Trash2, Edit2, 
  Check, ChevronRight, ShoppingBag, Phone, Mail, Calendar, ShieldCheck,
  AlertCircle
} from 'lucide-react';
import { UserProfile, SavedAddress, CustomerOrder, CartItem } from '../types';
import { 
  updateUserProfileData, 
  saveUserAddress, 
  deleteUserAddress, 
  fetchUserOrdersFromFirestore, 
  logOutUser 
} from '../lib/firebase';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile | null;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  onReorder?: (items: CartItem[]) => void;
  onTrackOrderClick?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  setUserProfile,
  onReorder,
  onTrackOrderClick,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'orders'>('profile');
  
  // Profile edit states
  const [displayName, setDisplayName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [profileMessage, setProfileMessage] = useState<string | null>(null);

  // Address edit modal state
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<SavedAddress | null>(null);
  const [addressLabel, setAddressLabel] = useState('Home');
  const [street, setStreet] = useState('');
  const [suburb, setSuburb] = useState('Moruya');
  const [postcode, setPostcode] = useState('2537');
  const [instructions, setInstructions] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  // Past orders state
  const [pastOrders, setPastOrders] = useState<CustomerOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  useEffect(() => {
    if (userProfile) {
      setDisplayName(userProfile.displayName || '');
      setPhone(userProfile.phone || '');
    }
  }, [userProfile]);

  useEffect(() => {
    if (isOpen && userProfile && activeTab === 'orders') {
      loadPastOrders();
    }
  }, [isOpen, userProfile, activeTab]);

  const loadPastOrders = async () => {
    if (!userProfile) return;
    setLoadingOrders(true);
    try {
      const orders = await fetchUserOrdersFromFirestore(userProfile.uid);
      setPastOrders(orders);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  if (!isOpen || !userProfile) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setProfileMessage(null);
    try {
      await updateUserProfileData(userProfile.uid, { displayName, phone });
      setUserProfile((prev) => prev ? { ...prev, displayName, phone } : null);
      setProfileMessage('Profile updated successfully!');
      setTimeout(() => setProfileMessage(null), 3000);
    } catch (err: any) {
      console.error(err);
      setProfileMessage('Failed to update profile.');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleOpenAddressModal = (addr?: SavedAddress) => {
    if (addr) {
      setEditingAddress(addr);
      setAddressLabel(addr.label);
      setStreet(addr.street);
      setSuburb(addr.suburb);
      setPostcode(addr.postcode);
      setInstructions(addr.instructions || '');
      setIsDefault(!!addr.isDefault);
    } else {
      setEditingAddress(null);
      setAddressLabel('Home');
      setStreet('');
      setSuburb('Moruya');
      setPostcode('2537');
      setInstructions('');
      setIsDefault(userProfile.savedAddresses?.length === 0);
    }
    setIsAddressModalOpen(true);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!street) return;

    setIsSavingAddress(true);
    try {
      const addrToSave: SavedAddress = {
        id: editingAddress ? editingAddress.id : `addr-${Date.now()}`,
        label: addressLabel,
        street,
        suburb,
        postcode,
        instructions,
        isDefault,
      };

      const updatedList = await saveUserAddress(userProfile.uid, addrToSave);
      if (updatedList) {
        setUserProfile((prev) => prev ? { ...prev, savedAddresses: updatedList } : null);
      }
      setIsAddressModalOpen(false);
    } catch (err) {
      console.error('Error saving address:', err);
    } finally {
      setIsSavingAddress(false);
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    if (!confirm('Are you sure you want to delete this address?')) return;
    try {
      const updatedList = await deleteUserAddress(userProfile.uid, addressId);
      if (updatedList) {
        setUserProfile((prev) => prev ? { ...prev, savedAddresses: updatedList } : null);
      }
    } catch (err) {
      console.error('Error deleting address:', err);
    }
  };

  const handleSignOut = async () => {
    try {
      await logOutUser();
      setUserProfile(null);
      onClose();
    } catch (err) {
      console.error('Failed to log out:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#0F0F12] border border-stone-800 rounded-3xl shadow-2xl overflow-hidden text-stone-100 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-800 bg-[#1A1A1E]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-stone-950 font-black text-xl flex items-center justify-center shadow-lg border border-amber-400/30">
              {userProfile.displayName ? userProfile.displayName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h3 className="font-bold text-lg text-amber-400">{userProfile.displayName || 'My Account'}</h3>
              <p className="text-xs text-stone-400 flex items-center gap-1">
                <Mail className="w-3 h-3 text-amber-500" />
                <span>{userProfile.email}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-stone-800 bg-[#0A0A0B] px-4">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'profile'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-[#1A1A1E]/50'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>Profile Details</span>
          </button>
          
          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'addresses'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-[#1A1A1E]/50'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
            <span className="bg-stone-800 text-stone-300 px-1.5 py-0.5 rounded-full text-[10px]">
              {userProfile.savedAddresses?.length || 0}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
              activeTab === 'orders'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-[#1A1A1E]/50'
                : 'text-stone-400 hover:text-stone-200'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Past Orders</span>
          </button>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          
          {/* TAB 1: PROFILE DETAILS */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-5">
              {profileMessage && (
                <div className="p-3 rounded-xl bg-amber-950/60 border border-amber-800/60 text-amber-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-amber-400" />
                  <span>{profileMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Full Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0412 345 678"
                      className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Email Address (Account ID)</label>
                <div className="relative opacity-70">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-500" />
                  <input
                    type="email"
                    disabled
                    value={userProfile.email}
                    className="w-full bg-stone-900 border border-stone-800 rounded-xl pl-9 pr-3 py-2.5 text-sm text-stone-400 cursor-not-allowed"
                  />
                </div>
              </div>

              <div className="p-4 bg-[#1A1A1E] rounded-2xl border border-stone-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-xs font-bold text-stone-200">Account Security</p>
                    <p className="text-[11px] text-stone-400">Protected by Firebase Authentication & Encryption</p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-800 px-2 py-1 rounded-full font-bold uppercase">
                  Verified
                </span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="px-4 py-2.5 rounded-xl border border-red-900/60 bg-red-950/30 hover:bg-red-950 text-red-400 text-xs font-bold transition-all flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>

                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded-xl text-sm transition-all shadow-md active:scale-95 disabled:opacity-50"
                >
                  {isSavingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase font-extrabold tracking-wider text-amber-500">
                  Your Delivery Locations
                </h4>
                <button
                  onClick={() => handleOpenAddressModal()}
                  className="px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Address</span>
                </button>
              </div>

              {(!userProfile.savedAddresses || userProfile.savedAddresses.length === 0) ? (
                <div className="p-8 text-center bg-[#1A1A1E] rounded-2xl border border-stone-800">
                  <MapPin className="w-10 h-10 text-stone-600 mx-auto mb-2" />
                  <p className="text-sm font-bold text-stone-300">No saved addresses yet</p>
                  <p className="text-xs text-stone-500 mb-4">Save addresses to checkout faster in Moruya, Broulee, & Moruya Heads.</p>
                  <button
                    onClick={() => handleOpenAddressModal()}
                    className="px-4 py-2 bg-amber-500 text-stone-950 font-bold rounded-xl text-xs"
                  >
                    Add Address Now
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {userProfile.savedAddresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-4 bg-[#1A1A1E] rounded-2xl border border-stone-800 hover:border-amber-500/50 transition-all flex flex-col justify-between relative group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-stone-800 text-amber-400 border border-amber-500/30">
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm font-bold text-stone-100">{addr.street}</p>
                        <p className="text-xs text-stone-400">{addr.suburb}, NSW {addr.postcode}</p>
                        {addr.instructions && (
                          <p className="text-[11px] text-amber-400/80 italic mt-2 bg-amber-950/20 p-2 rounded-lg border border-amber-900/30">
                            "{addr.instructions}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-end gap-2 mt-4 pt-2 border-t border-stone-800/60">
                        <button
                          onClick={() => handleOpenAddressModal(addr)}
                          className="p-1.5 text-stone-400 hover:text-amber-400 hover:bg-stone-800 rounded-lg text-xs flex items-center gap-1 transition-colors"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="p-1.5 text-stone-400 hover:text-red-400 hover:bg-stone-800 rounded-lg text-xs flex items-center gap-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: PAST ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-amber-500">
                Order History & Past Receipts
              </h4>

              {loadingOrders ? (
                <div className="p-8 text-center">
                  <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                  <p className="text-xs text-stone-400">Loading order history from Firestore...</p>
                </div>
              ) : pastOrders.length === 0 ? (
                <div className="p-8 text-center bg-[#1A1A1E] rounded-2xl border border-stone-800">
                  <ShoppingBag className="w-10 h-10 text-stone-600 mx-auto mb-2" />
                  <p className="text-sm font-bold text-stone-300">No past orders found</p>
                  <p className="text-xs text-stone-500">Place an order today to view live tracking and receipt history here!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pastOrders.map((ord) => (
                    <div
                      key={ord.orderId}
                      className="p-5 bg-[#1A1A1E] rounded-2xl border border-stone-800 hover:border-stone-700 transition-all space-y-3"
                    >
                      {/* Top status bar */}
                      <div className="flex items-center justify-between pb-3 border-b border-stone-800/80">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-amber-400 font-bold">#{ord.orderId}</span>
                            <span className="text-xs text-stone-400">
                              {new Date(ord.createdAt).toLocaleDateString([], {
                                month: 'short',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                          </div>
                          <p className="text-xs text-stone-300 mt-0.5">
                            {ord.orderType === 'delivery' ? `Delivery to: ${ord.deliveryAddress}` : 'Store Pickup'}
                          </p>
                        </div>

                        <div className="text-right">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                              ord.status === 'delivered'
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-800'
                                : 'bg-amber-950 text-amber-400 border border-amber-800'
                            }`}
                          >
                            {ord.status.replace(/_/g, ' ')}
                          </span>
                          <p className="text-sm font-black text-amber-400 mt-1">${ord.total.toFixed(2)}</p>
                        </div>
                      </div>

                      {/* Items list */}
                      <div className="space-y-1.5">
                        {ord.items.map((it) => (
                          <div key={it.cartItemId} className="flex justify-between items-center text-xs text-stone-300">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-amber-400">{it.quantity}x</span>
                              <span>{it.menuItem.name}</span>
                              {it.selectedOptions.length > 0 && (
                                <span className="text-[10px] text-stone-500">
                                  ({it.selectedOptions.map((o) => o.optionName).join(', ')})
                                </span>
                              )}
                            </div>
                            <span className="font-mono text-stone-400">${it.totalPrice.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center justify-end gap-3 pt-3 border-t border-stone-800/80">
                        {onReorder && (
                          <button
                            onClick={() => {
                              onReorder(ord.items);
                              onClose();
                            }}
                            className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black rounded-xl text-xs transition-all flex items-center gap-1.5 shadow"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>Re-Order All Items</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* INNER MODAL: ADD / EDIT ADDRESS */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-[#0F0F12] border border-stone-800 rounded-2xl p-6 shadow-2xl text-stone-100 space-y-4">
            <div className="flex justify-between items-center border-b border-stone-800 pb-3">
              <h4 className="font-bold text-amber-400">
                {editingAddress ? 'Edit Address' : 'Add New Delivery Address'}
              </h4>
              <button
                onClick={() => setIsAddressModalOpen(false)}
                className="text-stone-400 hover:text-stone-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddress} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Address Label</label>
                <div className="flex gap-2">
                  {['Home', 'Work', 'Beach House', 'Other'].map((lbl) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => setAddressLabel(lbl)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        addressLabel === lbl
                          ? 'bg-amber-500 text-stone-950 border-amber-400'
                          : 'bg-[#1A1A1E] text-stone-400 border-stone-800 hover:text-stone-200'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 73 Vulcan St"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Suburb / Town</label>
                  <input
                    type="text"
                    required
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-300 mb-1">Postcode</label>
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-300 mb-1">Delivery Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="e.g. Ring doorbell, leave at side gate..."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="w-full bg-[#1A1A1E] border border-stone-800 rounded-xl px-3 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-500 resize-none"
                ></textarea>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="set-default"
                  checked={isDefault}
                  onChange={(e) => setIsDefault(e.target.checked)}
                  className="rounded bg-[#1A1A1E] border-stone-800 text-amber-500 focus:ring-amber-500"
                />
                <label htmlFor="set-default" className="text-xs text-stone-300">
                  Set as default delivery address
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-800">
                <button
                  type="button"
                  onClick={() => setIsAddressModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs text-stone-400 hover:text-stone-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSavingAddress}
                  className="px-5 py-2 bg-amber-500 text-stone-950 font-bold rounded-xl text-xs hover:bg-amber-400"
                >
                  {isSavingAddress ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
