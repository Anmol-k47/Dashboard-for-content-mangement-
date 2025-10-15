import React, { useState, useEffect } from "react";
import axios from "axios";

import BackendApi from "../../Utils/Apis/BackendApis";
import "./ManageTrending.css";
import Toast from "../Reusable/Toast/Toast";
import Prompt from "../Reusable/Extras/Prompt";



const ManageTrending = () => {
  const [expandedId, setExpandedId] = useState(null);
  const [items, setItems] = useState([]);
  // const [items, setItems] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const refreshData = async () => {
       const userName = localStorage.getItem("userName");
         const password = localStorage.getItem("password");
    try {
      const response = await axios.get(BackendApi("trending/get_trending"),{
            headers: {
              "Content-Type": "application/json",
               "x-User" : userName,
                "x-Pass": password
            },
          });
      if (response.status === 200) {
        // backend returns { results: [...] }
        setItems(response.data.trending || []);
      }
    } catch (err) {
      console.log("Error fetching trending items:", err);
    }
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowPrompt(true);
  };

  const handleConfirmDelete = async () => {
        const userName = localStorage.getItem("userName");
        const password = localStorage.getItem("password");
    try {
      await axios.post(BackendApi("trending/delete_trending"), {
        _id: deleteId,
      },{
            headers: {
              "Content-Type": "application/json",
               "x-User" : userName,
                "x-Pass": password
            },
          });
      setShowPrompt(false);
      setDeleteId(null);
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        refreshData();
      }, 1000);
    } catch (err) {
      setShowPrompt(false);
      setDeleteId(null);
      setShowToast(false);
      alert("Error deleting item");
    }
  };

  const handleCancelDelete = () => {
    setShowPrompt(false);
    setDeleteId(null);
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item._id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = async (id) => {
    try {
      const item = items.find((itm) => itm._id === id);
      console.log("Submitting item:", item);

      const userName = localStorage.getItem("userName");
       const password = localStorage.getItem("password");
      // Update trending item
      await axios.patch(BackendApi(`trending/put_trending/${id}`), item ,{
            headers: {
              "Content-Type": "application/json",
               "x-User" : userName,
                "x-Pass": password
            },
          }
    );

      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        refreshData(); // ✅ refresh after submit
      }, 1000);
    } catch (err) {
      console.error("Error submitting item:", err);
      alert("Error submitting item");
    }
  };

  return (
    <div className="manage-trending-container">
      <h2>Manage Trending</h2>
      {items.map((item) => (
        <div key={item._id} className="trending-items">
          <div
            className="trending-titles"
            onClick={() => handleExpand(item._id)}
          >
            {item.title}
          </div>
          {expandedId === item._id && (
            <div className="trending-details">
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{ cursor: "pointer", fontSize: 22, color: "#e74c3c" }}
                  title="Delete"
                  onClick={() => handleDeleteClick(item._id)}
                >
                  &#128465;
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{ cursor: "pointer", fontSize: 22, color: "#e74c3c" }}
                  title="Delete"
                  onClick={() => handleDeleteClick(item._id)}
                >
                  &#128465;
                </span>
              </div>
              <img
                src={item.poster_path}
                alt={item.title}
                className="trending-poster"
              />
              <label>
                Title:
                <input
                  value={item.title}
                  onChange={(e) =>
                    handleChange(item._id, "title", e.target.value)
                  }
                />
              </label>
              <label>
                Overview:
                <input
                  value={item.overview}
                  onChange={(e) =>
                    handleChange(item._id, "overview", e.target.value)
                  }
                />
              </label>
              <label>
                Release Date:
                <input
                  value={item.release_date}
                  onChange={(e) =>
                    handleChange(item._id, "release_date", e.target.value)
                  }
                />
              </label>
              <label>
                Media Type:
                <input
                  value={item.media_type}
                  onChange={(e) =>
                    handleChange(item._id, "media_type", e.target.value)
                  }
                />
              </label>
              <label>
                Stream From:
                <input
                  value={item.streamfrom || ""}
                  onChange={(e) =>
                    handleChange(item._id, "streamfrom", e.target.value)
                  }
                />
              </label>
              <label>
                Poster Path:
                <input
                  value={item.poster_path || ""}
                  onChange={(e) =>
                    handleChange(item._id, "poster_path", e.target.value)
                  }
                />
              </label>
              <button
                className="submit-btn"
                style={{ marginTop: 10 }}
                onClick={() => handleSubmit(item._id)}
              >
                Submit
              </button>
              
            </div>
          )}
        </div>
      ))}
      {showToast && <Toast message="Success!" type="success" />}
      {showPrompt && (
        <Prompt
          message="Are you sure you want to delete this item?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
      {showPrompt && (
        <Prompt
          message="Are you sure you want to delete this item?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}
    </div>
  );
};

export default ManageTrending;
