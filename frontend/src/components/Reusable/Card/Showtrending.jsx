import axios from "axios";
import React, { useEffect, useState } from "react";
import BackendApi from "../../../Utils/Apis/BackendApis";
import "./ShowTrending.css";
import { FaAngleDown } from "react-icons/fa";
function ShowTrending({ onAdd, show }) {
  const [trending, setTrending] = useState([]);

  useEffect(() => {
    async function fetchTrending() {
      const userName = localStorage.getItem("userName");
      const password = localStorage.getItem("password");

      try {
        const response = await axios.get(
          BackendApi("trending/get_trending"),
          {
            headers: {
              "Content-Type": "application/json",
              "x-User": userName,
              "x-Pass": password,
            },
          }
        );
        console.log(response.data.trending);
        setTrending(response.data.trending);
      } catch (error) {
        console.error("Error fetching trending data:", error);
      }
    }

    fetchTrending();
  }, []);

  // Handler for Add button

  // Handler for Delete button
  const handleDelete = async (id) => {
    const response = await axios.delete(
      `http://localhost:5000/api/trending/delete_trending/${id}`
    );
    if (response.status === 200) {
      setTrending((prevTrending) =>
        prevTrending.filter((item) => item._id !== id)
      );
    }
    alert(`Delete item with id: ${id}`);
  };

  return (
    <div className="show-trending">
      <div className="trending-header">
        <h1>Trending</h1>
        <button className="add-button" onClick={onAdd}>
          + Add
        </button>
      </div>
      <div className="trending-list" onClick={show}>
        {trending.map((item, index) => (
          <div key={index} className="trending-item">
            <img
              src={item.poster_path}
              alt={item.title}
              className="trending-image"
            />
            <h2 className="trending-title">{item.title}</h2>
            <h4 className="trending-type">{item.media_type}</h4>
            <button
              className="delete-button"
              onClick={(e) => {
                e.stopPropagation(); // 👈 stop parent onClick
                handleDelete(item._id);
              }}
            >
              Delete
            </button>

            <FaAngleDown className="angle-down-icon" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShowTrending;
