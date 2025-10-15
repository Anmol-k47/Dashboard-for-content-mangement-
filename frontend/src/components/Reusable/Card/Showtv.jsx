import axios from "axios";
import React, { useEffect, useState } from "react";
import BackendApi from "../../../Utils/Apis/BackendApis";
import "./Showtv.css";
import { FaAngleDown } from "react-icons/fa";

function ShowTV({ onAdd, show }) {
  const [tvShows, setTvShows] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    async function fetchTV() {
      const userName = localStorage.getItem("userName");
      const password = localStorage.getItem("password");
      try {
        const response = await axios.get(BackendApi("tv/"), {
          headers: {
            "Content-Type": "application/json",
            "x-User": userName,
            "x-Pass": password,
          },
        });
        setTvShows(response.data.Tv);
      } catch (error) {
        console.error("Error fetching TV data:", error);
      }
    }
    fetchTV();
  }, []);

  const handleDelete = async (id) => {
    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");
    if (window.confirm("Are you sure you want to delete this TV show?")) {
      try {
        await axios.delete(BackendApi(`tv/${id}`), {
          headers: {
            "Content-Type": "application/json",
            "x-User": userName,
            "x-Pass": password,
          },
        });
        setTvShows((prev) => prev.filter((show) => show._id !== id));
      } catch (error) {
        console.error("Error deleting TV show:", error);
      }
    }
  };

  const handleShowDetails = (item) => {
    setSelectedShow(item);
    setFormData({
      ...item,
      imageUrl: item.poster_path || "", // <-- map poster_path
    }); // preload for editing
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    console.log("Updating with data:", formData, formData._id);
    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");
    try {
      // update backend
      await axios.patch(BackendApi(`tv/${formData._id}`), formData, {
        headers: {
          "Content-Type": "application/json",
          "x-User": userName,
          "x-Pass": password,
        },
      });

      // update frontend state
      setTvShows((prev) =>
        prev.map((show) => (show._id === formData._id ? formData : show))
      );
      setSelectedShow(formData);
      setEditMode(false);
    } catch (error) {
      console.error("Error updating TV show:", error);
    }
  };

  return (
    <div className="show-trending">
      <div className="trending-header">
        <h1>TV Shows</h1>
        <button className="add-button" onClick={onAdd}>
          + Add
        </button>
      </div>

      <div className="trending-list" onClick={show}>
        {tvShows.map((item, index) => (
          <div
            key={index}
            className="trending-item"
            onClick={() => handleShowDetails(item)}
          >
            <img
              src={item.poster_path}
              alt={item.title}
              className="trending-image"
            />
            <h2 className="trending-title">{item.title}</h2>
            <h4 className="trending-type">{item.media_type || "TV"}</h4>
            <button
              className="delete-button"
              onClick={(e) => {
                e.stopPropagation(); // prevent overlay opening
                handleDelete(item._id);
              }}
            >
              Delete
            </button>
            <FaAngleDown className="angle-down-icon" />
          </div>
        ))}
      </div>

      {selectedShow && (
        <div className="overlay">
          <div className="overlay-content">
            <button className="close-btn" onClick={() => setSelectedShow(null)}>
              ✖
            </button>

            {!editMode ? (
              <>
                <h2>{selectedShow.title}</h2>
                <img
                  src={selectedShow.poster_path}
                  alt={selectedShow.title}
                  className="trending-image"
                />
                <p>
                  <strong>Content:</strong> {selectedShow.content}
                </p>
                <p>
                  <strong>Overview:</strong> {selectedShow.overview}
                </p>
                <p>
                  <strong>Stream From:</strong> {selectedShow.streamfrom}
                </p>
                <button
                  className="card-button"
                  onClick={() => setEditMode(true)}
                >
                  Update
                </button>
              </>
            ) : (
              <>
                <h2>Edit TV Show</h2>
                <input
                  type="text"
                  name="title"
                  value={formData.title || ""}
                  onChange={handleChange}
                  placeholder="Title"
                />
                <textarea
                  name="content"
                  value={formData.content || ""}
                  onChange={handleChange}
                  placeholder="Content"
                />
                <textarea
                  name="overview"
                  value={formData.overview || ""}
                  onChange={handleChange}
                  placeholder="Overview"
                />
                <input
                  type="text"
                  name="imageUrl"
                  value={formData.imageUrl || ""}
                  onChange={handleChange}
                  placeholder="imageUrl"
                />
                <input
                  type="text"
                  name="streamfrom"
                  value={formData.streamfrom || ""}
                  onChange={handleChange}
                  placeholder="Stream Link"
                />
                <button className="card-button" onClick={handleUpdate}>
                  Save
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ShowTV;
