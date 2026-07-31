export type BusType = "regular" | "express";

export interface Seat {
  id: number;
  row: number;
  col: number;
  isWindow: boolean;
  price: number;
}

export interface BusConfig {
  type: BusType;
  label: string;
  seatRows: number;
  seatColumns: number;
  totalSeats: number;
  windowSeatPrice: number;
  aisleSeatPrice: number;
  seatAspectRatio: number;
}

export interface Booking {
  id: string;
  busType: BusType;
  date: string;
  seatIds: number[];
  total: number;
  createdAt: string;
}

export interface ResetEvent {
  busType: BusType;
  date: string;
  at: string;
}

export interface Store {
  bookings: Booking[];
  resets: ResetEvent[];
}
