import { handleRequest } from '#engine/requestHandling/handleRequest.js';
import type { GameRequest } from '#engine/requests/gameRequest.js';
import type { ErrorMessage } from '#engine/result.js';
import { type RootState, rootReducer } from '#engine/store.js';

export function advanceGame(
  state: RootState,
  request: GameRequest,
): RootState | ErrorMessage {
  const result = handleRequest(state.game, state.history, request);
  if ('message' in result) {
    return result;
  }
  return result.actions.reduce(rootReducer, state);
}
