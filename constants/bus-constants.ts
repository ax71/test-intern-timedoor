import type { BusConfig, BusType, Seat } from "../types";

export const STORAGE_KEY = "bus-seat-booking/v1";

export const BUS_CONFIGS: Record<BusType, BusConfig> = {
  regular: {
    type: "regular",
    label: "Regular Bus",
    seatRows: 5,
    seatColumns: 4,
    totalSeats: 20,
    windowSeatPrice: 150_000,
    aisleSeatPrice: 100_000,
    seatAspectRatio: 1,
  },

  express: {
    type: "express",
    label: "Express Bus",
    seatRows: 3,
    seatColumns: 4,
    totalSeats: 12,
    windowSeatPrice: 200_000,
    aisleSeatPrice: 150_000,
    seatAspectRatio: 2,
  },
};

// check if seat is window column
export function isWindowColumn(col: number, cols: number): boolean {
  return col === 0 || col === cols - 1;
}

//check if seat is aisle column
export function isAisleAfterColumn(col: number, cols: number): boolean {
  return col === cols / 2 - 1;
}

export function buildSeats(config: BusConfig): Seat[] {
  const seats: Seat[] = [];
  for (let id = 0; id < config.totalSeats; id++) {
    const row = Math.floor(id / config.seatColumns);
    const col = id % config.seatColumns;
    const isWindow = isWindowColumn(col, config.seatColumns);
    seats.push({
      id,
      row,
      col,
      isWindow,
      price: isWindow ? config.windowSeatPrice : config.aisleSeatPrice,
    });
  }
  return seats;
}

const convertIDR = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function formatRupiah(amount: number): string {
  return convertIDR.format(amount);
}

export function seatLabel(seatId: number, busType: BusType): string {
  const prefix = busType === "regular" ? "R" : "E";
  return `${prefix}${seatId + 1}`;
}
