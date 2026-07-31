import { Fragment } from "react";
import { StyleSheet, Text, View } from "react-native";

import { BUS_CONFIGS, isAisleAfterColumn } from "@/constants/bus-constants";
import type { BusType, Seat } from "@/types";
import { SeatView } from "./seat";
import { colors } from "./ui/color";

interface SeatGridProps {
  busType: BusType;
  seats: Seat[];
  selected: number[];
  occupied: Set<number>;
  disabled: boolean;
  onToggle: (seatId: number) => void;
}

export function SeatGrid({
  busType,
  seats,
  selected,
  occupied,
  disabled,
  onToggle,
}: SeatGridProps) {
  const config = BUS_CONFIGS[busType];
  const selectedSet = new Set(selected);

  const rows: Seat[][] = Array.from({ length: config.seatRows }, (_, r) =>
    seats.filter((s) => s.row === r),
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.deck}>
        <Text style={styles.front}>Front of bus</Text>
        {rows.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.row}>
            {row.map((seat) => (
              <Fragment key={seat.id}>
                <SeatView
                  seat={seat}
                  busType={busType}
                  ratio={config.seatAspectRatio}
                  state={
                    occupied.has(seat.id)
                      ? "occupied"
                      : selectedSet.has(seat.id)
                        ? "selected"
                        : "available"
                  }
                  disabled={disabled}
                  onPress={onToggle}
                />
                {isAisleAfterColumn(seat.col, config.seatColumns) ? (
                  <View style={styles.aisle} />
                ) : null}
              </Fragment>
            ))}
          </View>
        ))}
        <View style={styles.legend}>
          <Legend color={colors.available} label="Available" />
          <Legend color={colors.selected} label="Selected" />
          <Legend color={colors.occupied} label="Booked" />
          <Legend color={colors.window} label="Window" ring />
        </View>
      </View>
    </View>
  );
}

function Legend({
  color,
  label,
  ring,
}: {
  color: string;
  label: string;
  ring?: boolean;
}) {
  return (
    <View style={styles.legendItem}>
      <View
        style={[
          styles.legendSwatch,
          ring
            ? {
                borderColor: color,
                borderWidth: 2,
                backgroundColor: "transparent",
              }
            : { backgroundColor: color },
        ]}
      />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { gap: 16 },
  deck: {
    minHeight: 380,
    alignSelf: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    gap: 10,
  },
  front: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginBottom: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },
  aisle: { width: 24 },
  legend: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
    justifyContent: "center",
  },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
  legendSwatch: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderColor: colors.border,
  },
  legendText: { color: colors.textMuted, fontSize: 12 },
});
