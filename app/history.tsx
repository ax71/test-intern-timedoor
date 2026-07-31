import BookingList from "@/components/booking-list";
import { DatePicker } from "@/components/date-picker";
import { colors } from "@/components/ui/color";
import { formatRupiah } from "@/constants/bus-constants";
import { loadStore } from "@/lib/storage";
import type { Store } from "@/types";
import { useFocusEffect } from "expo-router";
import { useCallback, useMemo, useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();

  const [store, setStore] = useState<Store>({
    bookings: [],
    resets: [],
  });

  const [filterDate, setFilterDate] = useState<Date | null>(null);
  const [openPicker, setOpenPicker] = useState(false);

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

  // filter booking by date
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
        <DatePicker value={filterDate} onChange={setFilterDate} />

        {filterDate && (
          <Pressable
            style={styles.clearButton}
            onPress={() => setFilterDate(null)}
          >
            <Text style={styles.clearText}>Clear</Text>
          </Pressable>
        )}
      </View>

      <View style={styles.revenueCard}>
        <Text style={styles.revenueLabel}>
          {filterDate
            ? `Revenue on ${filterDate.toLocaleDateString("id-ID")}`
            : "Total revenue"}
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
        renderItem={({ item }) => <BookingList booking={item} />}
        contentInset={{
          bottom: insets.bottom,
        }}
      />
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
    marginBottom: 16,
  },

  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  filterButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  filterIcon: {
    fontSize: 22,
  },

  filterLabel: {
    color: colors.textMuted,
    fontSize: 12,
  },

  filterValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
    marginTop: 2,
  },

  clearButton: {
    marginLeft: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderRadius: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },

  clearText: {
    color: colors.primary,
    fontWeight: "700",
  },

  // MODAL
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },

  modalContent: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
  },

  modalTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 12,
  },

  cancelButton: {
    marginTop: 12,
    padding: 12,
    alignItems: "center",
  },

  cancelText: {
    color: colors.primary,
    fontWeight: "700",
  },

  // REVENUE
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

  // LIST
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
});
