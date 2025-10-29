
export interface JournalEntry {
  text: string;
  wordCount: number;
}

export interface JournalEntries {
  [date: string]: JournalEntry;
}
