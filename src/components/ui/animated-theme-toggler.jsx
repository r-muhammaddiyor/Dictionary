import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('theme');

    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setIsDark(true);
    } else {
      document.documentElement.classList.remove('dark');
      setIsDark(false);
    }
  }, []);

  const toggleTheme = () => {
    const newValue = !isDark;
    setIsDark(newValue);

    if (newValue) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  return (
    <div className="flex items-center gap-4">
      {/* Toggle */}
      <div
        onClick={toggleTheme}
        className={`w-14 h-7 flex items-center rounded-full p-1 cursor-pointer transition
          ${isDark ? 'bg-gray-700' : 'bg-gray-300'}`}
      >
        <div
          className={`w-5 h-5 bg-white rounded-full shadow-md transform transition
            ${isDark ? 'translate-x-7' : ''}`}
        />
      </div>

      {/* Icon */}
      {isDark ? <Sun className="text-yellow-400" /> : <Moon className="text-gray-600" />}
    </div>
  );
};
