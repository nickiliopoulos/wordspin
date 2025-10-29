'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { GameTile } from './game-tile';

type HelpModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">How to Play</DialogTitle>
          <DialogDescription className="text-center">
            Guess the word in 6 tries.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>Each guess must be a valid 5-letter word. Hit the enter button to submit.</p>
          <p>After each guess, the color of the tiles will change to show how close your guess was to the word.</p>
          <hr />
          <div className="space-y-3">
            <p className="font-bold">Examples</p>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10">
                <GameTile letter="W" status="correct" isFlipped={true} animationDelay="0s" />
              </div>
              <p>The letter <strong>W</strong> is in the word and in the correct spot.</p>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-10 h-10">
                <GameTile letter="I" status="present" isFlipped={true} animationDelay="0s" />
              </div>
              <p>The letter <strong>I</strong> is in the word but in the wrong spot.</p>
            </div>
            <div className="flex items-center gap-2">
               <div className="w-10 h-10">
                <GameTile letter="U" status="absent" isFlipped={true} animationDelay="0s" />
              </div>
              <p>The letter <strong>U</strong> is not in the word in any spot.</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
