import React from "react";

export default function PropertyCard({ p, onFavorite, onApprove, showApprove }) {
  return (
    <div style={{border:"1px solid #ccc", padding:12, borderRadius:6, marginBottom:10, display:"flex", gap:12}}>
      <div style={{width:120, height:90, background:"#f2f2f2"}}>
        {p.images && p.images.length>0 ? (
          <img src={`http://localhost:5000/uploads/${p.images[0]}`} alt="" style={{width:"100%", height:"100%", objectFit:"cover"}}/>
        ) : <div style={{padding:10}}>No Image</div>}
      </div>
      <div style={{flex:1}}>
        <h3 style={{margin:0}}>{p.title}</h3>
        <p style={{margin:"6px 0"}}>{p.location} • {p.type} • {p.bhk} BHK</p>
        <p style={{margin:"6px 0", fontWeight:600}}>₹ {p.price}</p>
        <p style={{margin:"6px 0"}}>Status: <strong>{p.status}</strong></p>
        <div style={{display:"flex", gap:8}}>
          <button onClick={()=>onFavorite(p._id)} style={{padding:"6px 8px"}}>❤️ Favorite</button>
          {showApprove && <button onClick={()=>onApprove(p._id)} style={{padding:"6px 8px"}}>Approve</button>}
        </div>
      </div>
    </div>
  );
}
