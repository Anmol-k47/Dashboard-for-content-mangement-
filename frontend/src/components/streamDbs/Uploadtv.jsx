import React from "react";
import "./Uploadtv.css";
import axios from "axios";
import BackendApi from "../../Utils/Apis/BackendApis";
function Uploadtv() {
  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const formData = {
      title: form.elements["title"].value,
      imageUrl: form.elements["imageUrl"].value,
      content: form.elements["content"].value,
      overview: form.elements["overview"].value,
      streamfrom: form.elements["streamfrom"].value,
    };

    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");
    try {
      const response = await axios.post(BackendApi("tv/add"), formData, {
        headers: {
          "Content-Type": "application/json",
          "x-User": userName,
          "x-Pass": password,
        },
      });
      alert("Link succesfully uploaded !");
    } catch (error) {
      alert("Error submitting form:", error);
    }
  }
  return (
    <div className="upload-tv-container">
      <h1 className="upload-tv-heading">Upload TV Series</h1>
      <form className="upload-tv-form" onSubmit={handleSubmit}>
        <label className="upload-tv-label">
          Title:
          <input type="text" name="title" className="upload-tv-input" />
        </label>
        <label className="upload-tv-label">
          Image URL:
          <input type="text" name="imageUrl" className="upload-tv-input" />
        </label>
        <label className="upload-tv-label">
          Content:
          <input type="text" name="content" className="upload-tv-input" />
        </label>
        <label className="upload-tv-label">
          Overview:
          <input type="text" name="overview" className="upload-tv-input" />
        </label>
        <label className="upload-tv-label">
          Stream From:
          <input type="text" name="streamfrom" className="upload-tv-input" />
        </label>
        <button type="submit" className="upload-tv-submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Uploadtv;
