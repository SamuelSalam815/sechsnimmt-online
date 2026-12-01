import { expect, test } from 'vitest';
import { STANDARD_GAME_RULES } from '#engine/dataTypes/game/gameRules.js';
import {
  GamePhase,
  type RoundGameState,
} from '#engine/dataTypes/game/gameState.js';
import { INITIAL_GAME_STATE_VERSION } from '#engine/dataTypes/game/gameStateVersion.js';
import {
  createRound,
  dealRound,
} from '#engine/dataTypes/table/roundLifecycle.js';
import {
  abandonGame,
  endGame,
  startRound,
} from '#engine/reducers/gameSlice.js';
import { handleEndOfRoundPhase } from '#engine/requestHandling/handleEndOfRoundPhase.js';
import { RequestType } from '#engine/requests/requestType.js';
import { ErrorCode } from '#engine/result.js';
import { orderedDeck } from '#testSupport/cards.js';
import { playersOf, roundGameStateOf } from '#testSupport/gameStates.js';
import { abandonRequest, startGameRequest } from '#testSupport/requests.js';

function endOfRound(): RoundGameState {
  return roundGameStateOf(
    GamePhase.EndOfRound,
    playersOf([
      { id: 'a', name: 'Ada' },
      { id: 'b', name: 'Ben' },
    ]),
    createRound([], []),
  );
}

test('handles the start round request with a start round action that deals the deck of the request', () => {
  expect(
    handleEndOfRoundPhase(endOfRound(), {
      type: RequestType.StartRound,
      lastVersionSeen: INITIAL_GAME_STATE_VERSION.sequence,
      newShuffledDeck: orderedDeck(),
    }),
  ).toEqual({
    actions: [
      startRound({
        round: dealRound(
          ['a', 'b'],
          orderedDeck(),
          STANDARD_GAME_RULES.handSize,
        ),
      }),
    ],
  });
});

test('ends the game when the abandon game request leaves too few players', () => {
  expect(handleEndOfRoundPhase(endOfRound(), abandonRequest('a'))).toEqual({
    actions: [abandonGame({ playerId: 'a' }), endGame()],
  });
});

test('returns an error for any other request', () => {
  expect(handleEndOfRoundPhase(endOfRound(), startGameRequest)).toMatchObject({
    errorCode: ErrorCode.WrongPhase,
  });
});
