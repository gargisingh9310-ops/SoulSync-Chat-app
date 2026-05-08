import React, { useEffect, useState, useContext } from 'react'
import './ChatBox.css'
import assets from '../../assets/assets'
import API from '../../services/api'
import { AppContext } from '../../context/AppContext'

const ChatBox = () => {

  const { selectedUser } = useContext(AppContext);

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [image, setImage] = useState(null);

  const currentUser = JSON.parse(localStorage.getItem("user"));

  // 🔥 LOAD MESSAGES
  useEffect(() => {
    const loadMessages = async () => {
      if (!selectedUser) return;

      try {
        const res = await API.get(`/chat/${selectedUser._id}`);
        setMessages(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    loadMessages();
  }, [selectedUser]);



  // 🔥 SEND MESSAGE (TEXT + IMAGE)
  const sendMessage = async () => {
    if (!message.trim() && !image) return;

    let imageData = "";

    if (image) {
      const reader = new FileReader();
      reader.readAsDataURL(image);

      reader.onloadend = async () => {
        imageData = reader.result;

        const res = await API.post("/chat/send", {
          receiverId: selectedUser._id,
          text: message,
          image: imageData
        });

        setMessages((prev) => [...prev, res.data]);
        setMessage("");
        setImage(null);
      };
    } else {
      const res = await API.post("/chat/send", {
        receiverId: selectedUser._id,
        text: message
      });

      setMessages((prev) => [...prev, res.data]);
      setMessage("");
    }
  };



  // 🔥 DELETE MESSAGE
  const deleteMsg = async (msgId) => {
    try {
      const res = await API.post("/chat/delete", {
        messageId: msgId
      });

      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };



  return (
    <div className='chat-box'>

      {/* HEADER */}
      <div className="chat-user">
        <img src={selectedUser?.avatar || assets.profile_img} alt="" />

        <p>
          {selectedUser ? selectedUser.username : "Select user"}
          <img className='dot' src={assets.green_dot} alt="" />
        </p>

        <img src={assets.help_icon} className='help' alt="" />
      </div>



      {/* MESSAGES */}
      <div className="chat-msg">

        {messages.map((m, i) => (
          <div
            key={i}
            className={m.sender === currentUser._id ? "s-msg" : "r-msg"}
            onDoubleClick={() => deleteMsg(m._id)} // 🔥 delete on double click
          >

            {/* TEXT */}
            {m.text && <p className="msg">{m.text}</p>}

            {/* IMAGE */}
            {m.image && <img src={m.image} className="chat-img" alt="" />}

            <div className="msg-info">
              <img
                src={
                  m.sender === currentUser._id
                    ? currentUser.avatar || assets.profile_img
                    : selectedUser?.avatar || assets.profile_img
                }
                alt=""
              />

              <p>
                {new Date(m.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

      </div>



      {/* INPUT */}
      <div className="chat-input">

        <input
          type="text"
          placeholder='Send a message'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <input
          type="file"
          id='image'
          hidden
          onChange={(e) => setImage(e.target.files[0])}
        />

        <label htmlFor="image">
          <img src={assets.gallery_icon} alt="" />
        </label>

        <img
          src={assets.send_button}
          className='send-btn'
          alt=""
          onClick={sendMessage}
        />
      </div>

    </div>
  )
}

export default ChatBox;