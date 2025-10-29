import React from 'react';
import { CalendarIcon } from './icons/CalendarIcon';
import { JournalIcon } from './icons/JournalIcon';

interface HeaderProps {
  currentView: 'journal' | 'calendar';
  setView: (view: 'journal' | 'calendar') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  return (
    <header className="flex justify-between items-center pb-4 border-b-4 border-text-main border-dotted">
      <h1 className="text-4xl sm:text-5xl font-display text-text-main">Garden Journal</h1>
      <nav>
        <button
          onClick={() => setView(currentView === 'journal' ? 'calendar' : 'journal')}
          className="p-2 rounded-full hover:bg-primary/20 transition-colors duration-200"
          aria-label={currentView === 'journal' ? 'View calendar' : 'View journal'}
        >
          {currentView === 'journal' ? (
            <CalendarIcon className="w-8 h-8 text-text-main" />
          ) : (
            <JournalIcon className="w-8 h-8 text-text-main" />
          )}
        </button>
      </nav>
    </header>
  );
};