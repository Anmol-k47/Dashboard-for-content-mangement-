import React, { useState } from "react";
import axios from "axios";
// import "../Forms/ReusableForm.css";
import "./UploadContent.css";
import Toast from "../Reusable/Toast/Toast";
import BackendApi from "../../Utils/Apis/BackendApis";

const initialStreamFrom = [
  {
    quality: "1080p",
    urls: [
      {
        url: "",
        priority: "1",
        status: "200",
        lastCheckedAt: null,
      },
    ],
  },
];

const initialFields = {
  tmdb_id: "",
  media_type: "movie",
  title: "",
  season: null,
  episode: null,
  streamfrom: initialStreamFrom,
  isHdCam: true, // default value is true
};

const UploadContent = () => {
  const [formData, setFormData] = useState(initialFields);
  const [showToast, setShowToast] = useState(false);

  // Add new url field
  const handleAddUrl = (streamIdx) => {
    setFormData((prev) => {
      const updatedStream = [...prev.streamfrom];
      updatedStream[streamIdx].urls.push({
        url: "",
        priority: String(updatedStream[streamIdx].urls.length + 1),
        status: "200",
        lastCheckedAt: null,
      });
      return { ...prev, streamfrom: updatedStream };
    });
  };

  // Update url field
  const handleUrlChange = (streamIdx, urlIdx, field, value) => {
    setFormData((prev) => {
      const updatedStream = [...prev.streamfrom];
      updatedStream[streamIdx].urls[urlIdx][field] = value;
      return { ...prev, streamfrom: updatedStream };
    });
  };

  // Update main fields
  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // ✅ Correct handleSubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");

    try {
      // change tmdb id to _id
      const payload = { ...formData, _id: formData.tmdb_id };
      delete payload.tmdb_id;

      console.log("Form data to be submitted:", payload);

      const response = await axios.post(
        BackendApi("stream_source/put_stream"),

        payload,
        {
          headers: {
            "Content-Type": "application/json",
            "x-User": userName,
            "x-Pass": password,
          },
        }
      );
      console.log("Upload response:", response.status);
      if (response.status === 200) {
        setShowToast(true);
        // Reset all fields and URLs to initial state
        setFormData({
          ...initialFields,
          streamfrom: initialFields.streamfrom.map((stream) => ({
            ...stream,
            urls: stream.urls.map((urlObj) => ({
              url: "",
              priority: "1",
              status: "200",
              lastCheckedAt: null,
            })),
          })),
        });
        setTimeout(() => setShowToast(false), 2000);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  return (
    <div className="upload-content-container">
      <h2>Upload Content</h2>
      <form className="reusable-form" onSubmit={handleSubmit}>
        <label>
          TMDB ID:
          <input
            type="text"
            value={formData.tmdb_id}
            onChange={(e) => handleFieldChange("tmdb_id", e.target.value)}
            required
          />
        </label>
        <label>
          Media Type:
          <input
            type="text"
            value={formData.media_type}
            onChange={(e) => handleFieldChange("media_type", e.target.value)}
            required
          />
        </label>
        <label>
          Title:
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleFieldChange("title", e.target.value)}
            required
          />
        </label>
        <label>
          Season:
          <input
            type="text"
            value={formData.season ?? ""}
            onChange={(e) => handleFieldChange("season", e.target.value)}
          />
        </label>
        <label>
          Episode:
          <input
            type="text"
            value={formData.episode ?? ""}
            onChange={(e) => handleFieldChange("episode", e.target.value)}
          />
        </label>
        <label>
          isHdCam:
          <input
            type="checkbox"
            checked={formData.isHdCam}
            onChange={(e) => handleFieldChange("isHdCam", e.target.checked)}
          />
        </label>

        {formData.streamfrom.map((stream, streamIdx) => (
          <div key={streamIdx} className="stream-section">
            <label>
              Quality:
              <input
                type="text"
                value={stream.quality}
                onChange={(e) => {
                  const updatedStream = [...formData.streamfrom];
                  updatedStream[streamIdx].quality = e.target.value;
                  setFormData((prev) => ({
                    ...prev,
                    streamfrom: updatedStream,
                  }));
                }}
                required
              />
            </label>
            <div className="urls-section">
              <span>URLs:</span>
              {stream.urls.map((urlObj, urlIdx) => (
                <div key={urlIdx} className="url-row">
                  <input
                    type="url"
                    placeholder="URL"
                    value={urlObj.url}
                    onChange={(e) =>
                      handleUrlChange(streamIdx, urlIdx, "url", e.target.value)
                    }
                    required
                  />
                  <input
                    type="text"
                    placeholder="Priority"
                    value={urlObj.priority}
                    onChange={(e) =>
                      handleUrlChange(
                        streamIdx,
                        urlIdx,
                        "priority",
                        e.target.value
                      )
                    }
                    required
                  />
                  {urlIdx === stream.urls.length - 1 && (
                    <button
                      type="button"
                      onClick={() => handleAddUrl(streamIdx)}
                    >
                      + Add URL
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <button type="submit">Upload</button>
      </form>

      {showToast && (
        <Toast message="Content uploaded successfully!" type="success" />
      )}
    </div>
  );
};

export default UploadContent;
