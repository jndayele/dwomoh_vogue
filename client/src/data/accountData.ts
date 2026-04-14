import { products } from "./products";

export interface PointsHistoryEntry {
  id: number;
  action: string;
  date: string;
  points: number;
  type: "earned" | "redeemed";
}

export interface SavedAddress {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postal: string;
  country: string;
  isDefault: boolean;
}

export interface SavedCard {
  id: string;
  type: "visa" | "mastercard";
  last4: string;
  expiry: string;
  name: string;
  isDefault: boolean;
}

export const dummyPointsHistory: PointsHistoryEntry[] = [
  { id: 1, action: "Purchase — Crosscross Slide", date: "12 Jan 2025", points: 280, type: "earned" },
  { id: 2, action: "Review submitted", date: "14 Jan 2025", points: 50, type: "earned" },
  { id: 3, action: "Referral bonus — Abena K.", date: "20 Feb 2025", points: 100, type: "earned" },
  { id: 4, action: "Purchase — Ghana Made Birken", date: "3 Mar 2025", points: 196, type: "earned" },
  { id: 5, action: "Redeemed at checkout", date: "15 Mar 2025", points: -200, type: "redeemed" },
  { id: 6, action: "Birthday bonus", date: "1 Apr 2025", points: 100, type: "earned" },
];

export const dummySavedAddresses: SavedAddress[] = [
  {
    id: "addr-1",
    label: "Home",
    fullName: "Kofi Dwomoh",
    phone: "+233 24 123 4567",
    line1: "12 Independence Avenue",
    line2: "East Legon",
    city: "Accra",
    region: "Greater Accra",
    postal: "GA-123",
    country: "Ghana",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    fullName: "Kofi Dwomoh",
    phone: "+233 20 987 6543",
    line1: "45 Oxford Street",
    line2: "Osu",
    city: "Accra",
    region: "Greater Accra",
    postal: "GA-456",
    country: "Ghana",
    isDefault: false,
  },
];

export const dummySavedCards: SavedCard[] = [
  { id: "card-1", type: "visa", last4: "4242", expiry: "08/27", name: "Kofi Dwomoh", isDefault: true },
  { id: "card-2", type: "mastercard", last4: "5555", expiry: "12/26", name: "Kofi Dwomoh", isDefault: false },
];

export const dummyReferral = {
  link: "https://dwomohvogue.com/ref/KOFI2025",
  code: "KOFI2025",
  friendsReferred: 1,
  friendName: "Abena K.",
  pendingReferrals: 0,
  reward: "You both earn 100 points (GH₵ 10) when they make their first order.",
};

export interface OrderMilestone {
  label: string;
  date: string | null;
  completed: boolean;
  active: boolean;
}

export interface DummyOrder {
  orderId: string;
  orderNumber: string;
  date: string;
  items: { id: number; name: string; price: number; image: string; size: number; color: string; width: string | null; quantity: number }[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: string;
  deliveryMethod: string;
  paymentMethod: string;
  estimatedDelivery: string;
  shippingAddress: {
    firstName: string; lastName: string; email: string; phone: string;
    line1: string; line2: string; city: string; region: string; country: string; postal: string;
  };
  milestones: OrderMilestone[];
}

const p1 = products[0];
const p5 = products[4];
const p3 = products[2];

export const dummyOrders: DummyOrder[] = [
  {
    orderId: "ord-seed-1",
    orderNumber: "DV-20250312-4421",
    date: "2025-03-12T10:00:00Z",
    items: [
      { id: p1.id, name: p1.name, price: p1.price, image: p1.image, size: 9, color: "Black", width: null, quantity: 1 },
      { id: p5.id, name: p5.name, price: p5.price, image: p5.image, size: 8, color: "Brown", width: null, quantity: 1 },
    ],
    subtotal: 630, discount: 0, shipping: 0, total: 630,
    status: "delivered",
    deliveryMethod: "standard",
    paymentMethod: "Visa ****4242",
    estimatedDelivery: "2025-03-19T10:00:00Z",
    shippingAddress: { firstName: "Kofi", lastName: "Dwomoh", email: "kofi@dwomohvogue.com", phone: "+233241234567", line1: "12 Independence Avenue", line2: "East Legon", city: "Accra", region: "Greater Accra", country: "Ghana", postal: "GA-123" },
    milestones: [
      { label: "Order Placed", date: "12 Mar 2025, 10:00 AM", completed: true, active: false },
      { label: "Confirmed", date: "12 Mar 2025, 10:30 AM", completed: true, active: false },
      { label: "Packed", date: "13 Mar 2025, 2:00 PM", completed: true, active: false },
      { label: "Shipped", date: "14 Mar 2025, 9:00 AM", completed: true, active: false },
      { label: "Delivered", date: "17 Mar 2025, 3:30 PM", completed: true, active: false },
    ],
  },
  {
    orderId: "ord-seed-2",
    orderNumber: "DV-20250501-8834",
    date: "2025-05-01T10:00:00Z",
    items: [
      { id: p3.id, name: p3.name, price: p3.price, image: p3.image, size: 7, color: "Black", width: null, quantity: 2 },
    ],
    subtotal: 480, discount: 48, shipping: 30, total: 462,
    status: "shipped",
    deliveryMethod: "express",
    paymentMethod: "MTN MoMo",
    estimatedDelivery: "2025-05-04T10:00:00Z",
    shippingAddress: { firstName: "Kofi", lastName: "Dwomoh", email: "kofi@dwomohvogue.com", phone: "+233241234567", line1: "12 Independence Avenue", line2: "East Legon", city: "Accra", region: "Greater Accra", country: "Ghana", postal: "GA-123" },
    milestones: [
      { label: "Order Placed", date: "1 May 2025, 10:00 AM", completed: true, active: false },
      { label: "Confirmed", date: "1 May 2025, 11:00 AM", completed: true, active: false },
      { label: "Packed", date: "2 May 2025, 1:00 PM", completed: true, active: false },
      { label: "Shipped", date: "2 May 2025, 5:00 PM", completed: true, active: true },
      { label: "Delivered", date: null, completed: false, active: false },
    ],
  },
];

export const defaultNotificationPrefs = {
  orderUpdates: true,
  promotions: true,
  backInStock: true,
  newsletter: false,
};
