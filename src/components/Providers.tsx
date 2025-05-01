
import React from 'react';
import { Toaster } from '@/components/ui/toaster';

const Providers: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
};

export default Providers;
