import { expect, test } from 'vitest';
import { handleGameOverPhase } from '#engine/requestHandling/handleGameOverPhase.js';
import { ErrorCode } from '#engine/result.js';
import { startGameRequest } from '#testSupport/requests.js';

test('returns an error for every request', () => {
  expect(handleGameOverPhase(startGameRequest)).toMatchObject({
    errorCode: ErrorCode.WrongPhase,
  });
});
