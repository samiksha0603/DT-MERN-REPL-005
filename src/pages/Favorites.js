import { useEffect, useState } from "react";
import { API } from "../api";
import PropertyCard from "../components/PropertyCard";
import { Link } from "react-router-dom";

export default function Favorites() {
  const [list, setList] = useState([]);
  const uid = localStorage.getItem("uid");

  useEffect(() => {
    if (!uid) return;
    API.get("/property/favorites/" + uid)
      .then(res => setList(res.data))
      .catch(err => console.error(err));
  }, [uid]);

  return (
    <div className="container mt-4">
      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="fw-bold">Favorite Properties</h3>

        <Link to="/dashboard" className="btn btn-outline-secondary">
          ⬅ Back to Dashboard
        </Link>
      </div>

      {/* EMPTY */}
      {list.length === 0 && (
        <div className="alert alert-info text-center">
          No favorite properties added yet 🙂
        </div>
      )}

      {/* LIST */}
      <div className="row">
        {list.map(p => (
          <div key={p._id} className="col-md-4 mb-3">
            <div className="card shadow-sm">
              <PropertyCard
                p={p}
                onFavorite={() => {}}
                showApprove={false}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
