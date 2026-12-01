import { useEventStream } from '#client/connection/useEventStream.js';
import { GameDisplay } from '#client/game/GameDisplay.js';
import { NamePrompt } from '#client/namePrompt/NamePrompt.js';
import { RoomDisplay } from '#client/room/RoomDisplay.js';
import { COUNTDOWN_MILLISECONDS, chooseScreen } from '#client/screenChoice.js';
import { useAppSelector } from '#client/store/hooks.js';
import { useCountdownClock } from '#client/useCountdownClock.js';

export default function App() {
  const session = useAppSelector((state) => state.session);
  const room = useAppSelector((state) => state.room);
  useEventStream(session?.clientToken);
  const now = useCountdownClock(
    room.countdownStartedAt,
    COUNTDOWN_MILLISECONDS,
  );

  const screen = chooseScreen({ session, room }, now);
  return (
    <div className="app-column">
      {screen === 'namePrompt' && <NamePrompt />}
      {screen === 'roomDisplay' && <RoomDisplay />}
      {screen === 'gameDisplay' && <GameDisplay />}
    </div>
  );
}
