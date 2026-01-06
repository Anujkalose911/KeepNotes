import React, { useEffect, useState } from "react";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";


import NotesList from "./src/screens/NotesList";
import CreateNote from "./src/screens/CreateNote";

/* Storage & Utilities */
import { loadNotes } from "./src/storage/notesStorage";
import { Perf } from "./src/utils/perf";
import { logEvent } from "./src/utils/logger";

/* Types & Safety */
import { Note } from "./src/types/Note";
import ErrorBoundary from "./src/components/ErrorBoundary";

/* Suppress known warnings */
import "./src/ignoreWarnings";

/* ---------------- Navigation Types ---------------- */

export type RootStackParamList = {
  Notes: undefined;
  CreateNote: {
    note?: Note;                 // passed when editing
    mode?: "create" | "edit";    // controls screen behavior
  } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();


const MemoNotesList = React.memo(NotesList);

/* ---------------- Root App ---------------- */

const App = () => {
  /* App-level state: single source of truth */
  const [notes, setNotes] = useState<Note[]>([]);

  /* Load notes once when app starts */
  useEffect(() => {
    const load = async () => {
      Perf.start("load_notes");                 // performance measurement
      logEvent("App started — loading notes");

      const storedNotes = await loadNotes();    // read from AsyncStorage

      Perf.end("load_notes");
      setNotes(storedNotes);                    // triggers UI render
    };

    load();
  }, []);

  return (
    <ErrorBoundary>
      {/* Status bar styling for dark theme */}
      <StatusBar barStyle="light-content" />

      {/* Navigation root */}
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>

          {/* Home Screen */}
          <Stack.Screen name="Notes">
            {(props) => (
              <MemoNotesList
                {...props}
                notes={notes}
                setNotes={setNotes}
              />
            )}
          </Stack.Screen>

          {/* Create / Edit Screen */}
          <Stack.Screen name="CreateNote">
            {(props) => (
              <CreateNote
                {...props}
                setNotes={setNotes}
              />
            )}
          </Stack.Screen>

        </Stack.Navigator>
      </NavigationContainer>
    </ErrorBoundary>
  );
};

export default App;
