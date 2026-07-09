import { useState } from "react";
import axios from "../axios";

export default function Message({ msg, userId }) {

  const isMe = msg.sender._id === userId;

  const [preview, setPreview] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  // ================= DELETE =================
  const deleteMsg = async () => {
    const ok = window.confirm("Delete this message?");
    if (!ok) return;

    try {
      await axios.delete(`/messages/${msg._id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      setShowMenu(false);
      // NOTE: message auto remove socket se hoga

    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  return (
    <>
      {/* MESSAGE WRAPPER */}
      <div

        className={`w-full flex ${isMe ? "justify-end" : "justify-start"} mb-2`}
        onDoubleClick={() => isMe && setShowMenu(true)}
        onContextMenu={(e) => {
          e.preventDefault();
          if (isMe) setShowMenu(true);
        }}
      >

        {/* BUBBLE */}
        <div
          className={`
          relative
          max-w-[65%]
          px-4 py-2
          rounded-2xl
          text-sm
          shadow-md
          transition-all
          duration-200
          hover:scale-[1.02]
          ${isMe
              ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white"
              : "bg-white/10 backdrop-blur-lg text-white border border-white/10"
            }
        `}
        >

          {/* TEXT */}
          {msg.content && (
            <div className={`${msg.media ? "mb-2" : ""}`}>
              {msg.content}
            </div>
          )}

          {/* IMAGE */}
          {msg.media && msg.mediaType === "image" && (
            <img
              src={msg.media}
              onClick={() => setPreview({ type: "image", url: msg.media })}
              className="max-w-[240px] rounded-xl cursor-pointer hover:opacity-90 transition"
            />
          )}

          {/* VIDEO */}
          {msg.media && msg.mediaType === "video" && (
            <video
              src={msg.media}
              onClick={() => setPreview({ type: "video", url: msg.media })}
              className="max-w-[240px] rounded-xl cursor-pointer"
              controls
            />
          )}

          {/* TIME */}
          <div className="text-[10px] opacity-60 text-right mt-1">
            {new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>

          {/* DELETE MENU */}
          {showMenu && (
            <div className="absolute -top-10 right-0 bg-[#0f172a] px-3 py-2 rounded-lg text-xs border border-white/10 shadow-lg">
              <span
                onClick={deleteMsg}
                className="cursor-pointer text-red-400 font-semibold hover:text-red-300"
              >
                🗑 Delete
              </span>
            </div>
          )}
        </div>
      </div>

      {/* FULLSCREEN PREVIEW - WhatsApp Style */}
      {preview && (
        <div
          onClick={() => setPreview(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.98)',
            backdropFilter: 'blur(10px)',
            zIndex: 99999,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          {/* Close Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setPreview(null);
            }}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: 'rgba(255, 255, 255, 0.9)',
              fontSize: '28px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              zIndex: 100000
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              e.target.style.transform = 'scale(1)';
            }}
          >
            ✕
          </button>

          {/* Media Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              maxWidth: '95vw',
              maxHeight: '95vh'
            }}
          >
            {preview.type === "image" ? (
              <img
                src={preview.url}
                alt="Preview"
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  cursor: 'default'
                }}
              />
            ) : (
              <video
                src={preview.url}
                controls
                autoPlay
                controlsList="nodownload"
                style={{
                  maxWidth: '100%',
                  maxHeight: '90vh',
                  objectFit: 'contain',
                  borderRadius: '8px',
                  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                  cursor: 'default'
                }}
              />
            )}
          </div>

          {/* Hint Text */}
          <p style={{
            position: 'absolute',
            bottom: '24px',
            color: 'rgba(255, 255, 255, 0.6)',
            fontSize: '14px',
            margin: 0
          }}>
            Click outside to close
          </p>
        </div>
      )}
    </>
  );

}
