import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors } from "./ui/color";

interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date) => void;
  label?: string;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function DatePicker({ value, onChange, label }: DatePickerProps) {
  const [open, setOpen] = useState(false);

  const [month, setMonth] = useState(value ?? new Date());

  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const firstDay = new Date(year, monthIndex, 1).getDay();

  const dates = Array.from({ length: firstDay + daysInMonth }, (_, index) => {
    if (index < firstDay) return null;

    return index - firstDay + 1;
  });

  const selectDate = (day: number) => {
    const selected = new Date(year, monthIndex, day);

    onChange(selected);
    setOpen(false);
  };

  const changeMonth = (offset: number) => {
    setMonth(new Date(year, monthIndex + offset, 1));
  };

  const displayDate = value
    ? value.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Select a date";

  return (
    <View>
      <Pressable style={styles.field} onPress={() => setOpen(!open)}>
        <View>
          <Text style={styles.label}>{label}</Text>

          <Text style={[styles.value, !value && styles.placeholder]}>
            {displayDate}
          </Text>
        </View>
      </Pressable>

      {open && (
        <View style={styles.calendar}>
          <View style={styles.header}>
            <Pressable onPress={() => changeMonth(-1)}>
              <Text style={styles.arrow}>‹</Text>
            </Pressable>

            <Text style={styles.month}>
              {month.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </Text>

            <Pressable onPress={() => changeMonth(1)}>
              <Text style={styles.arrow}>›</Text>
            </Pressable>
          </View>

          <View style={styles.row}>
            {DAYS.map((day) => (
              <Text key={day} style={styles.dayName}>
                {day}
              </Text>
            ))}
          </View>

          <View style={styles.grid}>
            {dates.map((day, index) => (
              <View key={index} style={styles.cell}>
                {day && (
                  <Pressable
                    onPress={() => selectDate(day)}
                    style={[
                      styles.date,
                      value?.getDate() === day &&
                        value?.getMonth() === monthIndex &&
                        styles.selected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dateText,
                        value?.getDate() === day && styles.selectedText,
                      ]}
                    >
                      {day}
                    </Text>
                  </Pressable>
                )}
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },

  label: {
    color: colors.textMuted,
    fontSize: 12,
  },

  value: {
    marginTop: 4,
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },

  placeholder: {
    color: colors.textMuted,
  },

  calendar: {
    marginTop: 10,
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  arrow: {
    fontSize: 28,
    color: colors.primary,
  },

  month: {
    color: colors.text,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginTop: 16,
  },

  dayName: {
    width: "14.28%",
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 12,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  cell: {
    width: "14.28%",
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  date: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },

  selected: {
    backgroundColor: colors.primary,
  },

  dateText: {
    color: colors.text,
  },

  selectedText: {
    color: colors.primaryText,
    fontWeight: "700",
  },

  icon: {
    fontSize: 18,
  },
});
