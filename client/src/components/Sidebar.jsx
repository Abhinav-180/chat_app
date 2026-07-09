import { useEffect, useState } from "react";
import axios from "../axios";

export default function Sidebar({ setSelectedChat }) {

  const [chats,setChats] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  // 🔥 LOAD ALL CHATS
  useEffect(()=>{
    const fetchChats = async ()=>{
      try{
        const res = await axios.get("/chats",{
          headers:{Authorization:`Bearer ${token}`}
        });
        setChats(res.data);
      }catch(err){
        console.log(err);
      }
    };

    fetchChats();
  },[]);

  return(
    <div style={{
      width:"320px",
      background:"#111",
      borderRight:"1px solid #222",
      color:"white",
      display:"flex",
      flexDirection:"column"
    }}>

      {/* TOP */}
      <div style={{
        padding:20,
        borderBottom:"1px solid #222",
        fontWeight:"bold",
        fontSize:18
      }}>
        💬 Chats
      </div>

      {/* CHAT LIST */}
      <div style={{flex:1,overflowY:"auto"}}>

        {chats.map((chat)=>{

          const otherUser = chat.users.find(
            u=>u._id !== user._id
          );

          return(
            <div
              key={chat._id}
              onClick={()=>setSelectedChat(chat)}
              style={{
                padding:15,
                borderBottom:"1px solid #1f1f1f",
                cursor:"pointer"
              }}
            >
              <div style={{fontWeight:"bold"}}>
                {otherUser?.name}
              </div>

              <div style={{
                fontSize:13,
                color:"#aaa",
                marginTop:5
              }}>
                {chat.latestMessage?.content || "Start chatting"}
              </div>
            </div>
          )
        })}

      </div>
    </div>
  );
}
