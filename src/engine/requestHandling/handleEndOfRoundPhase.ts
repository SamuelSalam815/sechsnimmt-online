import type { RoundGameState } from '#engine/dataTypes/game/gameState.js';
import { findPlayer } from '#engine/dataTypes/playerState/player.js';
import { dealRound } from '#engine/dataTypes/table/roundLifecycle.js';
import { startRound } from '#engine/reducers/gameSlice.js';
import type { PhaseHandlingResult } from '#engine/requestHandling/phaseHandlingResult.js';
import { resolveAbandon } from '#engine/requestHandling/resolveAbandon.js';
import type { GameRequest } from '#engine/requests/gameRequest.js';
import { RequestType } from '#engine/requests/requestType.js';
import { ErrorCode } from '#engine/result.js';

export function handleEndOfRoundPhase(
  state: RoundGameState,
  request: GameRequest,
): PhaseHandlingResult {
  if (request.type === RequestType.StartRound) {
    return {
      actions: [
        startRound({
          round: dealRound(
            state.players.ids,
            request.newShuffledDeck,
            state.gameRules.handSize,
          ),
        }),
      ],
    };
  }
  if (request.type === RequestType.AbandonGame) {
    const { playerId } = request;
    return findPlayer(state.players, playerId).use(() => ({
      actions: resolveAbandon(state, playerId),
    }));
  }
  return {
    errorCode: ErrorCode.WrongPhase,
    message: `The end of round phase rejects the ${request.type} request: it accepts only the start round and abandon game requests`,
  };
}
