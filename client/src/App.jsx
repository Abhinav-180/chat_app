import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";
import { useEffect,useState } from "react";
import ChatPage from "./pages/ChatPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";



function App(){

 const [user,setUser]=useState(null);
 const [loading,setLoading]=useState(true);   // 🔥 important

 useEffect(()=>{
  const storedUser = localStorage.getItem("user");

  if(storedUser && storedUser !== "undefined"){
    setUser(JSON.parse(storedUser));
  }

  setLoading(false); // 🔥 wait until check done
 },[]);

 // 🔥 jab tak check ho raha blank mat dikha
 if(loading){
  return <h2 style={{color:"white",padding:20}}>Loading...</h2>
 }

 return(
  <BrowserRouter>
   <Routes>

    <Route path="/login" element={<Login/>}/>
    <Route path="/register" element={<Register/>}/>
    <Route path="/profile" element={<Profile/>}/>

    <Route path="/" element={
      user ? <ChatPage/> : <Navigate to="/login"/>
    }/>

   </Routes>
  </BrowserRouter>
 )
}

export default App;
