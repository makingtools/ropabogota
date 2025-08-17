
export interface ProductReview {
  id: string;
  customerId: string;
  customerName: string;
  productId: string;
  rating: number; // 1-5
  comment: string;
  createdAt: string;
  isApproved: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  stock: number;
  availability?: 'all' | 'day' | 'night';
  tags?: string[];
  allergens?: string[];
  isFeatured?: boolean;
  reviews?: ProductReview[];
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  size: string;
  color: string;
  totalPrice: number;
}

// --- Chat Types ---
export interface CheckoutContext {
  stage: 'DETAILS' | 'PAYMENT' | 'CONFIRMATION';
  details?: CustomerDetails;
  paymentMethod?: string; // Changed to string for flexibility
  orderSummary?: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    total: number;
  }
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'ai';
    text: string;
    productContext?: Product;
    productCarouselContext?: Product[];
    optionsContext?: {
      prompt: string;
      options: string[];
      action: {
        type: 'ADD_TO_CART';
        payload: {
          productId: string;
          quantity: number;
          [key: string]: any; // To hold partial data like 'size'
        }
      }
    };
    checkoutContext?: CheckoutContext;
    quickActions?: string[];
}

export interface AIResponse {
    message: string;
    action: {
        type: string;
        payload?: any;
    };
    productContext?: Product;
    productCarouselContext?: Product[];
    optionsContext?: ChatMessage['optionsContext'];
    checkoutContext?: CheckoutContext;
    quick_actions?: string[];
}


// --- E-commerce Flow Types ---
export interface CustomerDetails {
    name: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
}

export interface Customer extends CustomerDetails {
    id: string;
    password?: string; // Added for authentication
    notes?: string;
}

export type OrderStatus = 'Nuevo' | 'En preparación' | 'Enviado' | 'Entregado' | 'Cancelado';

export interface OrderStatusHistory {
    status: OrderStatus;
    timestamp: string;
}

export interface Order {
    id: string;
    customerDetails: CustomerDetails;
    items: CartItem[];
    subtotal: number;
    deliveryFee: number;
    tip: number;
    discount: number;
    total: number;
    status: OrderStatus;
    createdAt: string;
    statusHistory: OrderStatusHistory[];
}

// --- Admin Types ---
export interface Coupon {
  id: string;
  code: string;
  description: string;
  type: 'percentage' | 'fixed';
  value: number;
  isActive: boolean;
}

export interface DeliveryZone {
  id: string;
  name: string;
  postalCodes: string; // Comma-separated
  fee: number;
}

export interface OperatingHours {
    dayOfWeek: number; // 0 (Sunday) to 6 (Saturday)
    isOpen: boolean;
    openTime: string; // HH:mm
    closeTime: string; // HH:mm
}


// --- Admin and Auth Types ---
export interface AdminUser {
    id: 'admin';
    type: 'admin';
    username: string;
}

export interface CustomerUser extends Customer {
    type: 'customer';
}

export type User = AdminUser | CustomerUser;

export interface AuthContextType {
    user: User | null;
    login: (email: string, pass: string) => Promise<void>;
    register: (details: Omit<Customer, 'id'>) => Promise<void>;
    logout: () => void;
    updateCurrentUser: (details: Partial<CustomerDetails>) => Promise<void>;
}

export interface BannerItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  buttonText: string;
}

export interface Page {
    id:string;
    title: string;
    slug: string;
    content: string;
}

export interface AISearchResult {
    results: Product[];
    explanation: string;
}

export interface AIReviewSummary {
    pros: string[];
    cons: string[];
}

export interface AIStylistResult {
    outfitTitle: string;
    outfitDescription: string;
    products: Product[];
}

export type ViewState = 
    | { type: 'storefront'; data: null }
    | { type: 'page'; data: Page }
    | { type: 'product'; data: Product }
    | { type: 'checkout'; data: null }
    | { type: 'confirmation'; data: Order }
    | { type: 'account'; data: null }
    | { type: 'searchResults'; data: AISearchResult }
    | { type: 'aiStylist'; data: null };


