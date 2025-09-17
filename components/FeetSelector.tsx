import React from 'react';

interface Option {
  id: string;
  label: string;
}

interface FeetSelectorProps<T extends Option> {
  options: T[];
  selected: T;
  onSelect: (option: T) => void;
  gridCols?: string;
}

export const FeetSelector: React.FC<FeetSelectorProps<any>> = ({
  options,
  selected,
  onSelect,
  gridCols = 'grid-cols-3',
}) => {
  return (
    <div className={`grid ${gridCols} gap-3`}>
      {options.map((option) => (
        <button
          key={option.id}
          onClick={() => onSelect(option)}
          className={`px-4 py-3 text-sm font-semibold rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
            selected.id === option.id
              ? 'bg-indigo-600 text-white border-indigo-600 shadow'
              : 'bg-white text-gray-700 border-gray-300 hover:border-indigo-400 hover:text-indigo-500'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};
