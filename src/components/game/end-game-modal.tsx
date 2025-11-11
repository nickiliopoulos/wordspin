'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { LetterStatus } from '@/lib/types';
import { MAX_GUESSES } from '@/lib/constants';

type EndGameModalProps = {
  isOpen: boolean;
  onClose: () => void;
  gameState: 'WON' | 'LOST';
  solution: string;
  guesses: string[];
  statuses: LetterStatus[][];
  timeTaken: number | null;
  pointsEarned: number | null;
  coinsEarned: number | null;
};

export function EndGameModal({
  isOpen,
  onClose,
  gameState,
  solution,
  guesses,
  statuses,
  timeTaken,
  pointsEarned,
  coinsEarned,
}: EndGameModalProps) {
  const { toast } = useToast();

  const handlePlayAgain = () => {
    window.location.reload();
  };

  const generateShareText = () => {
    const title = gameState === 'WON' ? 'Congratulations!' : 'Nice Try!';
    const attemptCount = gameState === 'WON' ? guesses.length : 'X';
    let shareableContent = `Lexi Clues ${attemptCount}/${MAX_GUESSES}`;
    if (gameState === 'WON' && timeTaken) {
        const minutes = Math.floor(timeTaken / 60);
        const seconds = timeTaken % 60;
        shareableContent += ` (${minutes}m ${seconds}s)`;
    }
    shareableContent += ` - ${title}\n\n`;
    
    if (statuses) {
      shareableContent += statuses
        .map(row =>
          row
            .map(status => {
              switch (status) {
                case 'correct':
                  return '🟩';
                case 'present':
                return '🟨';
                case 'absent':
                default:
                  return '⬛';
              }
            })
            .join('')
        )
        .join('\n');
    }

    return shareableContent;
  };

  const handleShare = () => {
    const textToShare = generateShareText();
    navigator.clipboard.writeText(textToShare).then(() => {
      toast({
        description: 'Copied results to clipboard!',
      });
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {gameState === 'WON' ? 'Congratulations!' : 'Game Over'}
          </DialogTitle>
          <DialogDescription className="text-center pt-2">
            The word was: <strong className="uppercase font-bold text-primary">{solution}</strong>
            {gameState === 'WON' && timeTaken !== null && (
                <div className="mt-2">
                    You solved it in {Math.floor(timeTaken / 60)}m {timeTaken % 60}s!
                </div>
            )}
            {gameState === 'WON' && pointsEarned !== null && (
                <div className="mt-2 font-bold">
                    🚨 You earned {pointsEarned} points!
                </div>
            )}
            {gameState === 'WON' && coinsEarned !== null && (
                <div className="mt-2 font-bold">
                    🪙 You earned {coinsEarned} coins!
                </div>
            )}
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center pt-4 gap-4">
          <Button onClick={handlePlayAgain}>Play Again</Button>
          <Button onClick={handleShare} variant="outline">
            Share Results
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
