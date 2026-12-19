'use client';

import ArenaStage from '@/components/ArenaStage';

export default function TugOfWarVisual({
  player1Progress,
  player2Progress,
  totalQuestions,
  player1Name,
  player2Name,
  player1Wrong = 0,
  player2Wrong = 0,
  winner = null,
}: {
  player1Progress: number;
  player2Progress: number;
  totalQuestions: number;
  player1Name: string;
  player2Name: string;
  player1Wrong?: number;
  player2Wrong?: number;
  winner?: 'p1' | 'p2' | 'draw' | null;
}) {
  return (
    <ArenaStage
      mode="tug"
      total={totalQuestions}
      p1={{ name: player1Name, progress: player1Progress, wrong: player1Wrong }}
      p2={{ name: player2Name, progress: player2Progress, wrong: player2Wrong }}
      winner={winner}
    />
  );
}
