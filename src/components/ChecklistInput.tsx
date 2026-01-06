import React from "react";
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { ChecklistItem } from "../types/Note";

type Props = {
  items: ChecklistItem[];  //current checklist items
  onChange: (updated: ChecklistItem[]) => void;  //callback to notify parent of changes
};

const ChecklistInput = ({ items, onChange }: Props) => {
  const toggleChecked = (id: string) => {
    const updated = items.map((i) =>
      i.id === id ? { ...i, checked: !i.checked } : i
    );
    onChange(updated);
  };

  const updateText = (id: string, text: string) => {
    onChange(items.map((i) => (i.id === id ? { ...i, text } : i)));
  };

  const addItem = () => {
    onChange([
      ...items,
      {
        id: Math.random().toString(),
        text: "",
        checked: false,
      },
    ]);
  };

  return (
    <View style={{ gap: 14 }}>
      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          
          <TouchableOpacity
            onPress={() => toggleChecked(item.id)}
            style={[
              styles.checkbox,
              item.checked && styles.checkboxChecked,
            ]}
          >
            {item.checked && <Text style={styles.tick}>✔</Text>}
          </TouchableOpacity>

          
          <TextInput
            value={item.text}
            onChangeText={(t) => updateText(item.id, t)}
            placeholder="List item"
            placeholderTextColor="#777"
            style={[
              styles.textInput,
              item.checked && styles.checkedText,
            ]}
          />
        </View>
      ))}

      {/* Add new list item */}
      <TouchableOpacity onPress={addItem}>
        <Text style={styles.addText}>+ Add item</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: "#555",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: "#4A90E2",
    borderColor: "#4A90E2",
  },
  tick: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#333",
    paddingVertical: 4,
  },
  checkedText: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  addText: {
    color: "#4A90E2",
    fontSize: 16,
    marginTop: 10,
  },
});

export default ChecklistInput;
