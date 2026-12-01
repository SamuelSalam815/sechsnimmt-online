import { expect, test } from 'vitest';
import { STANDARD_GAME_RULES } from '#engine/dataTypes/game/gameRules.js';
import { INITIAL_GAME_STATE_VERSION } from '#engine/dataTypes/game/gameStateVersion.js';
import { createPlayers } from '#engine/dataTypes/playerState/player.js';
import { dealRound } from '#engine/dataTypes/table/roundLifecycle.js';
import { startGame } from '#engine/reducers/gameSlice.js';
import { handlePreStartPhase } from '#engine/requestHandling/handlePreStartPhase.js';
import { RequestType } from '#engine/requests/requestType.js';
import { ErrorCode } from '#engine/result.js';
import { orderedDeck } from '#testSupport/cards.js';
import { startGameRequest } from '#testSupport/requests.js';

test('handles the start game request with a start game action that deals the deck of the request', () => {
  const players = createPlayers(startGameRequest.players);
  expect(handlePreStartPhase(startGameRequest)).toEqual({
    actions: [
      startGame({
        gameRules: STANDARD_GAME_RULES,
        players,
        round: dealRound(
          players.ids,
          orderedDeck(),
          STANDARD_GAME_RULES.handSize,
        ),
      }),
    ],
  });
});

test('returns the error of the game rules check for the start game request', () => {
  const outcome = handlePreStartPhase({
    ...startGameRequest,
    players: [{ id: 'a', name: 'Ada' }],
  });
  expect(outcome).toMatchObject({
    errorCode: ErrorCode.InvalidGameRules,
  });
});

test('returns an error for the pick card request', () => {
  const outcome = handlePreStartPhase({
    type: RequestType.PickCard,
    lastVersionSeen: INITIAL_GAME_STATE_VERSION.sequence,
    playerId: 'a',
    cardId: 0,
  });
  expect(outcome).toMatchObject({
    errorCode: ErrorCode.WrongPhase,
  });
});
