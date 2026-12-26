import { useState } from 'react';
import type { ChatMessage, GameState } from '../shared/types';

interface Props {
  state: GameState | null;
  chat: ChatMessage[];
  myId: string | null;
  onSendChat: (text: string) => void;
  onToggleReady: (ready: boolean) => void;
  onLeave: () => void;
}

export function GuestLobby({ state, chat, myId, onSendChat, onToggleReady, onLeave }: Props) {
  const [text, setText] = useState('');
  const players = state?.players ?? [];
  const me = players.find((p) => p.id === myId);

  return (
    <div className="lobby">
      <div className="lobby-header">
        <h1>Лобби</h1>
        <span className="muted">Ожидание хоста…</span>
      </div>

      <div className="lobby-columns">
        <section className="panel">
          <h2>Игроки ({players.length})</h2>
          <ul className="player-list">
            {players.map((p) => (
              <li key={p.id} className={p.connected ? '' : 'offline'}>
                <span className="avatar-mini">{p.avatar}</span>
                <span className="name">{p.name}</span>
                {p.isHost && <span className="badge">хост</span>}
                {!p.isHost && (
                  <span className={`badge ${p.isReady ? 'ok' : ''}`}>
                    {p.isReady ? 'готов' : 'ждёт'}
                  </span>
                )}
              </li>
            ))}
          </ul>
          {me && (
            <button className={me.isReady ? 'ghost' : 'primary'} onClick={() => onToggleReady(!me.isReady)}>
              {me.isReady ? 'Отменить готовность' : 'Я готов'}
            </button>
          )}
        </section>

        <section className="panel chat-panel">
          <h2>Чат</h2>
          <div className="chat">
            {chat.map((m) => (
              <div key={m.id} className="chat-msg">
                <span className="avatar-mini">{m.avatar}</span>
                <b>{m.fromName}:</b> {m.text}
              </div>
            ))}
          </div>
          <form
            className="chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim()) {
                onSendChat(text.trim());
                setText('');
              }
            }}
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Сообщение..."
            />
            <button type="submit">→</button>
          </form>
        </section>
      </div>

      <button className="ghost danger" onClick={onLeave}>
        Выйти
      </button>
    </div>
  );
}
