import { useEffect, useState } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";

export default function Profile() {

  const navigate = useNavigate();

  const [user,setUser] = useState(null);
  const [name,setName] = useState("");
  const [image,setImage] = useState(null);
  const [preview,setPreview] = useState("");

  // load profile
  useEffect(()=>{
    const fetchProfile = async()=>{
      const res = await axios.get("/auth/profile");
      setUser(res.data);
      setName(res.data.name);
      setPreview(res.data.profilePic);
    };
    fetchProfile();
  },[]);


  // image select
  const handleImage = (e)=>{
    const file = e.target.files[0];
    setImage(file);

    if(file){
      setPreview(URL.createObjectURL(file));
    }
  };


  // save profile
  const saveProfile = async()=>{
    try{
      const formData = new FormData();
      formData.append("name",name);
      if(image) formData.append("image",image);

      const res = await axios.put("/auth/profile",formData);

      // local storage update
      localStorage.setItem("user",JSON.stringify(res.data));

      // 🔥 SUCCESS MESSAGE
      alert("Profile updated");

      // 🔥 CHAT PAGE PE WAPAS
      navigate("/");

      // 🔥 sidebar dp instantly update
      setTimeout(()=>{
        window.location.reload();
      },200);

    }catch(err){
      console.log(err);
      alert("Update failed");
    }
  };



  return (
  <div style={{
    minHeight:"100vh",
    background:"#0b0f13",
    color:"white",
    display:"flex",
    justifyContent:"center",
    alignItems:"center"
  }}>

    <div style={{
      background:"#111",
      padding:30,
      borderRadius:12,
      width:350
    }}>

      <h2>Edit Profile</h2>

      {/* DP */}
      <div style={{textAlign:"center",marginTop:20}}>
        <img
          src={preview || "https://i.imgur.com/HeIi0wU.png"}
          style={{
            width:100,
            height:100,
            borderRadius:"50%",
            objectFit:"cover"
          }}
        />

        <input
          type="file"
          onChange={handleImage}
          style={{marginTop:10}}
        />
      </div>

      {/* NAME */}
      <input
        value={name}
        onChange={(e)=>setName(e.target.value)}
        placeholder="Your name"
        style={{
          width:"100%",
          padding:12,
          marginTop:20,
          background:"#000",
          border:"1px solid #333",
          color:"white"
        }}
      />

      {/* SAVE BUTTON */}
      <button
        onClick={saveProfile}
        style={{
          width:"100%",
          padding:12,
          marginTop:20,
          background:"#22c55e",
          border:"none",
          color:"white",
          fontWeight:"bold",
          cursor:"pointer"
        }}
      >
        Save Profile
      </button>

    </div>
  </div>
  );
}
