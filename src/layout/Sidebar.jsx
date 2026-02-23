import logo from "../assets/HSBC.svg";
export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <div className="logoBlock">
        <img src={logo} />
      </div>

      <nav>
        <button
          className={active === "home" ? "nav active" : "nav"}
          onClick={() => setActive("home")}
        >
          Home
        </button>

        <button
          className={active === "chat" ? "nav active" : "nav"}
          onClick={() => setActive("chat")}
        >
          Chat Assistant
        </button>
      </nav>
    </aside>
  );
}
