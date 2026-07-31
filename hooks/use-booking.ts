import { buildSeats, BUS_CONFIGS } from "@/constants/bus-constants";
import { commitBooking, loadStore, occupiedSeats } from "@/lib/storage";
import { Booking, BusType, Store } from "@/types";
import { useCallback, useEffect, useMemo, useState } from "react";

function makeId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export interface UseBookings {
  loading: boolean;
  store: Store;
  busType: BusType;
  date: string;
  selected: number[];
  occupied: Set<number>;
  seats: ReturnType<typeof buildSeats>;
  total: number;
  isFull: boolean;
  reload: () => Promise<void>;
  setBusType: (type: BusType) => void;
  setDate: (date: string) => void;
  toggleSeat: (seatId: number) => void;
  confirm: () => Promise<Booking | null>;
  resetBooking: () => void;
}

export function useBookings(): UseBookings {
  const [loading, setLoading] = useState(true);
  const [store, setStore] = useState<Store>({ bookings: [], resets: [] });
  const [busType, setBusTypeState] = useState<BusType>("regular");
  const [date, setDateState] = useState<string>("");
  const [selectedRaw, setSelectedRaw] = useState<number[]>([]);

  const reload = useCallback(async () => {
    const loaded = await loadStore();
    setStore(loaded);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const loaded = await loadStore();
      if (active) {
        setStore(loaded);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const config = BUS_CONFIGS[busType];
  const seats = useMemo(() => buildSeats(config), [config]);
  const occupied = useMemo(
    () => occupiedSeats(store, busType, date),
    [store, busType, date],
  );

  const selected = useMemo(
    () =>
      selectedRaw.filter((id) => id < config.totalSeats && !occupied.has(id)),
    [selectedRaw, config.totalSeats, occupied],
  );

  const total = useMemo(
    () => selected.reduce((sum, id) => sum + seats[id].price, 0),
    [selected, seats],
  );

  const setBusType = useCallback((type: BusType) => {
    setBusTypeState(type);
    setSelectedRaw([]);
  }, []);

  const setDate = useCallback((next: string) => {
    setDateState(next);
    setSelectedRaw([]);
  }, []);

  const toggleSeat = useCallback(
    (seatId: number) => {
      if (occupied.has(seatId)) return;
      setSelectedRaw((prev) => {
        const valid = prev.filter(
          (id) => id < config.totalSeats && !occupied.has(id),
        );
        if (valid.includes(seatId)) return valid.filter((id) => id !== seatId);
        if (valid.length >= 5) return valid;
        return [...valid, seatId];
      });
    },
    [occupied, config.totalSeats],
  );

  const resetBooking = useCallback(() => {
    setSelectedRaw([]);
  }, []);

  const confirm = useCallback(async (): Promise<Booking | null> => {
    if (selected.length === 0) return null;
    const booking: Booking = {
      id: makeId(),
      busType,
      date,
      seatIds: [...selected].sort((a, b) => a - b),
      total,
      createdAt: new Date().toISOString(),
    };
    const next = await commitBooking(booking);
    setStore(next);
    setSelectedRaw([]);
    return booking;
  }, [busType, date, selected, total]);

  const isFull = occupied.size >= config.totalSeats;

  return {
    loading,
    store,
    busType,
    date,
    selected,
    occupied,
    seats,
    total,
    isFull,
    reload,
    setBusType,
    setDate,
    resetBooking,
    toggleSeat,
    confirm,
  };
}
