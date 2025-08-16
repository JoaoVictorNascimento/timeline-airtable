import React from 'react';
import TimelineItem from './TimelineItem';

const TimelineLane = ({ 
  lane, 
  laneIndex, 
  minDate, 
  maxDate, 
  getItemPosition 
}) => {
  const visibleItems = lane.filter(item => {
    const itemStart = new Date(item.start);
    const itemEnd = new Date(item.end);
    return itemStart <= maxDate && itemEnd >= minDate;
  });

  return (
    <div className="flex mb-4 min-h-[60px] items-center">
      <div className="min-w-[80px] text-xs text-gray-500 text-right pr-4 font-medium">
        Lane {laneIndex + 1}
      </div>
      <div className="flex-1 relative h-12 bg-gray-50 border border-gray-200 rounded">
        {visibleItems.map((item) => {
          const position = getItemPosition(item);
          return (
            <TimelineItem
              key={item.id}
              item={item}
              position={position}
              laneIndex={laneIndex}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TimelineLane;
