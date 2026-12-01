import { checkGameStart } from '#engine/dataTypes/game/gameRules.js';
import { createPlayers } from '#engine/dataTypes/playerState/player.js';
import { dealRound } from '#engine/dataTypes/table/roundLifecycle.js';
import { startGame } from '#engine/reducers/gameSlice.js';
import type { PhaseHandlingResult } from '#engine/requestHandling/phaseHandlingResult.js';
import type { GameRequest } from '#engine/requests/gameRequest.js';
import { RequestType } from '#engine/requests/requestType.js';
import { ErrorCode } from '#engine/result.js';

export function handlePreStartPhase(request: GameRequest): PhaseHandlingResult {
  if (request.type === RequestType.StartGame) {
    const { gameRules, newShuffledDeck } = request;
    return checkGameStart(gameRules, request.players, newShuffledDeck).use(
      () => {
        const players = createPlayers(request.players);
        const round = dealRound(
          players.ids,
          newShuffledDeck,
          gameRules.handSize,
        );
        return { actions: [startGame({ gameRules, players, round })] };
      },
    );
  }
  return {
    errorCode: ErrorCode.WrongPhase,
    message: `The pre-start phase rejects the ${request.type} request: it accepts only the start game request`,
  };
}
