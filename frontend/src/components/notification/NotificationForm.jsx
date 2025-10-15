import React from "react";
import ReusableForm from "../Forms/ReusableForm";
import axios from "axios";
import BackendApi from "../../Utils/Apis/BackendApis";
import "../Forms/ReusableForm.css";
import "./NotificationForm.css";

// All fields for Firebase notification
const notificationFields = [
  { name: "title", label: "Title", type: "text", required: true },
  { name: "body", label: "Body", type: "text", required: true },
  { name: "icon", label: "Icon URL", type: "url", required: false },
  { name: "image", label: "Image URL", type: "url", required: false },
  {
    name: "click_action",
    label: "Click Action URL",
    type: "url",
    required: false,
  },
  {
    name: "priority",
    label: "Priority (normal / high)",
    type: "text",
    required: false,
  },
  {
    name: "topic",
    label: "Topic (or leave blank for 'all')",
    type: "text",
    required: false,
  },
  {
    name: "token",
    label: "Device Token (optional, overrides topic)",
    type: "text",
    required: false,
  },
  {
    name: "data",
    label: "Custom Data (JSON)",
    type: "text",
    required: false,
  },
];

const sendNotificationAPI = async (data) => {
  const response = await axios.post(BackendApi('sendNotification'), data);
  return response.data;
};

const NotificationForm = () => {
  const handleSubmit = async (formData) => {
    try {
      // Parse custom data field safely
      if (formData.data) {
        try {
          formData.data = JSON.parse(formData.data);
        } catch (err) {
          alert("Invalid JSON in Data field.");
          return;
        }
      }

      await sendNotificationAPI(formData);
      alert("✅ Notification sent successfully!");
    } catch (err) {
      alert("❌ Error sending notification.");
      console.error(err);
    }
  };

  return (
    <div className="notification-form-container">
      <h2>Send Firebase Notification</h2>
      <ReusableForm
        fields={notificationFields}
        onSubmit={handleSubmit}
        submitLabel="Send Notification"
      />
    </div>
  );
};

export default NotificationForm;
