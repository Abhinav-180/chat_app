import { useState, useEffect } from "react";
import axios from "../axios";

export default function ProfileModal({ open, onClose, user, setUser }) {

  const [name,setName] = useState("");
  const [image,setImage] = useState(null);
  const [preview,setPreview] = useState("");
  const [loading,setLoading] = useState(false);

  useEffect(()=>{
    if(user){
      setName(user.name);
      setPreview(user.profilePic);
    }
  },[user]);

  // image select
  const handleImage=(e)=>{
    const file = e.target.files[0];
    setImage(file);

    if(file){
      setPreview(URL.createObjectURL(file));
    }
  };

  // save profile
  const saveProfile=async()=>{
    try{
      setLoading(true);

      const formData = new FormData();
      formData.append("name",name);
      if(image) formData.append("image",image);

      const res = await axios.put("/auth/profile",formData);

      localStorage.setItem("user",JSON.stringify(res.data));
      setUser(res.data);

      setLoading(false);
      onClose();

    }catch(err){
      console.log(err);
      setLoading(false);
      alert("Profile update failed");
    }
  };

  if(!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position:"fixed",
        top:0,
        left:0,
        width:"100vw",
        height:"100vh",
        background:"rgba(0,0,0,0.6)",
        zIndex:9999,
        display:"flex",
        justifyContent:"flex-end"
      }}
    >

      {/* SLIDE PANEL */}
      <div
        onClick={(e)=>e.stopPropagation()}
        style={{
          width:"380px",
          height:"100%",
          background:"#0b0f13",
          padding:25,
          boxShadow:"-4px 0 20px rgba(0,0,0,0.4)",
          animation:"slideIn 0.25s ease"
        }}
      >

        {/* HEADER */}
        <div style={{
          fontSize:20,
          fontWeight:"bold",
          marginBottom:20
        }}>
          Edit Profile
        </div>

        {/* DP */}
        <div style={{textAlign:"center",marginTop:10}}>
          <img
            src={preview || "https://i.imgur.com/HeIi0wU.png"}
            style={{
              width:120,
              height:120,
              borderRadius:"50%",
              objectFit:"cover",
              border:"3px solid #22c55e"
            }}
          />

          <input
            type="file"
            onChange={handleImage}
            style={{marginTop:12}}
          />
        </div>

        {/* NAME */}
        <div style={{marginTop:25}}>
          <label style={{fontSize:13,color:"#aaa"}}>Your name</label>

          <input
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="Your name"
            style={{
              width:"100%",
              padding:12,
              marginTop:6,
              background:"#111",
              border:"1px solid #222",
              color:"white"
            }}
          />
        </div>

        {/* BUTTONS */}
        <div style={{display:"flex",gap:10,marginTop:30}}>
          <button
            onClick={saveProfile}
            disabled={loading}
            style={{
              flex:1,
              padding:13,
              background:"#22c55e",
              border:"none",
              color:"white",
              fontWeight:"bold",
              cursor:"pointer",
              borderRadius:6
            }}
          >
            {loading ? "Saving..." : "Save"}
          </button>

          <button
            onClick={onClose}
            style={{
              flex:1,
              padding:13,
              background:"#333",
              border:"none",
              color:"white",
              cursor:"pointer",
              borderRadius:6
            }}
          >
            Cancel
          </button>
        </div>

      </div>

      {/* SLIDE ANIMATION */}
      <style>
        {`
          @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}
      </style>

    </div>
  );
}
