import {
  BUS_CONFIGS,
  formatRupiah,
  seatLabel,
} from "@/constants/bus-constants";
import { Booking } from "@/types";
import { StyleSheet, Text, View } from "react-native";
import { colors } from "./ui/color";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingList({ booking }: { booking: Booking }) {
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
