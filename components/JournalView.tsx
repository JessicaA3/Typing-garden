import React, { useState, useEffect, useRef } from 'react';
import { Garden } from './Garden';
import type { JournalEntry } from '../types';
import { formatDateToYYYYMMDD } from '../utils/dateUtils';
import { useAppSettings } from '../hooks/useAppSettings';
import { getLocalCompanionMessage } from '../utils/sentiment';

interface JournalViewProps {
  selectedDate: Date;
  entry: JournalEntry;
  onSave: (date: Date, entry: JournalEntry) => void;
  onDateChange: (date: Date) => void;
}

const countWords = (text: string): number => {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
};

export const JournalView: React.FC<JournalViewProps> = ({ selectedDate, entry, onSave, onDateChange }) => {
  const [text, setText] = useState(entry.text);
  const [wordCount, setWordCount] = useState(entry.wordCount);
  const dateInputRef = useRef<HTMLInputElement>(null);
  
  const { settings, saveSettings } = useAppSettings();
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [companionMessage, setCompanionMessage] = useState<string | null>(null);

  useEffect(() => {
    setText(entry.text);
    setWordCount(entry.wordCount);
  }, [entry]);
  
  // Debounced effect for local companion call
  useEffect(() => {
    // Conditions to exit early: AI disabled, not enough words, or a message is already showing.
    if (!settings.isAiCompanionEnabled || wordCount < 15 || companionMessage) {
      return;
    }

    setIsAiLoading(true);
    const handler = setTimeout(() => {
      const message = getLocalCompanionMessage(text);
      if (message) {
        setCompanionMessage(message);
      }
      setIsAiLoading(false);
    }, 2000); // 2 second debounce

    return () => {
      clearTimeout(handler);
      // Clean up loading state if text changes before completion
      if (isAiLoading) setIsAiLoading(false); 
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, wordCount, settings.isAiCompanionEnabled]);

  // Reset companion message when the date changes
  useEffect(() => {
    setCompanionMessage(null);
  }, [selectedDate]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    const newWordCount = countWords(newText);
    setText(newText);
    setWordCount(newWordCount);
    onSave(selectedDate, { text: newText, wordCount: newWordCount });
    // Clear old message when user starts typing again
    if (companionMessage) {
      setCompanionMessage(null);
    }
  };
  
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [year, month, day] = e.target.value.split('-').map(Number);
    // Use UTC to avoid timezone issues with date picker
    const newDate = new Date(Date.UTC(year, month - 1, day));
    onDateChange(newDate);
  };
  
  const handleToggleAiCompanion = (e: React.ChangeEvent<HTMLInputElement>) => {
    saveSettings({ isAiCompanionEnabled: e.target.checked });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      <div className="order-2 lg:order-1 flex flex-col">
        <div className="relative">
          <h2 
            className="text-3xl font-display text-center mb-4 cursor-pointer hover:text-primary"
            onClick={() => dateInputRef.current?.showPicker()}
          >
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
          </h2>
          <input 
            type="date"
            ref={dateInputRef}
            value={formatDateToYYYYMMDD(selectedDate)}
            onChange={handleDateChange}
            className="opacity-0 absolute top-0 left-0 w-full h-full cursor-pointer"
          />
        </div>
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Start writing to grow your garden..."
          className="w-full flex-grow bg-white/70 border-4 border-accent rounded-2xl p-4 focus:outline-none focus:ring-4 focus:ring-secondary/50 resize-none min-h-[50vh] text-2xl leading-relaxed shadow-[5px_5px_0px_0px_rgba(167,139,250,0.7)]"
        />
        <div className="flex justify-between items-center mt-2 text-lg text-text-light">
          <div className="flex items-center space-x-2">
             <input
                type="checkbox"
                id="ai-toggle"
                checked={settings.isAiCompanionEnabled}
                onChange={handleToggleAiCompanion}
                className="h-5 w-5 rounded text-primary focus:ring-secondary cursor-pointer"
             />
             <label htmlFor="ai-toggle" className="cursor-pointer select-none" title="Get a friendly message from your garden based on your writing. This happens entirely on your device.">
                Garden Companion
                {isAiLoading && '...'}
             </label>
          </div>
          <div>Word count: {wordCount}</div>
        </div>
        {settings.isAiCompanionEnabled && wordCount === 0 && (
             <p className="text-sm text-text-light mt-1 text-left">Write about 15 words and pause to see a message!</p>
        )}
      </div>
      <div className="order-1 lg:order-2 flex items-center justify-center p-4 bg-primary/10 rounded-2xl min-h-[50vh] lg:min-h-0">
        <Garden 
            wordCount={wordCount} 
            date={selectedDate} 
            companionMessage={companionMessage}
            onCompanionMessageComplete={() => setCompanionMessage(null)}
        />
      </div>
    </div>
  );
};