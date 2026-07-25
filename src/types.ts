export type DietaryTag = 'Vegetarian' | 'Gluten-Free' | 'Popular' | 'Spicy' | 'Chef-Special' | 'Halal';

export type CategoryId = 'all' | 'burgers' | 'seafood' | 'loaded-fries' | 'drinks' | 'desserts';

export interface CustomizationOption {
  id: string;
  name: string;
  price: number;
}

export interface CustomizationGroup {
  id: string;
  name: string;
  required: boolean;
  maxSelect?: number;
  options: CustomizationOption[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number; // in AUD
  category: CategoryId;
  image: string;
  rating: number;
  reviewCount: number;
  prepTimeMinutes: number;
  calories?: number;
  tags: DietaryTag[];
  customizationGroups?: CustomizationGroup[];
}

export interface SelectedCustomization {
  groupId: string;
  groupName: string;
  optionId: string;
  optionName: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: SelectedCustomization[];
  specialInstructions?: string;
  unitPrice: number;
  totalPrice: number;
}

export type OrderType = 'delivery' | 'pickup';

export type OrderStep = 'received' | 'preparing' | 'out_for_delivery' | 'delivered';

export interface OrderStatusInfo {
  step: OrderStep;
  label: string;
  description: string;
  estimatedTime: string;
  progressPercentage: number;
  timestamp: string;
}

export interface CourierInfo {
  name: string;
  phone: string;
  vehicle: string;
  rating: number;
  photo: string;
  currentLocation: {
    lat: number;
    lng: number;
    addressDescription: string;
  };
}

export interface SavedAddress {
  id: string;
  label: string; // e.g. "Home", "Work", "Beach House"
  street: string;
  suburb: string;
  postcode: string;
  instructions?: string;
  isDefault?: boolean;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  phone: string;
  savedAddresses: SavedAddress[];
  createdAt: string;
}

export interface CustomerOrder {
  orderId: string;
  userId?: string;
  createdAt: string;
  items: CartItem[];
  orderType: OrderType;
  subtotal: number;
  deliveryFee: number;
  tip: number;
  discount: number;
  total: number;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  paymentMethod: 'card' | 'apple_pay' | 'google_pay' | 'cash';
  paymentLast4?: string;
  status: OrderStep;
  statusHistory: {
    step: OrderStep;
    time: string;
  }[];
  courier?: CourierInfo;
  estimatedDeliveryTime: string;
}

export interface ShopReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  orderedItems?: string[];
  verifiedOrder: boolean;
  avatar: string;
  likeCount: number;
}

export interface ShopInfo {
  name: string;
  address: string;
  street: string;
  suburb: string;
  postcode: string;
  state: string;
  country: string;
  phone: string;
  email: string;
  googleMapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  hours: {
    day: string;
    open: string;
    close: string;
    isOpenToday: boolean;
  }[];
  rating: number;
  totalReviews: number;
  deliveryRadiusKm: number;
  features: string[];
}
