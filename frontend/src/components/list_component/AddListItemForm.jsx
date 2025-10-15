import React, { useState } from "react";
import axios from "axios";
import BackendApi from "../../Utils/Apis/BackendApis";
import ReusableForm from "../Forms/ReusableForm";
import "./ContentListWidget.css";

const fields = [
  { name: "_id", label: "ID", type: "text", required: true },
  { name: "media_type", label: "Media Type", type: "text", required: true },
  { name: "title", label: "Title", type: "text", required: true },
  { name: "season", label: "Season", type: "text" },
  { name: "episode", label: "Episode", type: "text" },
  { name: "release_year", label: "Release Year", type: "number" },
  { name: "assigned_to", label: "Assigned To", type: "text" },
  { name: "uploaded_by", label: "Uploaded By", type: "text" },
  { name: "tags", label: "Tags (comma separated)", type: "text" },
  { name: "notes", label: "Notes", type: "text" },
  {
    name: "priority_status",
    label: "Priority Status",
    type: "select",
    options: [
      { value: "404", label: "404" },
      { value: "requested", label: "Requested" },
      { value: "reported", label: "Reported" },
      { value: "new", label: "New" },
      { value: "hd_cam_update", label: "HD Cam Update" },
    ],
    required: true,
  },
];

const initialForm = {
  _id: "",
  media_type: "",
  title: "",
  season: "",
  episode: "",
  release_year: "",
  assigned_to: "",
  uploaded_by: "",
  tags: "",
  notes: "",
  priority_status: "requested", // ✅ default required value
};

const AddListItemForm = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError("");
    setSuccess(false);

    // Convert tags to array
    const payload = {
      ...formData,
      tags: formData.tags ? formData.tags.split(",") : [],
    };
    const userName = localStorage.getItem("userName");
    const password = localStorage.getItem("password");
    try {
      await axios.post(BackendApi("list/add_list"),payload,{
            headers: {
              "Content-Type": "application/json",
               "x-User" : userName,
                "x-Pass": password
            },
          });
      setSuccess(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || "Error adding list item");
    }
    setLoading(false);
  };

  return (
    <div className="clw-add-form">
      <h3>Add List Item</h3>
      <ReusableForm
        fields={fields}
        onSubmit={handleSubmit}
        submitLabel="Add Item"
      />
      {loading && <div>Loading...</div>}
      {error && <div className="clw-error">{error}</div>}
      {success && <div className="clw-success">Item added!</div>}
    </div>
  );
};

export default AddListItemForm;
