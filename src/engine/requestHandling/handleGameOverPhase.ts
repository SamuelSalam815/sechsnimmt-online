import type { PhaseHandlingResult } from '#engine/requestHandling/phaseHandlingResult.js';
import type { GameRequest } from '#engine/requests/gameRequest.js';
import { ErrorCode } from '#engine/result.js';

export function handleGameOverPhase(request: GameRequest): PhaseHandlingResult {
  return {
    errorCode: ErrorCode.WrongPhase,
    message: `The game over phase rejects the ${request.type} request: it accepts no request`,
  };
}
