import { Pressable, StyleSheet, Text, View } from "react-native";

import { seatLabel } from "@/constants/bus-constants";
import type { BusType, Seat as SeatModel } from "@/types";
import { colors } from "./ui/color";

export type SeatState = "available" | "selected" | "occupied";

interface Props {
  seat: SeatModel;
  busType: BusType;
  state: SeatState;
  ratio: number;
  disabled: boolean;
  onPress: (seatId: number) => void;
}

export function SeatView({
  seat,
  busType,
  state,
  ratio,
  disabled,
  onPress,
}: Props) {
  const bg =
    state === "selected"
      ? colors.selected
      : state === "occupied"
        ? colors.occupied
        : colors.available;

  return (
    <Pressable
      disabled={disabled || state === "occupied"}
      onPress={() => onPress(seat.id)}
      accessibilityRole="button"
      accessibilityLabel={`Seat ${seatLabel(seat.id, busType)}, ${state}${seat.isWindow ? ", window" : ""}`}
      style={[
        styles.seat,
        { width: 44, height: 44 * ratio, backgroundColor: bg },
        seat.isWindow && styles.window,
        state === "occupied" && styles.occupied,
      ]}
    >
      <Text
        style={{
          ...styles.label,
          color: state === "selected" ? "#FFFFFF" : "#000000",
        }}
      >
        {seatLabel(seat.id, busType)}
      </Text>
      {seat.isWindow ? <View style={styles.windowDot} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  seat: {
    height: 44,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  window: { borderColor: colors.window, borderWidth: 2 },
  occupied: { opacity: 0.55 },
  label: { color: colors.text, fontWeight: "700", fontSize: 12 },
  windowDot: {
    position: "absolute",
    top: 3,
    right: 3,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.window,
  },
});
