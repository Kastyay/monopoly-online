import { useState } from 'react';
import type { ChatMessage, GameState } from '../shared/types';

interface Props {
  roomCode: string | null;
  state: GameState | null;
  chat: ChatMessage[];
  onSendChat: (text: string) => void;
  onStart: () => void;
  onCancel: () => void;
}

export function HostLobby({ roomCode, state, chat, onSendChat, onStart, onCancel }: Props) {
  const [text, setText] = useState('');
  const players = state?.players ?? [];
  const canStart = players.length >= 1 && players.every((p) => p.isReady || p.isHost);

  const shareUrl = roomCode
    ? `${window.location.origin}${window.location.pathname}?room=${roomCode}`
    : '';

  return (
    <div className="lobby">
      <div className="lobby-header">
        <h1>Лобби</h1>
        {roomCode && (
          <div className="room-code">
            <span className="muted">Код комнаты:</span>
            <span className="code">{roomCode}</span>
            <button className="ghost" onClick={() => navigator.clipboard.writeText(shareUrl)}>
              Скопировать ссылку
            </button>
          </div>
        )}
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
                {!p.connected && <span className="badge warn">отключён</span>}
              </li>
            ))}
          </ul>
          <button className="primary" disabled={!canStart} onClick={onStart}>
            Начать игру
          </button>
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

      <button className="ghost danger" onClick={onCancel}>
        Закрыть комнату
      </button>
    </div>
  );
}
