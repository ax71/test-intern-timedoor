import { useFocusEffect } from "expo-router";
import { useCallback } from "react";
import {
  ActivityIndicator,
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { BusTypeSelector } from "@/components/bus-type-selector";
import { DatePicker } from "@/components/date-picker";
import { SeatGrid } from "@/components/seatGrid";
import { colors } from "@/components/ui/color";
import {
  BUS_CONFIGS,
  formatRupiah,
  seatLabel,
} from "@/constants/bus-constants";
import { useBookings } from "@/hooks/use-booking";

export default function BookingScreen() {
  const insets = useSafeAreaInsets();
  const {
    loading,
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
  } = useBookings();

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const config = BUS_CONFIGS[busType];

  const hasDate = date !== "";
  const canConfirm = hasDate && selected.length > 0;

  const selectedDate = date ? new Date(date) : null;

  const handleDateChange = (value: Date) => {
    setDate(value.toISOString());
  };

  const notify = (title: string, message: string) => {
    if (Platform.OS === "web") {
      window.alert(`${title}\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  const onConfirm = async () => {
    const booked = await confirm();
    if (!booked) return;
    const labels = booked.seatIds
      .map((id) => seatLabel(id, booked.busType))
      .join(", ");
    notify(
      "Booking confirmed ",
      `${labels}\nTotal: ${formatRupiah(booked.total)}`,
    );
    resetBooking();
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator color={"#2B5C9E"} size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 12 },
        ]}
      >
        <Text style={styles.title}>Bus Seat Booking</Text>
        <Text style={styles.subtitle}>
          Select a bus type, then choose up to 5 available seats. Window seats
          have a different price than aisle seats.
        </Text>
        <Section title="1 · Departure date">
          <DatePicker value={selectedDate} onChange={handleDateChange} />
        </Section>

        <Section title="2 · Bus class">
          <BusTypeSelector value={busType} onChange={setBusType} />
        </Section>

        <Section title="3· Choose seats">
          {isFull ? (
            <View style={styles.locked}>
              <Text style={styles.lockedText}>
                All {config.totalSeats} seats are currently booked. Please
                choose another bus type.
              </Text>
            </View>
          ) : (
            <SeatGrid
              busType={busType}
              seats={seats}
              selected={selected}
              occupied={occupied}
              disabled={false}
              onToggle={toggleSeat}
            />
          )}
        </Section>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <View style={styles.summaryRow}>
          <View>
            <Text style={styles.summaryLabel}>
              {selected.length}/5 selected
            </Text>
            <Text style={styles.summaryTotal}>{formatRupiah(total)}</Text>
          </View>
          <Pressable
            disabled={!canConfirm}
            onPress={onConfirm}
            style={[styles.confirm, !canConfirm && styles.confirmDisabled]}
          >
            <Text style={styles.confirmText}>Confirm Booking</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  center: { alignItems: "center", justifyContent: "center" },
  content: { padding: 16, paddingBottom: 24, gap: 20 },
  title: { color: colors.text, fontSize: 24, fontWeight: "800" },
  subtitle: { color: colors.textMuted, fontSize: 13, marginTop: -12 },
  section: { gap: 12 },
  sectionTitle: {
    color: colors.textMuted,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  locked: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  lockedText: {
    color: colors.textMuted,
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  summaryRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: { color: colors.textMuted, fontSize: 12 },
  summaryTotal: { color: colors.text, fontSize: 22, fontWeight: "800" },
  confirm: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
  },
  confirmDisabled: { backgroundColor: "#5891b8ff" },
  confirmText: { color: colors.primaryText, fontWeight: "700", fontSize: 15 },
});
