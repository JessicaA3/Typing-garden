import React, { useState, useCallback, useMemo } from 'react';
import { useJournal } from './hooks/useJournal';
import { JournalView } from './components/JournalView';
import { CalendarView } from './components/CalendarView';
import { Header } from './components/Header';
import { formatDateToYYYYMMDD } from './utils/dateUtils';
import type { JournalEntry } from './types';

type View = 'journal' | 'calendar';

const App: React.FC = () => {
  const { entries, saveEntry } = useJournal();
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [view, setView] = useState<View>('journal');

  const handleDateSelect = useCallback((date: Date) => {
    setSelectedDate(date);
    setView('journal');
  }, []);
  
  const handleSaveEntry = useCallback((date: Date, entry: JournalEntry) => {
    saveEntry(formatDateToYYYYMMDD(date), entry);
  }, [saveEntry]);

  const selectedEntry = useMemo(() => {
    return entries[formatDateToYYYYMMDD(selectedDate)] || { text: '', wordCount: 0 };
  }, [entries, selectedDate]);

  return (
    <div className="min-h-screen bg-background text-text-main font-sans flex flex-col items-center p-4 sm:p-6">
      <div className="w-full max-w-4xl mx-auto">
        <Header currentView={view} setView={setView} />
        <main className="mt-6">
          {view === 'journal' ? (
            <JournalView 
              key={formatDateToYYYYMMDD(selectedDate)}
              selectedDate={selectedDate}
              entry={selectedEntry} 
              onSave={handleSaveEntry}
              onDateChange={setSelectedDate}
            />
          ) : (
            <CalendarView 
              entries={entries} 
              onDateSelect={handleDateSelect} 
            />
          )}
        </main>
      </div>
    </div>
  );
};

export default App;