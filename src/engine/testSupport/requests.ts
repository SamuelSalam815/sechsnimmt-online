// Test support. It builds the requests that the tests of several phases send.
import { STANDARD_GAME_RULES } from '#engine/dataTypes/game/gameRules.js';
import { INITIAL_GAME_STATE_VERSION } from '#engine/dataTypes/game/gameStateVersion.js';
import type { PlayerId } from '#engine/dataTypes/playerState/player.js';
import type { AbandonGameRequest } from '#engine/requests/abandonGameRequest.js';
import { RequestType } from '#engine/requests/requestType.js';
import type { StartGameRequest } from '#engine/requests/startGameRequest.js';
import { orderedDeck } from '#testSupport/cards.js';

export const startGameRequest: StartGameRequest = {
  type: RequestType.StartGame,
  lastVersionSeen: INITIAL_GAME_STATE_VERSION.sequence,
  gameRules: STANDARD_GAME_RULES,
  players: [
    { id: 'a', name: 'Ada' },
    { id: 'b', name: 'Ben' },
  ],
  newShuffledDeck: orderedDeck(),
};

export function abandonRequest(playerId: PlayerId): AbandonGameRequest {
  return {
    type: RequestType.AbandonGame,
    lastVersionSeen: INITIAL_GAME_STATE_VERSION.sequence,
    playerId,
  };
}
