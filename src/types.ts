/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  isChefSpecial?: boolean;
  isVegetarian: boolean;
  rating?: number;
}

export interface Review {
  id: string;
  name: string;
  designation: string;
  comment: string;
  rating: number;
  date: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'interior' | 'dining' | 'dishes' | 'events';
  image: string;
  description: string;
}

export interface ReservationDetails {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  specialRequest?: string;
}

export interface BuffetPackage {
  id: string;
  name: string;
  pricePerPlate: number;
  minGuests: number;
  description: string;
  features: string[];
}
