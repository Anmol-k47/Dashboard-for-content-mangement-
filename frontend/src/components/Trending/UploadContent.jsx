import React, { useState,useEffect } from "react";
import "./UploadContent.css";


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
  _id: "",
  media_type: "movie",
  title: "",
  season: "",
  episode: "",
  streamfrom: initialStreamFrom,
};





const UploadContent = () => {

  useEffect(() => {
    console.log("UploadContent mounted (useEffect)");
  }, []);

  console.log("Render UploadContent");
  const [formData, setFormData] = useState(initialFields);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Replace with actual API call
    alert("Content uploaded!");
  };

  return (
    <div className="upload-content-container">
      <h2>Upload Content</h2>
      <form className="upload-form" onSubmit={handleSubmit}>
        <label>
          ID:
          <input
            type="text"
            value={formData._id}
            onChange={(e) => handleFieldChange("_id", e.target.value)}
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
            value={formData.season}
            onChange={(e) => handleFieldChange("season", e.target.value)}
          />
        </label>
        <label>
          Episode:
          <input
            type="text"
            value={formData.episode}
            onChange={(e) => handleFieldChange("episode", e.target.value)}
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
                  <button type="button" onClick={() => handleAddUrl(streamIdx)}>
                    + Add URL
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
        <button type="submit" className="submit-btn">
          Upload
        </button>
      </form>
    </div>
  );
};

export default UploadContent;
