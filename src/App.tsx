import { useEffect, useRef, useState } from 'react';
import { Home } from './screens/Home';
import { HostLobby } from './screens/HostLobby';
import { GuestLobby } from './screens/GuestLobby';
import { HostController } from './net/host';
import { GuestController } from './net/guest';
import type { ChatMessage, GameState } from './shared/types';

type Screen = 'home' | 'host' | 'guest' | 'game';

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [state, setState] = useState<GameState | null>(null);
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [myId, setMyId] = useState<string | null>(null);
  const [roomCode, setRoomCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hostRef = useRef<HostController | null>(null);
  const guestRef = useRef<GuestController | null>(null);

  const initialRoomCode = new URLSearchParams(window.location.search).get('room') ?? undefined;

  useEffect(() => {
    return () => {
      hostRef.current?.destroy();
      guestRef.current?.destroy();
    };
  }, []);

  const handleHost = (name: string, avatar: string) => {
    setError(null);
    setChat([]);
    const host = new HostController({
      onState: (s) => setState(s),
      onChat: (m) => setChat((prev) => [...prev, m]),
      onError: (msg) => setError(msg),
      onReady: (code) => {
        setRoomCode(code);
        setMyId('host');
        setScreen('host');
      },
    });
    hostRef.current = host;
    host.start(name, avatar);
  };

  const handleJoin = async (code: string, name: string, avatar: string) => {
    setError(null);
    setChat([]);
    const guest = new GuestController({
      onState: (s) => setState(s),
      onChat: (m) => setChat((prev) => [...prev, m]),
      onError: (msg) => setError(msg),
      onConnected: () => setScreen('guest'),
      onClosed: () => {
        setError('Хост закрыл комнату');
        setScreen('home');
      },
    });
    guestRef.current = guest;
    try {
      await guest.connect(code, name, avatar);
    } catch (e) {
      setError((e as Error).message);
      guest.destroy();
      guestRef.current = null;
    }
  };

  const handleLeave = () => {
    hostRef.current?.destroy();
    guestRef.current?.destroy();
    hostRef.current = null;
    guestRef.current = null;
    setState(null);
    setChat([]);
    setMyId(null);
    setRoomCode(null);
    setScreen('home');
    window.history.replaceState({}, '', window.location.pathname);
  };

  if (screen === 'home') {
    return (
      <>
        <Home initialRoomCode={initialRoomCode} onHost={handleHost} onJoin={handleJoin} />
        {error && <div className="error-toast">{error}</div>}
      </>
    );
  }

  if (screen === 'host') {
    return (
      <>
        <HostLobby
          roomCode={roomCode}
          state={state}
          chat={chat}
          onSendChat={(t) => hostRef.current?.sendChat(t)}
          onStart={() => hostRef.current?.startGame('classic')}
          onCancel={handleLeave}
        />
        {error && <div className="error-toast">{error}</div>}
      </>
    );
  }

  if (screen === 'guest') {
    return (
      <>
        <GuestLobby
          state={state}
          chat={chat}
          myId={myId}
          onSendChat={(t) => guestRef.current?.sendChat(t)}
          onToggleReady={(r) => {
            guestRef.current?.setReady(r);
          }}
          onLeave={handleLeave}
        />
        {error && <div className="error-toast">{error}</div>}
      </>
    );
  }

  return (
    <div className="screen-center">
      <div className="card">
        <h1>Игра началась</h1>
        <p className="muted">Игровое поле будет добавлено на Этапе 2.</p>
      </div>
    </div>
  );
}
