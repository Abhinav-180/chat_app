export default function Navbar({ selectedChat, user, logout, openProfile }) {

  return (
    <div style={{
      padding: "15px 20px",
      borderBottom: "1px solid #222",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      background: "#0b0f13",
      color: "white"
    }}>

      {/* LEFT CHAT NAME */}
      <div style={{ fontWeight: "bold", fontSize: 16 }}>
        {selectedChat
          ? selectedChat.users.find(u => u._id !== user._id)?.name
          : "Select chat"}
      </div>

      {/* RIGHT SIDE */}
      <div style={{ display: "flex", gap: 15, alignItems: "center" }}>

        {/* USER DP */}
        <img
          src={user?.profilePic || "https://i.imgur.com/HeIi0wU.png"}
          onClick={openProfile}   // 🔥 CHANGE HERE
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            objectFit: "cover",
            cursor: "pointer",
            border: "2px solid #22c55e"
          }}
        />

        {/* USER NAME */}
        <span style={{ fontSize: 14, color: "#aaa" }}>
          {user?.name}
        </span>

        {/* LOGOUT */}
        <button
          onClick={logout}
          style={{
            background: "red",
            border: "none",
            padding: "6px 14px",
            color: "white",
            borderRadius: 6,
            cursor: "pointer",
          }}
        >
          Logout
        </button>

      </div>
    </div>
  );
}
