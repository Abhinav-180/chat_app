import { useState } from "react";
import axios from "../axios";
import { useNavigate } from "react-router-dom";

export default function Register(){

 const [name,setName]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [loading,setLoading]=useState(false);

 const navigate=useNavigate();

 const handleRegister=async()=>{
  if(!name || !email || !password){
   alert("All fields required");
   return;
  }

  try{
   setLoading(true);

   await axios.post("/auth/register",{
    name,email,password
   });

   alert("Account created, login now");
   navigate("/login");

  }catch(err){
   alert(err?.response?.data?.message || "Register failed");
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
      width:320,
      color:"white"
    }}>
      <h2 style={{textAlign:"center"}}>Register</h2>

      <input 
        placeholder="Name"
        onChange={(e)=>setName(e.target.value)}
        style={input}
      />

      <input 
        placeholder="Email"
        onChange={(e)=>setEmail(e.target.value)}
        style={input}
      />

      <input 
        type="password"
        placeholder="Password"
        onChange={(e)=>setPassword(e.target.value)}
        style={input}
      />

      <button 
        onClick={handleRegister}
        disabled={loading}
        style={btn}
      >
        {loading ? "Creating..." : "Create Account"}
      </button>

      <p style={{marginTop:15}}>
        Already have account? 
        <span 
         onClick={()=>navigate("/login")}
         style={{color:"#22c55e",cursor:"pointer"}}
        > Login</span>
      </p>

    </div>
  </div>
 );
}

const input={
 width:"100%",
 padding:10,
 marginTop:15,
 background:"#111",
 border:"1px solid #333",
 color:"white"
};

const btn={
 width:"100%",
 padding:12,
 marginTop:20,
 background:"#22c55e",
 border:"none",
 color:"white",
 fontWeight:"bold",
 cursor:"pointer"
};
