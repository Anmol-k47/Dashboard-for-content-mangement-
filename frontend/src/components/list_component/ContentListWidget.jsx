import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import BackendApi from "../../Utils/Apis/BackendApis";
import "./ContentListWidget.css";

// Backend returns _id, title, media_type, priority_status, etc.
const dummyContent = [];

const TAGS = ["All", "404", "requested", "reported", "new", "hd_cam_update"];

const ContentListWidget = () => {
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [content, setContent] = useState(dummyContent);
  const [showRefreshPrompt, setShowRefreshPrompt] = useState(false);
  const refreshTimeoutRef = useRef();
  const autoTimeoutRef = useRef();

  // Smooth transitions
  const [panelClass, setPanelClass] = useState("");

  useEffect(() => {
    if (open) {
      setPanelClass("clw-panel-open");
    } else {
      setPanelClass("clw-panel-close");
    }
  }, [open]);

  // Auto-refresh logic
  useEffect(() => {
    if (!open) return;
    // Show prompt after 4 minutes
    refreshTimeoutRef.current = setTimeout(() => {
      setShowRefreshPrompt(true);
      // If no action, auto-refresh after 15 minutes
      autoTimeoutRef.current = setTimeout(() => {
        handleRefresh();
        setShowRefreshPrompt(false);
      }, 11 * 60 * 1000); // 11 min after prompt (total 15 min)
    }, 4 * 60 * 1000);
    return () => {
      clearTimeout(refreshTimeoutRef.current);
      clearTimeout(autoTimeoutRef.current);
    };
  }, [open, content]);

  const handleRefresh = async () => {
    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");
    try {
      const response = await axios.get(BackendApi("list/get_list"), {
        headers: {
          "Content-Type": "application/json",
          "x-User": userName,
          "x-Pass": password,
        },
      });
      console.log(response.data);

      if (response.status === 200) {
        // Adjust to match backend response
        setContent(response.data.results || []);
      }
    } catch (err) {
      console.error("Error fetching list items:", err);
    }
    setShowRefreshPrompt(false);
  };

  // Fetch immediately when panel opens
  useEffect(() => {
    if (open) {
      handleRefresh();
    }
  }, [open]);

  const handleAction = async (_id, action) => {
    let status = "";
    if (action === "Ongoing") status = "ongoing";
    if (action === "Didn’t Find") status = "notfound";
    if (action === "Completed") status = "completed";
    if (status === "completed") {
      const userName = localStorage.getItem("userName");
      const password = localStorage.getItem("password");
      try {
        await axios.post(
          BackendApi("list/update_list"),
          { _id, status },
          {
            headers: {
              "Content-Type": "application/json",
              "x-User": userName,
              "x-Pass": password,
            },
          }
        );
        handleRefresh();
      } catch (err) {
        console.error("Error updating list item:", err);
      }
    }
  };

  const filteredContent =
    filter === "All"
      ? content
      : content.filter((item) => item.priority_status === filter);

  return (
    <>
      {!open && (
        <button className="clw-fab" onClick={() => setOpen(true)}>
          &#9776;
        </button>
      )}
      {open && (
        <div className={`clw-panel ${panelClass}`}>
          <div className="clw-panel-header">
            <div className="clw-filters">
              {TAGS.map((tag) => (
                <button
                  key={tag}
                  className={filter === tag ? "active" : ""}
                  onClick={() => setFilter(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <button className="clw-minimize" onClick={() => setOpen(false)}>
              &minus;
            </button>
          </div>
          {showRefreshPrompt && (
            <div className="clw-refresh-prompt">
              <span>Refresh list?</span>
              <button onClick={handleRefresh}>Refresh Now</button>
              <button onClick={() => setShowRefreshPrompt(false)}>Skip</button>
            </div>
          )}
          <div className="clw-list">
            {filteredContent.map((item) => (
              <div
                key={item._id}
                className={`clw-item clw-tag-${(
                  item.priority_status || "requested"
                ).toLowerCase()}`}
                style={{
                  transition: "background 0.3s",
                  background:
                    item.status === "ongoing"
                      ? "#fffbe6"
                      : item.status === "completed"
                      ? "#e8f8ee"
                      : undefined,
                }}
              >
                <div className="clw-item-title">{item.title}</div>
                <span
                  className={`clw-tag clw-tag-${(
                    item.priority_status || "requested"
                  ).toLowerCase()}`}
                >
                  {item.priority_status}
                </span>
                <div className="clw-actions">
                  <button
                    style={{
                      background:
                        item.status === "ongoing" ? "#ffe066" : undefined,
                      color: item.status === "ongoing" ? "#222" : undefined,
                    }}
                    disabled={item.status === "completed"}
                    onClick={() => handleAction(item._id, "Ongoing")}
                  >
                    Ongoing
                  </button>
                  <button
                    disabled={item.status === "completed"}
                    onClick={() => handleAction(item._id, "Didn’t Find")}
                  >
                    Didn’t Find
                  </button>
                  <button
                    style={{
                      background:
                        item.status === "completed" ? "#27ae60" : undefined,
                      color: item.status === "completed" ? "#fff" : undefined,
                    }}
                    onClick={() => handleAction(item._id, "Completed")}
                  >
                    Completed
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ContentListWidget;
