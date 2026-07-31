import { BUS_CONFIGS, STORAGE_KEY } from "@/constants/bus-constants";
import { Booking, BusType, ResetEvent, Store } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EMPTY_STORE: Store = { bookings: [], resets: [] };

export async function loadStore(): Promise<Store> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return { ...EMPTY_STORE };
  try {
    const parsed = JSON.parse(raw) as Partial<Store>;
    return {
      bookings: parsed.bookings ?? [],
      resets: parsed.resets ?? [],
    };
  } catch {
    return { ...EMPTY_STORE };
  }
}

export async function saveStore(store: Store): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function lastResetAt(store: Store, busType: BusType, date: string): number {
  let latest = 0;
  for (const reset of store.resets) {
    if (reset.busType === busType && reset.date === date) {
      const at = Date.parse(reset.at);
      if (at > latest) latest = at;
    }
  }
  return latest;
}

export function occupiedSeats(
  store: Store,
  busType: BusType,
  date: string,
): Set<number> {
  const resetAt = lastResetAt(store, busType, date);
  const occupied = new Set<number>();
  for (const booking of store.bookings) {
    if (booking.busType !== busType || booking.date !== date) continue;
    if (Date.parse(booking.createdAt) <= resetAt) continue;
    for (const seatId of booking.seatIds) occupied.add(seatId);
  }
  return occupied;
}

export async function commitBooking(booking: Booking): Promise<Store> {
  const store = await loadStore();
  const next: Store = {
    bookings: [...store.bookings, booking],
    resets: [...store.resets],
  };

  const occupied = occupiedSeats(next, booking.busType, booking.date);
  const total = BUS_CONFIGS[booking.busType].totalSeats;
  if (occupied.size >= total) {
    const reset: ResetEvent = {
      busType: booking.busType,
      date: booking.date,
      at: new Date().toISOString(),
    };
    next.resets.push(reset);
  }

  await saveStore(next);
  return next;
}

export async function clearAll(): Promise<Store> {
  await saveStore(EMPTY_STORE);
  return { ...EMPTY_STORE };
}
