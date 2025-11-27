import { useState } from "react";
import api from "../services/api/api";

export default function Upload(){
  const [file,setFile]=useState(null);
  const [url,setUrl]=useState("");

  const submit=async(e)=>{
    e.preventDefault();
    if(!file) return;
    const fd = new FormData();
    fd.append("file", file);
    const { data } = await api.post("/upload", fd, { headers:{ "Content-Type":"multipart/form-data" } });
    setUrl(data.file_url);
  };

  return (
    <div className="page-wrap">
      <h2 className="page-title">Upload Image</h2>
      <form onSubmit={submit} className="form-grid">
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
        <button className="btn-primary">Upload</button>
      </form>
      {url && (
        <div style={{marginTop:12}}>
          <div>Image URL: <a href={url} target="_blank">{url}</a></div>
          <img src={url} style={{maxWidth:400,marginTop:8}}/>
        </div>
      )}
    </div>
  );
}
