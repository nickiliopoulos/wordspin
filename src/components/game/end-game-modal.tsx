'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

type EndGameModalProps = {
  isOpen: boolean;
  onClose: () => void;
  gameState: 'WON' | 'LOST';
  solution: string;
};

export function EndGameModal({ isOpen, onClose, gameState, solution }: EndGameModalProps) {
  const handlePlayAgain = () => {
    window.location.reload();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {gameState === 'WON' ? 'Congratulations!' : 'Nice Try!'}
          </DialogTitle>
          <DialogDescription className="text-center pt-2">
            The word was: <strong className="uppercase font-bold text-primary">{solution}</strong>
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center pt-4">
            <Button onClick={handlePlayAgain}>
                Play Again
            </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
