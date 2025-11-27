import { useState } from "react";
import api from "../services/api/api";

export default function AddMovie(){
  const [f,setF]=useState({ title:"", release_year:"", rating:"", poster_url:"", duration_min:"" });
  const [msg,setMsg] = useState("");

  const submit=async(e)=>{
    e.preventDefault();
    try{
      const body = {
        title: f.title,
        release_year: f.release_year ? Number(f.release_year) : null,
        rating: f.rating ? Number(f.rating) : null,
        poster_url: f.poster_url || null,
        duration_min: f.duration_min ? Number(f.duration_min) : null
      };
      const { data } = await api.post("/movie", body);
      setMsg(`Created ID: ${data.id}`); 
    }catch(e){ setMsg(e.response?.data?.error || "Failed"); }
  };

  return (
    <div className="page-wrap">
      <h2 className="page-title">Add Movie</h2>
      <form onSubmit={submit} className="form-grid">
        <input placeholder="Title *" value={f.title} onChange={e=>setF({...f,title:e.target.value})}/>
        <input placeholder="Release year" value={f.release_year} onChange={e=>setF({...f,release_year:e.target.value})}/>
        <input placeholder="Rating (e.g. 8.4)" value={f.rating} onChange={e=>setF({...f,rating:e.target.value})}/>
        <input placeholder="Poster URL" value={f.poster_url} onChange={e=>setF({...f,poster_url:e.target.value})}/>
        <input placeholder="Duration (min)" value={f.duration_min} onChange={e=>setF({...f,duration_min:e.target.value})}/>
        <button className="btn-primary">Create</button>
      </form>
      {msg && <p style={{marginTop:10}}>{msg}</p>}
    </div>
  );
}
