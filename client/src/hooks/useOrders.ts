import { useState, useCallback } from "react";
import type { CartItem } from "./useCart";

export interface OrderAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  country: string;
  postal: string;
}

export interface Order {
  orderId: string;
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  shippingAddress: OrderAddress;
  deliveryMethod: "standard" | "express" | "pickup";
  paymentMethod: string;
  estimatedDelivery: string;
  status: "processing";
}

const getStoredOrders = (): Order[] => {
  try {
    return JSON.parse(localStorage.getItem("dv_orders") || "[]");
  } catch {
    return [];
  }
};

export const generateOrderNumber = (): string => {
  const now = new Date();
  const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DV-${dateStr}-${rand}`;
};

export const calculateEstimatedDelivery = (method: "standard" | "express" | "pickup"): string => {
  const now = new Date();
  let daysToAdd = method === "express" ? 2 : method === "standard" ? 5 : 1;
  let date = new Date(now);
  while (daysToAdd > 0) {
    date.setDate(date.getDate() + 1);
    const day = date.getDay();
    if (day !== 0 && day !== 6) daysToAdd--;
  }
  return date.toISOString();
};

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>(() => getStoredOrders());

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => {
      const next = [order, ...prev];
      localStorage.setItem("dv_orders", JSON.stringify(next));
      return next;
    });
  }, []);

  const clearOrders = useCallback(() => {
    setOrders([]);
    localStorage.setItem("dv_orders", "[]");
  }, []);

  return { orders, addOrder, clearOrders };
};
