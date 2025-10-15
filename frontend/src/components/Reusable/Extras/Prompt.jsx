import React from "react";
import "./Prompt.css";

const Prompt = ({ message, onConfirm, onCancel }) => {
  return (
    <div className="prompt-overlay">
      <div className="prompt-box">
        <div className="prompt-message">{message}</div>
        <div className="prompt-actions">
          <button className="prompt-btn confirm" onClick={onConfirm}>
            Confirm
          </button>
          <button className="prompt-btn cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Prompt;
