import Header from "./Header";
import Sidebar from "./Sidebar";

export default function Layout({ children, active, setActive, onNew, onEnd }) {
  return (
    <div className="layout">
      <Sidebar active={active} setActive={setActive} />

      <div className="main">
        <Header
          title="Conversational Account & Transactional Insights"
          onNew={onNew}
          onEnd={onEnd}
        />

        <div className="content">{children}</div>
      </div>
    </div>
  );
}
