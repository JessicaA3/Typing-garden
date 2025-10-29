import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'gardenJournalSettings';

interface AppSettings {
  isAiCompanionEnabled: boolean;
}

export const useAppSettings = () => {
  const [settings, setSettings] = useState<AppSettings>({
    isAiCompanionEnabled: false,
  });

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(STORAGE_KEY);
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error("Failed to load app settings from localStorage", error);
    }
  }, []);

  const saveSettings = useCallback((newSettings: Partial<AppSettings>) => {
    setSettings(prevSettings => {
      const updatedSettings = { ...prevSettings, ...newSettings };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedSettings));
      } catch (error) {
        console.error("Failed to save app settings to localStorage", error);
      }
      return updatedSettings;
    });
  }, []);

  return { settings, saveSettings };
};
