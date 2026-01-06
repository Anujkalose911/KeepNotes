import React, { useEffect, useRef, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { v4 as uuidv4 } from "uuid";// this generates unique IDs for notes imp

import ChecklistInput from "../components/ChecklistInput";
import { upsertNote } from "../storage/notesStorage"; // function to update/insert notes
import { Note, ChecklistItem, NoteType } from "../types/Note";

import { logEvent, logBreadcrumb, logError } from "../utils/logger";

const CreateNote = ({ navigation, route, setNotes }: any) => {
  const existingNote = route?.params?.note ?? null;  //if user clicks on an existing note to edit or clicks on plus then val is null

  const [title, setTitle] = useState(existingNote?.title || "");
  const [content, setContent] = useState(existingNote?.content || "");
  const [type, setType] = useState<NoteType>(existingNote?.type || "text");
  const [checklist, setChecklist] = useState<ChecklistItem[]>(
    existingNote?.checklist || []
  );

  // Log page load
  useEffect(() => {
    if (existingNote) logEvent("Editing note", { id: existingNote.id });
    else logEvent("Creating new note");
  }, []);

  const hasSaved = useRef(false);  // prevention of duplicate saves

  // ----------------------------------------
  //  SAVE WITH FULL VALIDATION
  // ----------------------------------------
  const saveIfNeeded = async () => {
    if (hasSaved.current) return;

    try {
      logEvent("Attempting save...");

      const trimmedTitle = title.trim();
      const trimmedContent = content.trim();  //these both are for avioding white space only notes and it also removes extra spaces

      // TEXT NOTE VALIDATION to avoid saving empty notes
      if (type === "text") {
        if (!trimmedTitle && !trimmedContent) {
          logEvent("Skipped save: empty text note");
          hasSaved.current = true;
          return;
        }
      }

      // CHECKLIST VALIDATION similar to text note
      if (type === "checklist") {
        const nonEmpty = checklist.filter(
          (i) => i.text && i.text.trim().length > 0
        );
        if (nonEmpty.length === 0) {
          logEvent("Skipped save: empty checklist note");
          hasSaved.current = true;
          return;
        }
      }

      // ----------------------------------------
      //   CREATE CLEAN NOTE OBJECT
      // ----------------------------------------
      const note: Note = {
        id: existingNote ? existingNote.id : uuidv4(),
        title: trimmedTitle,
        type,
        content: type === "text" ? trimmedContent : undefined,
        checklist:
          type === "checklist"
            ? checklist.filter((i) => i.text.trim().length > 0)
            : undefined,
        color: existingNote?.color || "#E3F2FD",
        createdAt: existingNote?.createdAt || Date.now(),
        updatedAt: Date.now(),
        isDirty: false,
      };

      const updatedList = await upsertNote(note);
      setNotes(updatedList);

      logEvent("Save successful", { id: note.id });
      hasSaved.current = true;
    } catch (err) {
      logError("Save failed", err);
    }
  };

  // Save automatically on exiting the page supposingly user pressed back button or navigated away or closed the app
  useEffect(() => {
    const sub = navigation.addListener("beforeRemove", saveIfNeeded);
    return sub;
  }, [title, content, checklist, type]);

  // ----------------------------------------
  //   UI
  // ----------------------------------------
  return (
    <SafeAreaView style={styles.safe}>
      {/* BACK BUTTON */}
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => {
            logBreadcrumb("Pressed Back");
            navigation.goBack();
          }}
        >
          <Text style={styles.back}>←</Text>
        </TouchableOpacity>
      </View>

      {/* TYPE SELECTOR */}
      <View style={styles.typeRow}>
        <TouchableOpacity onPress={() => setType("text")}>
          <Text style={[styles.type, type === "text" && styles.active]}>
            Text
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setType("checklist")}>
          <Text style={[styles.type, type === "checklist" && styles.active]}>
            Checklist
          </Text>
        </TouchableOpacity>
      </View>

      {/* INPUT AREA */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <TextInput
            placeholder="Title"
            placeholderTextColor="#9e9e9e"
            value={title}
            onChangeText={(t) => {
              logBreadcrumb("Title changed");
              setTitle(t);
            }}
            style={styles.title}
            autoFocus
          />

          {type === "text" ? (
            <TextInput
              placeholder="Note"
              placeholderTextColor="#9e9e9e"
              value={content}
              onChangeText={(t) => {
                logBreadcrumb("Content changed");
                setContent(t);
              }}
              style={styles.note}
              multiline
            />
          ) : (
            <ChecklistInput
              items={checklist}
              onChange={(items) => {
                logBreadcrumb("Checklist updated");
                setChecklist(items);
              }}
            />
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// ----------------------------------------
//   STYLES
// ----------------------------------------
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#000",
  },
  topBar: {
    height: 48,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  back: {
    color: "#fff",
    fontSize: 22,
  },
  typeRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  type: {
    marginRight: 16,
    color: "#9e9e9e",
    fontSize: 16,
  },
  active: {
    color: "#fff",
    fontWeight: "600",
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    color: "#fff",
    marginBottom: 12,
  },
  note: {
    flex: 1,
    fontSize: 16,
    color: "#fff",
    textAlignVertical: "top",
  },
});

export default CreateNote;
