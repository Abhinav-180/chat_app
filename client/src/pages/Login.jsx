import { useState } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";

export default function Login(){

 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [loading,setLoading]=useState(false);
 const navigate=useNavigate();

 const handleLogin=async()=>{
  if(!email || !password){
   alert("Enter email & password");
   return;
  }

  try{
   setLoading(true);

   const res = await axios.post("/auth/login",{email,password});

   // save token + user
   localStorage.setItem("token",res.data.token);
   localStorage.setItem("user",JSON.stringify(res.data.user));

   navigate("/");
   window.location.reload();

  }catch(err){
   alert(err?.response?.data?.message || "Login failed");
  }finally{
   setLoading(false);
  }
 };

 return(
  <div style={{
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"#111"
  }}>
    
    <div style={{
      background:"#1f2937",
      padding:40,
      borderRadius:10,
      width:300,
      color:"white"
    }}>
      <h2 style={{textAlign:"center"}}>Login</h2>

      <input 
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        style={{
          width:"100%",
          padding:10,
          marginTop:15,
          background:"#111",
          border:"1px solid #333",
          color:"white"
        }}
      />

      <input 
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        style={{
          width:"100%",
          padding:10,
          marginTop:15,
          background:"#111",
          border:"1px solid #333",
          color:"white"
        }}
      />

      <button 
        onClick={handleLogin}
        disabled={loading}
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
        {loading ? "Logging..." : "Login"}
      </button>

    </div>
  </div>
 );
}
