
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CarouselNavButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
}

const CarouselNavButtons: React.FC<CarouselNavButtonsProps> = ({ onPrevious, onNext }) => {
  return (
    <div className="flex justify-center space-x-2">
      <Button 
        variant="outline" 
        size="icon" 
        className="rounded-full bg-white/80 backdrop-blur-sm"
        onClick={onPrevious}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button 
        variant="outline" 
        size="icon" 
        className="rounded-full bg-white/80 backdrop-blur-sm"
        onClick={onNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default CarouselNavButtons;
