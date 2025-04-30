
import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';

const NoEvents: React.FC = () => {
  return (
    <div className="text-center py-6 bg-gray-50 rounded-lg">
      <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
      <h3 className="mt-2 text-sm font-medium text-gray-900">No events</h3>
      <p className="mt-1 text-sm text-gray-500">
        No events scheduled for this date.
      </p>
    </div>
  );
};

export default NoEvents;
