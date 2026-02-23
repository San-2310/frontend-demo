import { motion as Motion } from "framer-motion";
import botIcon from "../assets/bot.svg";
import userIcon from "../assets/user.svg";

export default function Message({ m }) {
  const isUser = m.role === "user";

  return (
    <Motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`msg ${isUser ? "user" : "bot"}`}
    >
      {!isUser && <img src={botIcon} className="avatar" />}

      <div className="bubble">
        {m.content}
        {m.streaming && <span className="cursor" />}
      </div>

      {isUser && <img src={userIcon} className="avatar" />}
    </Motion.div>
  );
}
