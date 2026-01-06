import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Note } from "../types/Note";

const NoteCard = React.memo(({ note }: { note: Note }) => { // Memoized component for rendering individual note cards so it re renders only when note prop changes
  return (
    <View style={styles.card}>
      {note.title ? (
        <Text style={styles.title} numberOfLines={2}>{note.title}</Text>
      ) : null}

      {/* TEXT NOTE */}
      {note.type === "text" && note.content ? (
        <Text style={styles.content} numberOfLines={7}>
          {note.content}
        </Text>
      ) : null}

      {/* CHECKLIST PREVIEW */}
      {note.type === "checklist" &&
        note.checklist?.slice(0, 6).map((item) => (
          <View key={item.id} style={styles.row}>
            <View
              style={[
                styles.checkbox,
                item.checked && styles.checkboxChecked,
              ]}
            >
              {item.checked && <Text style={styles.tick}>✔</Text>}
            </View>

            <Text
              style={[
                styles.content,
                item.checked && styles.checkedText,
              ]}
              numberOfLines={1}
            >
              {item.text}
            </Text>
          </View>
        ))}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1c1c1c",
    borderRadius: 12,
    padding: 14,
    margin: 6,
    borderWidth: 1,
    borderColor: "#2a2a2a",
  },
  title: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 6,
  },
  content: {
    color: "#d6d6d6",
    fontSize: 14,
    marginBottom: 4,
    lineHeight: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 3,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: "#555",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  checkboxChecked: {
    backgroundColor: "#4A90E2",
    borderColor: "#4A90E2",
  },
  tick: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },
  checkedText: {
    color: "#999",
    textDecorationLine: "line-through",
  },
});

export default NoteCard;
