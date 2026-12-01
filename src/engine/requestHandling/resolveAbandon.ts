import type { RoundGameState } from '#engine/dataTypes/game/gameState.js';
import {
  hasEnoughPlayers,
  type PlayerId,
} from '#engine/dataTypes/playerState/player.js';
import {
  abandonGame,
  endGame,
  type GameAction,
} from '#engine/reducers/gameSlice.js';
import { applyActions } from '#engine/requestHandling/applyActions.js';

export function resolveAbandon(
  state: RoundGameState,
  playerId: PlayerId,
): GameAction[] {
  const abandonAction = abandonGame({ playerId });
  const stateAfterAbandon = applyActions(state, [abandonAction]);
  return hasEnoughPlayers(stateAfterAbandon.players)
    ? [abandonAction]
    : [abandonAction, endGame()];
}
