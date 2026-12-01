import type { AbandonGameRequest } from '#engine/requests/abandonGameRequest.js';
import type { PickCardRequest } from '#engine/requests/pickCardRequest.js';
import type { PickRowRequest } from '#engine/requests/pickRowRequest.js';
import type { StartGameRequest } from '#engine/requests/startGameRequest.js';
import type { StartRoundRequest } from '#engine/requests/startRoundRequest.js';
import type { UnpickCardRequest } from '#engine/requests/unpickCardRequest.js';

export type GameRequest =
  | StartGameRequest
  | StartRoundRequest
  | PickCardRequest
  | UnpickCardRequest
  | PickRowRequest
  | AbandonGameRequest;
