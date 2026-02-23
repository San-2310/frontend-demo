export default function Header({ title, onNew, onEnd }) {
  return (
    <header className="topbar">
      <div className="title">{title}</div>

      <div className="actions">
        <button onClick={onNew}>New Chat</button>
        <button className="danger" onClick={onEnd}>
          End
        </button>
      </div>
    </header>
  );
}
