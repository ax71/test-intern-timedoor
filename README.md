# Bus Seat Booking

A React Native (Expo) application that lets users book seats on a bus, built as a technical screening test for the Intern React Native Developer position at PT Timedoor Indonesia.

## Download APK

You can download and install the APK here:
**[Download APK (Google Drive)](https://drive.google.com/drive/folders/1g5eS94cUR4HIDsoK-PbmLzY-DXnatTO0?usp=sharing)**

## Overview

Users can choose a bus class, select up to 5 seats, see the total price update live, and confirm their booking. Booked seats are stored locally and become permanently unavailable. Seat availability only resets automatically when all seats for that bus type (on that date) are fully booked.

## Features

### Core Features

- **Bus class selection** via radio button:
  - **Regular Class** — 20 seats (10 left + 10 right, 1:1 square layout)
  - **Express Class** — 12 seats (6 left + 6 right, 2:1 rectangle layout)
- **Dynamic seat grid** that re-renders based on the selected bus type
- **Tap to select / unselect** seats with clear visual highlighting
- **Live total price** based on the current selection:
  - Regular — window seat (first/last column): Rp 150.000, other: Rp 100.000
  - Express — window seat (first/last column): Rp 200.000, other: Rp 150.000
- **Maximum 5 seats** per booking
- **Confirm Booking** — selected seats become permanently disabled
- **Local storage** using AsyncStorage (no backend)
- **Automatic reset rule** — seat availability resets only when all seats for that bus type are fully booked; Regular and Express are independent

### Bonus Features

- **Date picker** on the seat selection screen — a booking date must be chosen before selecting seats; seats are disabled per-date, and reset only applies when all seats for that date are booked
- **Sales history screen** listing booked seats, departure date, and total revenue generated
- **Date filter** on the sales history screen to view bookings for a specific date

## Tech Stack

- React Native (Expo)
- TypeScript
- AsyncStorage (local persistence)
- Expo Router (navigation)

## Getting Started

### Prerequisites

- Node.js (LTS, v18 or newer) and npm
- Expo Go app on an Android device, or an Android emulator

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/ax71/test-intern-timedoor.git
cd folder-name

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

Then scan the QR code with Expo Go on your Android device, or press `a` to open it in an Android emulator.

## Project Structure

```
app/            # Screens and navigation (booking screen, sales history)
components/     # UI components (seat, seat grid, bus type selector, date picker)
constants/      # Bus and pricing constants
hooks/          # Booking logic (selection, pricing, reset rule)
lib/            # Local storage and helper utilities
types/          # TypeScript type definitions
```

## Notes on Implementation

- Booking data is loaded from AsyncStorage on mount and persisted whenever it changes, using the React lifecycle (`useEffect`).
- Core booking logic (seat selection, pricing, and the reset rule) is implemented directly in React Native rather than using a third-party seat-picker library.

## Author

I Kadek Buktiasa

- GitHub: [github.com/ax71](https://github.com/ax71)
- Email: ikadekbuktiasa04@gmail.com
