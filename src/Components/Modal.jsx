import React, { useState } from "react";

const Modal = ({ onClose, onSend }) => {
  const [url, setUrl] = useState("");
  const [comment, setComment] = useState("");

  const handleSend = () => {
    if (!url.trim()) return;
    if (typeof onSend === "function") {
      onSend(url, comment);
      setUrl("");
      setComment("");
    }
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal_card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal_card-title">Отправить картинку</h2>

        <label className="modal_card-label">
          <span>URL</span>
          <input
            type="text"
            placeholder="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </label>

        <label className="modal_card-label">
          <span>Комментарий</span>
          <input
            type="text"
            placeholder="Комментарий"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </label>

        <div className="modal_card-btns">
          <button className="btn danger" onClick={onClose}>
            Отмена
          </button>
          <button className="btn primary" onClick={handleSend}>
            ОТПРАВИТЬ
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;


