import { useEffect, useState } from "react";
import { API } from "../api";
import PropertyCard from "../components/PropertyCard";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [list, setList] = useState([]);
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [bhk, setBhk] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const role = localStorage.getItem("role") || "buyer";
  const uid = localStorage.getItem("uid") || "";

  useEffect(() => {
    fetchAll();
  }, []);

  function fetchAll() {
    API.get("/property/search")
      .then(res => setList(res.data))
      .catch(err => console.error(err));
  }

  function handleSearch() {
    let qs = [];
    if (location) qs.push("location=" + encodeURIComponent(location));
    if (type) qs.push("type=" + encodeURIComponent(type));
    if (bhk) qs.push("bhk=" + encodeURIComponent(bhk));
    if (minPrice) qs.push("minPrice=" + encodeURIComponent(minPrice));
    if (maxPrice) qs.push("maxPrice=" + encodeURIComponent(maxPrice));
    const qstr = qs.length ? "?" + qs.join("&") : "";
    API.get("/property/search" + qstr)
      .then(res => setList(res.data))
      .catch(err => console.error(err));
  }

  function handleFavorite(pid) {
    API.post("/property/favorite", { userId: uid, propertyId: pid })
      .then(() => alert("Added to favorites"))
      .catch(err => console.error(err));
  }

  function handleApprove(pid) {
    API.post("/admin/approve/" + pid)
      .then(() => alert("Property approved"))
      .catch(err => console.error(err));
  }

  function handleLogout() {
    localStorage.clear();
    window.location.href = "/";
  }

  return (
    <div className="container my-4">

      {/* Page Header */}
      <div className="p-3 mb-4 bg-light rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center">
          <h2 className="m-0">Dashboard</h2>
          <div>
            <Link to="/add" className="btn btn-success me-2">Add Property</Link>
            <Link to="/favorites" className="btn btn-warning me-2">Favorites</Link>
            <button onClick={handleLogout} className="btn btn-danger">Logout</button>
          </div>
        </div>
      </div>

      {/* Search Filters */}
      <div className="card p-3 mb-4 shadow-sm">
        <h5 className="mb-3">Search Properties</h5>
        <div className="row g-2">

          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Location"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <input
              type="text"
              className="form-control"
              placeholder="Type (Flat/House)"
              value={type}
              onChange={e => setType(e.target.value)}
            />
          </div>

          <div className="col-md-1">
            <input
              type="number"
              className="form-control"
              placeholder="BHK"
              value={bhk}
              onChange={e => setBhk(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Min Price"
              value={minPrice}
              onChange={e => setMinPrice(e.target.value)}
            />
          </div>

          <div className="col-md-2">
            <input
              type="number"
              className="form-control"
              placeholder="Max Price"
              value={maxPrice}
              onChange={e => setMaxPrice(e.target.value)}
            />
          </div>

          <div className="col-md-1 text-end">
            <button onClick={handleSearch} className="btn btn-primary w-100 mb-2">Search</button>
            <button onClick={fetchAll} className="btn btn-secondary w-100">Reset</button>
          </div>
        </div>
      </div>

      {/* Property List */}
      <div className="row">
        {list.length === 0 && <p className="text-center mt-4">No properties found</p>}
        {list.map(p => (
          <div className="col-md-6 mb-3" key={p._id}>
            <PropertyCard
              p={p}
              onFavorite={handleFavorite}
              onApprove={handleApprove}
              showApprove={role === "admin"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
