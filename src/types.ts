export interface Product {
  id: string;
  name: string;
  category: 'Ready To Wear' | 'Hijabs' | 'Accessories';
  subCategory: string; // e.g. 'Sellers', 'Summer Edit', 'Festive\'26', 'Rise and Bloom'
  price: number; // in PKR (e.g. 7500)
  image: string;
  description: string;
  fabric: string;
  sizes: string[]; // e.g. ['S', 'M', 'L', 'XL']
  rating: number;
  reviewsCount: number;
}

export interface Review {
  id: string;
  productId?: string; // If undefined, it is a general brand review
  customerName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface CustomerInfo {
  name: string;
  email: string;
  address: string;
  city: string;
  phone: string;
  password?: string;
}

export interface Order {
  id: string; // e.g. AD-10234
  items: CartItem[];
  total: number;
  customerInfo: CustomerInfo;
  date: string;
  paymentMethod: 'card' | 'cod';
  paymentStatus: 'Paid' | 'Pending';
  trackingStatus: 'Placed' | 'Processed' | 'Shipped' | 'Out for Delivery' | 'Delivered';
}
