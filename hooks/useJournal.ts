
import { useState, useCallback, useEffect } from 'react';
import type { JournalEntries, JournalEntry } from '../types';

const STORAGE_KEY = 'gardenJournalEntries';

export const useJournal = () => {
  const [entries, setEntries] = useState<JournalEntries>({});

  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem(STORAGE_KEY);
      if (storedEntries) {
        setEntries(JSON.parse(storedEntries));
      }
    } catch (error) {
      console.error("Failed to load journal entries from localStorage", error);
    }
  }, []);

  const saveEntry = useCallback((dateKey: string, entry: JournalEntry) => {
    setEntries(prevEntries => {
      const newEntries = {
        ...prevEntries,
        [dateKey]: entry
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newEntries));
      } catch (error) {
        console.error("Failed to save journal entry to localStorage", error);
      }
      return newEntries;
    });
  }, []);

  return { entries, saveEntry };
};
