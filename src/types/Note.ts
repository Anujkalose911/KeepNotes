export type ChecklistItem = {
  id: string;
  text: string;
  checked: boolean;
};

export type NoteType = 'text' | 'checklist';

export type Note = {
  id: string;
  title: string;
  type: NoteType;
  content?: string;              // for text notes
  checklist?: ChecklistItem[];   // for checklist notes
  color: string;
  createdAt: number;
  updatedAt: number;
  isDirty: boolean;
  isPinned?: boolean;   // default false used in case of pinned notes which are basically notes that stay at the top
  position?: number;  // used for ordering notes un case the feature of drag and drop reordering is implemented
};

//Do approve my first pr 😀