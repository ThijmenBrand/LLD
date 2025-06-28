import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type Message = {
  id: number;
  message: string;
  createdAt: string; // ISO date string
}

export type Subscription = {
  id: number;
  endpoint: string,
  expirationTime: number | null,
  keys: string
};

export type Session = {
  userId: string;
  expiresAt: string; // ISO date string
}

export type User = {
  id: number;
  name: string;
  token: string;
}

