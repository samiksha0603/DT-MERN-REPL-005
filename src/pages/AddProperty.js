import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";


export default function AddProperty() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");
  const [type, setType] = useState("");
  const [bhk, setBhk] = useState("");
  const [files, setFiles] = useState([]);
  const uid = localStorage.getItem("uid") || "";
  const nav = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!uid) {
      alert("User not found, login again.");
      return;
    }

    const form = new FormData();
    form.append("title", title);
    form.append("location", location);
    form.append("price", price);
    form.append("type", type);
    form.append("bhk", bhk);
    form.append("sellerId", uid);

    for (let i = 0; i < files.length; i++) {
      form.append("images", files[i]);
    }

    try {
      await API.post("/property/add", form, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Property added (Pending approval)");
      nav("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Error adding property");
    }
  }

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      {/* Card */}
      <div className="card p-4 shadow">
        <h3 className="text-center mb-3">Add New Property</h3>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Property Title"
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          {/* Location */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Location"
              required
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          {/* Price */}
          <div className="mb-3">
            <input
              type="number"
              className="form-control"
              placeholder="Price"
              required
              value={price}
              onChange={e => setPrice(e.target.value)}
            />
          </div>

          {/* Type */}
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Type (Flat / House)"
              required
              value={type}
              onChange={e => setType(e.target.value)}
            />
          </div>

          {/* BHK */}
          <div className="mb-3">
            <input
              type="number"
              className="form-control"
              placeholder="BHK"
              required
              value={bhk}
              onChange={e => setBhk(e.target.value)}
            />
          </div>

          {/* File Upload */}
          <div className="mb-3">
            <label className="form-label">Upload Images</label>
            <input
              type="file"
              className="form-control"
              multiple
              onChange={e => setFiles(e.target.files)}
            />
          </div>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-100">
            Add Property
          </button>
        </form>
      </div>
    </div>
  );
}