export interface AdminContextType {
    banners: BannerItem[];
    updateBanners: (newBanners: BannerItem[]) => void;
    addBanner: (banner: Omit<BannerItem, 'id'>) => void;
    editBanner: (updatedBanner: BannerItem) => void;
    removeBanner: (id: string) => void;
    
    products: Product[];
    addProduct: (product: Omit<Product, 'id'>) => void;
    editProduct: (updatedProduct: Product) => void;
    removeProduct: (id: string) => void;
    updateProductStock: (productId: string, newStock: number) => void;
    toggleFeaturedProduct: (productId: string) => void;
    addReview: (reviewData: Omit<ProductReview, 'id' | 'isApproved' | 'createdAt'>) => void;
    approveReview: (productId: string, reviewId: string) => void;
    removeReview: (productId: string, reviewId: string) => void;


    pages: Page[];
    addPage: (page: Omit<Page, 'id'>) => void;
    editPage: (updatedPage: Page) => void;
    removePage: (id: string) => void;
    
    orders: Order[];
    addOrder: (cart: { items: CartItem[], subtotal: number, discount: number, deliveryFee: number, tip: number }, customerDetails: CustomerDetails) => Order;
    updateOrderStatus: (orderId: string, status: OrderStatus) => void;
    cancelOrder: (orderId: string) => void;
    simulateNewOrder: () => void;

    customers: Customer[];
    addCustomer: (customerData: Omit<Customer, 'id'>) => Customer;
    updateCustomer: (updatedCustomer: Customer) => void;
    updateCustomerNotes: (customerId: string, notes: string) => void;

    coupons: Coupon[];
    addCoupon: (coupon: Omit<Coupon, 'id'>) => void;
    editCoupon: (updatedCoupon: Coupon) => void;
    removeCoupon: (id: string) => void;

    deliveryZones: DeliveryZone[];
    addDeliveryZone: (zone: Omit<DeliveryZone, 'id'>) => void;
    editDeliveryZone: (updatedZone: DeliveryZone) => void;
    removeDeliveryZone: (id: string) => void;
    
    operatingHours: OperatingHours[];
    updateOperatingHours: (hours: OperatingHours[]) => void;
}

// --- Notification System ---
export type NotificationType = 'success' | 'error' | 'info';

export interface Notification {
    id: string;
    message: string;
    type: NotificationType;
}

export interface NotificationContextType {
    addNotification: (message: string, type?: NotificationType) => void;
    addNotificationWithSound: (message: string, type?: NotificationType) => void;
    notifications: Notification[];
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}


// Type definitions for Web Speech API
export interface SpeechRecognitionEvent extends Event {
    readonly resultIndex: number;
    readonly results: SpeechRecognitionResultList;
}

export interface SpeechRecognitionResultList {
    readonly length: number;
    item(index: number): SpeechRecognitionResult;
    [index: number]: SpeechRecognitionResult;
}

export interface SpeechRecognitionResult {
    readonly isFinal: boolean;
    readonly length: number;
    item(index: number): SpeechRecognitionAlternative;
    [index: number]: SpeechRecognitionAlternative;
}

export interface SpeechRecognitionAlternative {
    readonly transcript: string;
    readonly confidence: number;
}

export interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

export interface SpeechRecognition extends EventTarget {
    continuous: boolean;
    interimResults: boolean;
    lang: string;
    onend: (() => void) | null;
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
    onresult: ((event: SpeechRecognitionEvent) => void) | null;
    onstart: (() => void) | null;
    start: () => void;
    stop: () => void;
    abort: () => void;
}

declare global {
    interface Window {
        SpeechRecognition: {
            new(): SpeechRecognition;
        };
        webkitSpeechRecognition: {
            new(): SpeechRecognition;
        };
    }
}