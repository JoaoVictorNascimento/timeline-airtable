import React from 'react';
import { TooltipProvider } from '../components/ui/tooltip';

const Providers = ({ children }) => {
  return (
    <TooltipProvider delayDuration={300}>
      {children}
    </TooltipProvider>
  );
};

export default Providers;