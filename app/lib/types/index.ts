export type Message = {
  id: number;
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