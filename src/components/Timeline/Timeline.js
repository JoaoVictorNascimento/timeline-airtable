import React, { useState, useMemo } from 'react';
import assignLanes from '../../assignLanes.js';
import TimelineNavigation from './TimelineNavigation';
import TimelineHeader from './TimelineHeader';
import TimelineLane from './TimelineLane';

const WINDOW_SIZE_DAYS = 90;
const STEP_DAYS = 30;

const Timeline = ({ items }) => {
  const lanes = assignLanes(items);
  const allDates = items.flatMap(item => [new Date(item.start), new Date(item.end)]);
  const absoluteMinDate = new Date(Math.min(...allDates));
  const absoluteMaxDate = new Date(Math.max(...allDates));
  
  const [currentWindowStart, setCurrentWindowStart] = useState(0);
  
  const { minDate, maxDate, totalDays, canGoBack, canGoForward } = useMemo(() => {
    const windowStartDate = new Date(absoluteMinDate.getTime());
    windowStartDate.setDate(windowStartDate.getDate() + currentWindowStart);
    
    const windowEndDate = new Date(windowStartDate.getTime());
    windowEndDate.setDate(windowEndDate.getDate() + WINDOW_SIZE_DAYS - 1);
    
    const effectiveEndDate = windowEndDate > absoluteMaxDate ? absoluteMaxDate : windowEndDate;
    
    const days = Math.ceil((effectiveEndDate.getTime() - windowStartDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    
    const totalProjectDays = Math.ceil((absoluteMaxDate.getTime() - absoluteMinDate.getTime()) / (1000 * 60 * 60 * 24));
    const maxWindowStart = Math.max(0, totalProjectDays - WINDOW_SIZE_DAYS + 1);
    
    return {
      minDate: windowStartDate,
      maxDate: effectiveEndDate,
      totalDays: days,
      canGoBack: currentWindowStart > 0,
      canGoForward: currentWindowStart < maxWindowStart
    };
  }, [currentWindowStart, absoluteMinDate, absoluteMaxDate]);
  
  const goBack = () => {
    setCurrentWindowStart(prev => Math.max(0, prev - STEP_DAYS));
  };
  
  const goForward = () => {
    const totalProjectDays = Math.ceil((absoluteMaxDate.getTime() - absoluteMinDate.getTime()) / (1000 * 60 * 60 * 24));
    const maxWindowStart = Math.max(0, totalProjectDays - WINDOW_SIZE_DAYS + 1);
    setCurrentWindowStart(prev => Math.min(maxWindowStart, prev + STEP_DAYS));
  };

  const getItemPosition = (item) => {
    const startDate = new Date(item.start);
    const endDate = new Date(item.end);
    
    const visibleStartDate = startDate < minDate ? minDate : startDate;
    const visibleEndDate = endDate > maxDate ? maxDate : endDate;
    
    const startOffset = Math.ceil((visibleStartDate - minDate) / (1000 * 60 * 60 * 24));
    const duration = Math.ceil((visibleEndDate - visibleStartDate) / (1000 * 60 * 60 * 24)) + 1;
    
    return {
      left: `${(startOffset / totalDays) * 100}%`,
      width: `${(duration / totalDays) * 100}%`
    };
  };

  return (
    <div className="p-5 bg-red-50">
      <TimelineNavigation
        minDate={minDate}
        maxDate={maxDate}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onGoBack={goBack}
        onGoForward={goForward}
      />

      <TimelineHeader
        minDate={minDate}
        totalDays={totalDays}
      />

      <div className="relative">
        {lanes.map((lane, laneIndex) => (
          <TimelineLane
            key={laneIndex}
            lane={lane}
            laneIndex={laneIndex}
            minDate={minDate}
            maxDate={maxDate}
            getItemPosition={getItemPosition}
          />
        ))}
      </div>
    </div>
  );
};

export default Timeline;
