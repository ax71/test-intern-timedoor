import { Pressable, StyleSheet, Text, View } from "react-native";
import { BUS_CONFIGS } from "../constants/bus-constants";
import type { BusType } from "../types";
import { colors } from "./ui/color";

interface Props {
  value: BusType;
  onChange: (type: BusType) => void;
}

const ORDER: BusType[] = ["regular", "express"];

export function BusTypeSelector({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {ORDER.map((type) => {
        const config = BUS_CONFIGS[type];
        const active = value === type;

        return (
          <Pressable
            key={type}
            onPress={() => onChange(type)}
            accessibilityRole="radio"
            accessibilityState={{ selected: active }}
            style={[styles.option, active && styles.optionActive]}
          >
            <View style={[styles.radio, active && styles.radioActive]}>
              {active ? <View style={styles.radioDot} /> : null}
            </View>

            <View style={styles.meta}>
              <Text style={styles.label}>{config.label}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 12 },
  option: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  optionActive: {
    borderColor: colors.primary,
    backgroundColor: colors.surfaceAlt,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: colors.primary },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  meta: { flexShrink: 1 },
  label: { color: colors.text, fontWeight: "700", fontSize: 15 },
  sub: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});
