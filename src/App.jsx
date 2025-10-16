import React, { useState, useContext } from "react";
import evgeny from "./assets/images/evgeny.png";
import { Context } from "./Components/Context/ContextProvider.jsx";
import aleksandr from "./assets/images/aleksandr.png";
import frame from "./assets/images/Frame.png";
import send from "./assets/images/send.svg";
import Modal from "./Components/Modal.jsx";



const ChatApp = () => {
  const [messages, setMessages] = useState([]);
  const [leftInput, setLeftInput] = useState("");
  const [rightInput, setRightInput] = useState("");
  const [activeSide, setActiveSide] = useState("left");
  const { modal, setModal } = useContext(Context);

  // matnli xabar yuborish
  const sendMessage = (side, text) => {
    if (!text.trim()) return;
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    setMessages((prev) => [...prev, { side, text, time }]);
    if (side === "left") setLeftInput("");
    else setRightInput("");
  };

  // modalni ochish
  const openImageModal = (side) => {
    setActiveSide(side);
    setModal(true);
  };

  // rasm yuborish
  const sendImage = (side, url, comment) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    setMessages((prev) => [
      ...prev,
      { side, image: url, text: comment, time },
    ]);
  };

  return (
    <div className="chat_container">
      {/* LEFT CHAT */}
      <div className="chat_box">
        <div className="chat_header">
          <div className="user">
            <img src={aleksandr} alt="user" className="avatar" />
            <div>
              <h3>Александр</h3>
              <p>Онлайн</p>
            </div>
          </div>
        </div>

        <div className="chat_messages">
          {messages
            .filter((msg) => msg.side === "left" || msg.side === "right")
            .map((msg, i) => (
              <div
                key={i}
                className={`chat_message ${
                  msg.side === "left" ? "sent" : "received"
                }`}
                style={{
                  backgroundColor:
                    msg.side === "left" ? "#D0DCFF" : "#C4BFFF",
                }}
              >
                {msg.image && (
                  <img src={msg.image} alt="" className="sent_image" />
                )}
                <span className="msg_text">{msg.text}</span>
                <span className="msg_time">{msg.time}</span>
              </div>
            ))}
        </div>

        <div className="chat_input">
          <input
            type="text"
            value={leftInput}
            onChange={(e) => setLeftInput(e.target.value)}
            placeholder="Написать сообщение..."
          />
          {leftInput.trim() === "" ? (
            <button onClick={() => openImageModal("left")}>
              <img src={frame} alt="add" />
            </button>
          ) : (
            <button onClick={() => sendMessage("left", leftInput)}>
              <img src={send} alt="send" />
            </button>
          )}
        </div>
      </div>

      {/* RIGHT CHAT */}
      <div className="chat_box">
        <div className="chat_header">
          <div className="user">
            <img src={evgeny} alt="user" className="avatar" />
            <div>
              <h3>Евгений</h3>
              <p>Онлайн</p>
            </div>
          </div>
        </div>

        <div className="chat_messages">
          {messages
            .filter((msg) => msg.side === "right" || msg.side === "left")
            .map((msg, i) => (
              <div
                key={i}
                className={`chat_message ${
                  msg.side === "right" ? "sent" : "received"
                }`}
                style={{
                  backgroundColor:
                    msg.side === "right" ? "#D0DCFF" : "#C4BFFF",
                }}
              >
                {msg.image && (
                  <img src={msg.image} alt="" className="sent_image" />
                )}
                <span className="msg_text">{msg.text}</span>
                <span className="msg_time">{msg.time}</span>
              </div>
            ))}
        </div>

        <div className="chat_input">
          <input
            type="text"
            value={rightInput}
            onChange={(e) => setRightInput(e.target.value)}
            placeholder="Написать сообщение..."
          />
          {rightInput.trim() === "" ? (
            <button onClick={() => openImageModal("right")}>
              <img src={frame} alt="add" />
            </button>
          ) : (
            <button onClick={() => sendMessage("right", rightInput)}>
              <img src={send} alt="send" />
            </button>
          )}
        </div>
      </div>

      {/* MODAL */}
      {modal && (
        <Modal
          onClose={() => setModal(false)}
          onSend={(url, comment) => {
            sendImage(activeSide, url, comment);
            setModal(false);
          }}
        />
      )}
    </div>
  );
};

export default ChatApp;



