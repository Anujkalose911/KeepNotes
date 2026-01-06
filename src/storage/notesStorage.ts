import AsyncStorage from '@react-native-async-storage/async-storage';
import { Note } from '../types/Note';

const NOTES_KEY = 'KEEP_NOTES_V1'; //asyn is a key-value storage, this is the key under which all notes are stored

export const loadNotes = async (): Promise<Note[]> => {
  try {
    const raw = await AsyncStorage.getItem(NOTES_KEY);
    const notes: Note[] = raw ? JSON.parse(raw) : [];

    return notes.map((n, index) => ({ // data normalization to ensure all fields exist, older notes migght no t have these fields, so it ensures backward compatibility and consistent data structure
      ...n,
      isPinned: n.isPinned ?? false,
      position: n.position ?? index,
    }));
  } catch (error) {
    console.error("Failed to load notes", error);
    return [];
  }
};

export const saveNotes = async (notes: Note[]) => {
  try {
    await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error("Failed to save notes", error);
  }
};

export const addNote = async (note: Note) => {
  const notes = await loadNotes();
  const updated = [note, ...notes];
  await saveNotes(updated);
  return updated;
};

export const upsertNote = async (note: Note) => {
  const notes = await loadNotes();
  const idx = notes.findIndex((n) => n.id === note.id); // find if note already exists by checking its id

  let updatedNotes;

  if (idx >= 0) { // if exists, update it
    updatedNotes = [
      ...notes.slice(0, idx),
      note,
      ...notes.slice(idx + 1),
    ];
  } else { //if not, add it as new note
    updatedNotes = [note, ...notes];
  }

  await saveNotes(updatedNotes);
  return updatedNotes;
};



export const deleteNote = async (id: string) => {
  const notes = await loadNotes();
  const updated = notes.filter((n) => n.id !== id);  // react's filter method to remove the note with matching id
  await saveNotes(updated);
  return updated;
};

export const reorderNotes = async (newOrder: Note[]) => {
  const updated = newOrder.map((n, index) => ({
    ...n,
    position: index,
  }));

  await saveNotes(updated);
  return updated;
};
