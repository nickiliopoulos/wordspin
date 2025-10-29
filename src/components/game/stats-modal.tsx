'use client';

import { BarChartHorizontal } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import type { GameStats } from '@/lib/types';

type StatsModalProps = {
  isOpen: boolean;
  onClose: () => void;
  stats: GameStats;
};

const StatItem = ({ label, value }: { label: string; value: number | string }) => (
  <div className="flex flex-col items-center">
    <div className="text-3xl font-bold">{value}</div>
    <div className="text-xs text-muted-foreground">{label}</div>
  </div>
);

export function StatsModal({ isOpen, onClose, stats }: StatsModalProps) {
  const winPercentage = stats.gamesPlayed > 0 ? Math.round((stats.wins / stats.gamesPlayed) * 100) : 0;
  const maxDistribution = Math.max(...Object.values(stats.guessDistribution), 1);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Statistics</DialogTitle>
        </DialogHeader>
        <div className="flex justify-around text-center my-4">
          <StatItem label="Played" value={stats.gamesPlayed} />
          <StatItem label="Win %" value={winPercentage} />
          <StatItem label="Current Streak" value={stats.currentStreak} />
          <StatItem label="Max Streak" value={stats.maxStreak} />
        </div>
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-center">Guess Distribution</h3>
          <div className="space-y-2 text-sm">
            {Object.entries(stats.guessDistribution).map(([guess, count]) => (
              <div key={guess} className="flex items-center gap-2">
                <div className="w-4 font-mono">{guess}</div>
                <div className="flex-1">
                   <div
                    className="bg-primary h-5 rounded-sm flex items-center justify-end pr-2 text-primary-foreground"
                    style={{ width: `${(count / maxDistribution) * 100}%`, minWidth: '8%' }}
                  >
                    {count}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
