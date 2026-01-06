import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Alert,
  Pressable,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import MasonryList from "@react-native-seoul/masonry-list";
import { Perf } from "../utils/perf";

import NoteCard from "../components/NoteCard";
import { Note } from "../types/Note";
import { deleteNote } from "../storage/notesStorage";

const NotesList = ({ notes, navigation, setNotes }: any) => {
  //  SEARCH
  const [search, setSearch] = useState("");

  // this is the filtered list based on search input
  const filteredNotes =
    search.trim().length === 0
      ? notes //display all notes if no search text is entered
      : notes.filter(
        (n: Note) =>
          (n.title || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          (n.content || "")
            .toLowerCase()
            .includes(search.toLowerCase())
      );

  //  Delete on long press
  const handleLongPress = (note: Note) => {
    Alert.alert("Delete Note", "Delete this note permanently?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const updated = await deleteNote(note.id); //delete from storage and not just state
          setNotes(updated);
        },
      },
    ]);
  };

  // Render each note
  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <Pressable
        android_ripple={{ color: "#ffffff20" }}
        style={({ pressed }) => [
          styles.pressable,
          pressed && { opacity: 0.6 },
        ]}
        onPress={() =>
          navigation.navigate("CreateNote", {
            note: item as Note,
            mode: "edit",
          })
        }
        onLongPress={() => handleLongPress(item as Note)}
      >
        <NoteCard note={item as Note} />
      </Pressable>
    ),
    [navigation]
  );

  // PERF
  const startedRef = useRef(false); // does not trigger re render if false
  if (!startedRef.current) {
    Perf.start("render_notes_list");
    startedRef.current = true;
  }

  useEffect(() => {
    Perf.end("render_notes_list");
  }, []);



  return (
    <SafeAreaView style={styles.safe} edges={["left", "right"]}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>KeepNotes</Text>
        <Text style={styles.headerSubtitle}>Organize to Optimize</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search notes"
          placeholderTextColor="#aaa"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* MASONRY GRID */}
      <MasonryList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />

      {/* ADD BUTTON */}
      <Pressable
        style={({ pressed }) => [
          styles.fab,
          pressed && { transform: [{ scale: 0.95 }] },
        ]}
        android_ripple={{ color: "#ffffff30", borderless: true }}
        onPress={() => navigation.navigate("CreateNote")}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    marginTop: 40,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 12,
  },

  headerTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#ffffff",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#a0a0a0",
    marginTop: 4,
  },

  searchContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  searchInput: {
    backgroundColor: "#1a1a1a",
    color: "#fff",
    padding: 12,
    borderRadius: 12,
    fontSize: 16,
  },

  list: {
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 120,
  },

  pressable: {
    borderRadius: 16,
    overflow: "hidden",
  },

  fab: {
    position: "absolute",
    right: 22,
    bottom: 32,
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "#1a73e8",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    overflow: "hidden",
  },

  fabText: {
    fontSize: 32,
    lineHeight: 32,
    color: "#ffffff",
  },
});

export default NotesList;
