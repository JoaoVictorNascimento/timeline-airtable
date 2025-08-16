import React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import { formatDateToYearMonthDay } from "../helpers";

const TimelineItem = ({ item, position, laneIndex }) => {
  const laneColors = [
    'bg-gradient-to-r from-emerald-500 to-green-500',
    'bg-gradient-to-r from-indigo-500 to-purple-600',
    'bg-gradient-to-r from-red-500 to-red-600',
    'bg-gradient-to-r from-orange-600 to-red-500',
    'bg-gradient-to-r from-amber-500 to-orange-500',
  ];

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div
          className={`absolute top-1 h-10 ${laneColors[laneIndex % laneColors.length]} rounded-md cursor-pointer transition-all duration-200 hover:transform hover:-translate-y-1 hover:shadow-lg min-w-[20px] shadow-sm`}
          style={position}
        >
          <div className="px-3 py-2 h-full flex flex-col justify-center text-white overflow-hidden">
            <span className="text-xs font-semibold whitespace-nowrap overflow-hidden text-ellipsis leading-tight">
              {item.name}
            </span>
            <span className="text-[10px] opacity-90 whitespace-nowrap overflow-hidden text-ellipsis hidden sm:block">
              {formatDateToYearMonthDay(item.start)} - {formatDateToYearMonthDay(item.end)}
            </span>
          </div>
        </div>
      </TooltipTrigger>
      <TooltipContent>
        <div className="max-w-xs">
          <p className="font-semibold text-sm">{item.name}</p>
          <p className="text-xs text-muted-foreground mt-1">
            <span className="font-medium">Start:</span> {formatDateToYearMonthDay(item.start)}
          </p>
          <p className="text-xs text-muted-foreground">
            <span className="font-medium">End:</span> {formatDateToYearMonthDay(item.end)}
          </p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
};

export default TimelineItem;
