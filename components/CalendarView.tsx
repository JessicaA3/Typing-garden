import React, { useState } from 'react';
import type { JournalEntries } from '../types';
import { formatDateToYYYYMMDD } from '../utils/dateUtils';
import { SproutIcon } from './icons/SproutIcon';

interface CalendarViewProps {
  entries: JournalEntries;
  onDateSelect: (date: Date) => void;
}

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const CalendarView: React.FC<CalendarViewProps> = ({ entries, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDay = firstDayOfMonth.getDay();

  const calendarDays = [];
  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(<div key={`empty-${i}`} className="p-2"></div>);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(Date.UTC(year, month, day));
    const dateKey = formatDateToYYYYMMDD(date);
    const hasEntry = !!entries[dateKey] && entries[dateKey].wordCount > 0;

    calendarDays.push(
      <div
        key={day}
        className={`p-2 border-2 border-accent/30 rounded-lg text-center cursor-pointer transition-all duration-200 ${
          hasEntry ? 'bg-primary/30 hover:bg-primary/50 transform scale-105' : 'hover:bg-accent/20'
        }`}
        onClick={() => onDateSelect(date)}
      >
        <div className="text-xl">{day}</div>
        {hasEntry && <div className="flex justify-center mt-1"><SproutIcon className="w-4 h-4 text-green-700" /></div>}
      </div>
    );
  }

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(year, month + offset, 1));
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/50 p-6 rounded-2xl shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <button onClick={() => changeMonth(-1)} className="px-4 py-2 bg-primary rounded-lg text-white hover:bg-primary/80 text-2xl shadow-md">&lt;</button>
        <h2 className="text-4xl font-display">
          {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h2>
        <button onClick={() => changeMonth(1)} className="px-4 py-2 bg-primary rounded-lg text-white hover:bg-primary/80 text-2xl shadow-md">&gt;</button>
      </div>
      <div className="grid grid-cols-7 gap-2 text-xl">
        {daysOfWeek.map(day => (
          <div key={day} className="font-bold text-center text-text-light">{day}</div>
        ))}
        {calendarDays}
      </div>
    </div>
  );
};