export type Message = {
  id: number;
  sender: string; // User ID of the sender
  message: string;
  createdAt: string; // ISO date string
};

export type DbSubscription = {
  id?: number;
  userId: string;
  endpoint: string;
  expirationTime: number | null;
  keys: string; // JSON string in DB
};

export type SubscriptionKeys = {
  p256dh: string;
  auth: string;
};

export type Subscription = {
  id?: number;
  userId: string;
  endpoint: string;
  expirationTime: number | null;
  keys: SubscriptionKeys;
};

export type Session = {
  userId: string;
  expiresAt: string; // ISO date string
};

export type User = {
  id: number;
  name: string;
  token: string;
};

export type Image = {
  id: number;
  userId: string;
  imageKey: string; // Key to access the image in storage
  createdAt: string; // ISO date string
};

export type Story = {
  id: number; // Unique identifier for the story
  userId: string; // User ID of the story owner
  url: string; // URL to the image
  createdAt: string; // ISO date string
};

export type Event = {
  id: number;
  title: string;
  description?: string;
  eventDate: string; // ISO date string
  eventType: 'meeting' | 'milestone' | 'reminder' | 'celebration';
  isActive: boolean;
  createdBy: string; // User ID
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
};

export type CreateEventRequest = {
  title: string;
  description?: string;
  eventDate: string; // ISO date string
  eventType: 'meeting' | 'milestone' | 'reminder' | 'celebration';
};

export type UpdateEventRequest = {
  title?: string;
  description?: string;
  eventDate?: string; // ISO date string
  eventType?: 'meeting' | 'milestone' | 'reminder' | 'celebration';
  isActive?: boolean;
};