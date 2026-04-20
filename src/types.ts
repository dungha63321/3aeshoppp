/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  cpu: string;
  gpu: string;
  ram: string;
  storage: string;
  display: string;
  image: string;
  description: string;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'user';
  name: string;
}

export interface ShippingInfo {
  name: string;
  phone: string;
  address: string;
  email: string;
}

export interface Order {
  id: string;
  userId: string | null;
  items: CartItem[];
  total: number;
  shippingInfo: ShippingInfo;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}
