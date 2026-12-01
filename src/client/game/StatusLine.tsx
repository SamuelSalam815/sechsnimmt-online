import {
  countRounds,
  isWaitingForOtherPicks,
  statusLineText,
} from '#client/game/gameView.js';
import { MiniWindow } from '#client/MiniWindow.js';
import type { Session } from '#client/store/clientStore.js';
import { useAppSelector } from '#client/store/hooks.js';
import type { RoundGameState } from '#engine/dataTypes/game/gameState.js';

export function StatusLine({
  session,
  game,
}: {
  session: Session;
  game: RoundGameState;
}) {
  const history = useAppSelector((state) => state.engine.history);
  return (
    <MiniWindow title={`Round ${countRounds(history)}`}>
      <p
        className={`status-line ${isWaitingForOtherPicks(game, session.playerId) ? 'status-line-waiting' : ''}`}
      >
        {statusLineText(game, history, session.playerId)}
      </p>
    </MiniWindow>
  );
}
