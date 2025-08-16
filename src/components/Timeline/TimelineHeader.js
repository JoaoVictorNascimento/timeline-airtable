import React from 'react';
import { formatDateToDayMonth } from "../helpers";

const TimelineHeader = ({ minDate, totalDays }) => {
  return (
    <div className="flex mb-5 min-h-[40px] items-end">
      <div className="min-w-[80px] pr-4"></div>
      <div className="flex-1 relative h-10 border-b border-gray-300">
        <div className="relative h-full">
          {Array.from({ length: Math.ceil(totalDays / 7) }, (_, i) => {
            const weekDate = new Date(minDate);
            weekDate.setDate(minDate.getDate() + (i * 7));
            return (
              <div 
                key={i} 
                className="absolute bottom-1 text-xs text-gray-600 transform -translate-x-1/2 whitespace-nowrap"
                style={{ left: `${(i * 7 / totalDays) * 100}%` }}
              >
                {formatDateToDayMonth(weekDate)}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TimelineHeader;
