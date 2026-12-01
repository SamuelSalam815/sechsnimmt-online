import type { PlayerId } from '#engine/dataTypes/playerState/player.js';
import type { GameRequestBase } from '#engine/requests/gameRequestBase.js';
import type { RequestType } from '#engine/requests/requestType.js';

export interface AbandonGameRequest extends GameRequestBase {
  type: RequestType.AbandonGame;
  playerId: PlayerId;
}
