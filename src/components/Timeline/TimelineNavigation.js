import React from 'react';
import { formatDateToDayMonth } from "../helpers";

const TimelineNavigation = ({ 
  minDate, 
  maxDate, 
  canGoBack, 
  canGoForward, 
  onGoBack, 
  onGoForward 
}) => {
  return (
    <div className="flex mb-3 items-center justify-between gap-8">
      <button
        onClick={onGoBack}
        disabled={!canGoBack}
        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors ${
          canGoBack 
            ? 'bg-gray-600 text-white hover:bg-gray-700' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
        title="Período anterior"
      >
        ←
      </button>
      
      <span className="text-xs text-gray-500">
        {formatDateToDayMonth(minDate)} - {formatDateToDayMonth(maxDate)}
      </span>
      
      <button
        onClick={onGoForward}
        disabled={!canGoForward}
        className={`w-7 h-7 rounded-full flex items-center justify-center text-sm transition-colors ${
          canGoForward 
            ? 'bg-gray-600 text-white hover:bg-gray-700' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
        title="Próximo período"
      >
        →
      </button>
    </div>
  );
};

export default TimelineNavigation;
