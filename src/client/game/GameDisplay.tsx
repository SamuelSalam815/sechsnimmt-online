import { GameLog } from '#client/game/GameLog.js';
import { HandArea } from '#client/game/HandArea.js';
import { PlayArea } from '#client/game/PlayArea.js';
import { PlayerStatus } from '#client/game/PlayerStatus.js';
import { StatusLine } from '#client/game/StatusLine.js';
import { useAppSelector } from '#client/store/hooks.js';
import { GamePhase } from '#engine/dataTypes/game/gameState.js';

export function GameDisplay() {
  const session = useAppSelector((state) => state.session);
  const game = useAppSelector((state) => state.engine.game);
  // The screen choice shows the game display only to a client with a session.
  if (session === null) {
    return null;
  }
  if (game.phase === GamePhase.PreStart) {
    return <p>Waiting for the deal</p>;
  }
  return (
    <div>
      <StatusLine session={session} game={game} />
      <div className="table-and-players">
        <PlayArea session={session} game={game} />
        <PlayerStatus session={session} game={game} />
      </div>
      <GameLog />
      <HandArea session={session} game={game} />
    </div>
  );
}
