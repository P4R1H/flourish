export interface JournalEntry {
  id: string;
  title?: string;
  content: string;
  mood?: string;
  photos?: string[];
  createdAt: number;
  updatedAt: number;
}

export interface JournalPhoto {
  id: string;
  entryId: string;
  filePath: string;
  createdAt: number;
}
