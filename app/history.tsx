import { DatePicker } from "@/components/date-picker";
import { colors } from "@/components/ui/color";
import {
  BUS_CONFIGS,
  formatRupiah,
  seatLabel,
} from "@/constants/bus-constants";
import { loadStore } from "@/lib/storage";
import type { Booking, Store } from "@/types";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();

  const [store, setStore] = useState<Store>({
    bookings: [],
    resets: [],
  });

  const [filterDate, setFilterDate] = useState<Date | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadStore().then(setStore);
    }, []),
  );

  // newest booking first
  const sorted = useMemo(
    () =>
      [...store.bookings].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      ),
    [store.bookings],
  );

  // filter by selected date
  const visible = useMemo(
    () =>
      filterDate
        ? sorted.filter(
            (booking) =>
              new Date(booking.date).toDateString() ===
              filterDate.toDateString(),
          )
        : sorted,
    [sorted, filterDate],
  );

  const revenue = useMemo(
    () => visible.reduce((sum, booking) => sum + booking.total, 0),
    [visible],
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>Sales History</Text>

      <View style={styles.filterRow}>
        <View style={styles.filterField}>
          <DatePicker
            value={filterDate}
            onChange={setFilterDate}
            label="Filter by date"
          />
        </View>
      </View>

      <View style={styles.revenueCard}>
        <Text style={styles.revenueLabel}>
          {filterDate
            ? `Revenue on ${filterDate.toLocaleDateString("id-ID")}`
            : "Total revenue so far"}
        </Text>

        <Text style={styles.revenueValue}>{formatRupiah(revenue)}</Text>

        <Text style={styles.revenueSub}>{visible.length} booking(s)</Text>
      </View>

      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={
          <Text style={styles.empty}>
            No bookings yet. Confirm a booking to see it here.
          </Text>
        }
        renderItem={({ item }) => <BookingRow booking={item} />}
        contentInset={{ bottom: insets.bottom }}
      />
    </View>
  );
}

function BookingRow({ booking }: { booking: Booking }) {
  const config = BUS_CONFIGS[booking.busType];

  const labels = booking.seatIds
    .map((id) => seatLabel(id, booking.busType))
    .join(", ");

  return (
    <View style={styles.row}>
      <View style={styles.rowHeader}>
        <Text style={styles.rowClass}>{config.label}</Text>

        <Text style={styles.rowTotal}>{formatRupiah(booking.total)}</Text>
      </View>

      <Text style={styles.rowDate}>{formatDate(booking.date)}</Text>

      <Text style={styles.rowSeats}>
        {booking.seatIds.length} seat(s): {labels}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
    paddingHorizontal: 16,
  },

  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 12,
  },

  filterRow: {
    marginBottom: 12,
  },

  filterField: {
    flex: 1,
  },

  revenueCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },

  revenueLabel: {
    color: colors.textMuted,
    fontSize: 13,
  },

  revenueValue: {
    color: colors.selected,
    fontSize: 28,
    fontWeight: "800",
    marginTop: 4,
  },

  revenueSub: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },

  list: {
    paddingBottom: 24,
  },

  sep: {
    height: 10,
  },

  empty: {
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
  },

  row: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    gap: 6,
  },

  rowHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  rowClass: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "700",
  },

  rowTotal: {
    color: colors.selected,
    fontSize: 15,
    fontWeight: "700",
  },

  rowDate: {
    color: colors.textMuted,
    fontSize: 13,
  },

  rowSeats: {
    color: colors.text,
    fontSize: 13,
  },
});
