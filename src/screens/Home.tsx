import { useEffect, useState } from 'react';
import { AVATARS } from '../shared/types';

interface Props {
  initialRoomCode?: string;
  onHost: (name: string, avatar: string) => void;
  onJoin: (roomCode: string, name: string, avatar: string) => void;
}

export function Home({ initialRoomCode, onHost, onJoin }: Props) {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState<string>(AVATARS[0]);
  const [roomCode, setRoomCode] = useState(initialRoomCode ?? '');
  const [tab, setTab] = useState<'create' | 'join'>(initialRoomCode ? 'join' : 'create');

  useEffect(() => {
    if (initialRoomCode) {
      setRoomCode(initialRoomCode.toUpperCase());
      setTab('join');
    }
  }, [initialRoomCode]);

  const canSubmit = name.trim().length > 0 && (tab === 'create' || roomCode.trim().length >= 4);

  return (
    <div className="screen-center">
      <div className="card">
        <h1>🎩 Монополия Онлайн</h1>
        <p className="muted">P2P-игра без сервера. Один хост — остальные подключаются.</p>

        <div className="field">
          <label>Ваше имя</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value.slice(0, 20))}
            placeholder="Например, Аня"
            autoFocus
          />
        </div>

        <div className="field">
          <label>Фишка</label>
          <div className="avatars">
            {AVATARS.map((a) => (
              <button
                key={a}
                className={`avatar ${avatar === a ? 'selected' : ''}`}
                onClick={() => setAvatar(a)}
                type="button"
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <div className="tabs">
          <button className={tab === 'create' ? 'active' : ''} onClick={() => setTab('create')}>
            Создать комнату
          </button>
          <button className={tab === 'join' ? 'active' : ''} onClick={() => setTab('join')}>
            Присоединиться
          </button>
        </div>

        {tab === 'join' && (
          <div className="field">
            <label>Код комнаты</label>
            <input
              value={roomCode}
              onChange={(e) => setRoomCode(e.target.value.toUpperCase().slice(0, 6))}
              placeholder="ABC123"
              style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: 18 }}
            />
          </div>
        )}

        <button
          className="primary"
          disabled={!canSubmit}
          onClick={() => {
            if (tab === 'create') onHost(name.trim(), avatar);
            else onJoin(roomCode.trim().toUpperCase(), name.trim(), avatar);
          }}
        >
          {tab === 'create' ? 'Создать комнату' : 'Войти'}
        </button>
      </div>
    </div>
  );
}
