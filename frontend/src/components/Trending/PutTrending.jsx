import React, { useState } from "react";
import axios from "axios";
import ReusableForm from "../Forms/ReusableForm";
import "../Forms/ReusableForm.css";

import BackendApi from "../../Utils/Apis/BackendApis";

import Toast from "../Reusable/Toast/Toast";

const trendingFields = [
  { name: "_id", label: "Tmdb_ID", type: "number", required: true },
  { name: "poster_path", label: "Image URL", type: "url", required: true },
  { name: "media_type", label: "Media Type", type: "text", required: true },
  { name: "title", label: "Title", type: "text", required: true },
  {
    name: "release_date",
    label: "Realease Date",
    type: "text",
    required: true,
  },
  { name: "overview", label: "Description", type: "text", required: true },
  { name: "streamfrom", label: "streamfrom", type: "text", required: false },
];

const PutTrending = () => {
  const [showToast, setShowToast] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const userName = localStorage.getItem("userName");
  const password = localStorage.getItem("password");
  const handleSubmit = async (formData) => {
    try {
      const response = await axios.post(BackendApi("trending/add"), formData, {
        headers: {
          "Content-Type": "application/json",
          "x-User": userName,
          "x-Pass": password,
        },
      });
      if (response.status === 200) {
        setShowToast(true);
        setTimeout(() => {
          setShowToast(false);
          setFormKey((k) => k + 1);
        }, 1000);
      }
    } catch (err) {
      alert("Error submitting trending item.");
    }
  };

  return (
    <div className="put-trending-container">
      <h2>Put Trending</h2>
      <ReusableForm
        key={formKey}
        fields={trendingFields}
        onSubmit={handleSubmit}
        submitLabel="Submit Trending"
      />
      {showToast && <Toast message="Trending updated!" type="success" />}
    </div>
  );
};

export default PutTrending;
