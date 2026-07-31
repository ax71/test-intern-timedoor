import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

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

  const dates = Array.from(
    {
      length: firstDay + daysInMonth,
    },
    (_, index) => (index < firstDay ? null : index - firstDay + 1),
  );

  const isSelected = (day: number) =>
    value?.getDate() === day &&
    value?.getMonth() === monthIndex &&
    value?.getFullYear() === year;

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
      {label && <Text style={styles.label}>{label}</Text>}

      <Pressable style={styles.field} onPress={() => setOpen(true)}>
        <Text style={[styles.value, !value && styles.placeholder]}>
          {displayDate}
        </Text>
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Pressable
            style={styles.calendar}
            onPress={(event) => event.stopPropagation()}
          >
            {/* Header */}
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

            {/* Day Name */}
            <View style={styles.row}>
              {DAYS.map((day) => (
                <Text key={day} style={styles.dayName}>
                  {day}
                </Text>
              ))}
            </View>

            {/* Calendar Grid */}
            <View style={styles.grid}>
              {dates.map((day, index) => (
                <View key={index} style={styles.cell}>
                  {day !== null && (
                    <Pressable
                      onPress={() => selectDate(day)}
                      style={[styles.date, isSelected(day) && styles.selected]}
                    >
                      <Text
                        style={[
                          styles.dateText,
                          isSelected(day) && styles.selectedText,
                        ]}
                      >
                        {day}
                      </Text>
                    </Pressable>
                  )}
                </View>
              ))}
            </View>

            <Pressable
              style={styles.closeButton}
              onPress={() => setOpen(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    width: "100%",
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
    marginBottom: 6,
  },

  value: {
    color: colors.text,
    fontSize: 15,
    fontWeight: "600",
  },

  placeholder: {
    color: colors.textMuted,
    fontWeight: "400",
  },

  icon: {
    fontSize: 18,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  calendar: {
    width: "100%",
    maxWidth: 360,
    padding: 20,
    borderRadius: 16,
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
    fontSize: 32,
    color: colors.primary,
  },

  month: {
    color: colors.text,
    fontSize: 16,
    fontWeight: "700",
  },

  row: {
    flexDirection: "row",
    marginTop: 16,
  },

  dayName: {
    width: `${100 / 7}%`,
    textAlign: "center",
    color: colors.textMuted,
    fontSize: 12,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  cell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  date: {
    width: 38,
    height: 38,
    borderRadius: 19,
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

  closeButton: {
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: colors.primary,
    alignItems: "center",
  },

  closeText: {
    color: colors.primaryText,
    fontWeight: "700",
  },
});
