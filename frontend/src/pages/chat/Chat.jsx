import React, { useState } from 'react'
import './Chat.css'
import LeftSidebar from '../../Components/LeftSidebar/LeftSidebar'
import ChatBox from '../../Components/ChatBox/ChatBox'
import RightSidebar from '../../Components/RightSidebar/RightSidebar'

const Chat = () => {

  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className='chat'>
      <div className="chat-container">

        {/* LEFT SIDEBAR */}
        <LeftSidebar setSelectedUser={setSelectedUser} />

        {/* CHAT BOX */}
        <ChatBox selectedUser={selectedUser} />

        {/* RIGHT SIDEBAR */}
        <RightSidebar selectedUser={selectedUser} />

      </div>
    </div>
  )
}

export default Chat