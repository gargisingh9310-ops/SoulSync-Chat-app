import React, { useEffect, useState } from 'react'
import './RightSidebar.css'
import assets from '../../assets/assets'
import { useNavigate } from 'react-router-dom'

const RightSidebar = () => {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className='rs'>

      {/* PROFILE */}
      <div className="rs-profile">

        {/* 🔥 FIX: avatar use karo */}
        <img 
          src={user?.avatar || assets.profile_img} 
          alt="" 
        />

        <h3>
          {user?.username || "User"} 
          <img src={assets.green_dot} className='dot' alt="" />
        </h3>

        <p>
          {user?.bio || "Hey, I am using chat app"}
        </p>
      </div>

      <hr />

      {/* MEDIA */}
      <div className="rs-media">
        <p>Media</p>

        <div>
          {/* 🔥 abhi dummy hai (future me real messages se aayega) */}
          <img src={assets.pic1} alt="" />
          <img src={assets.pic2} alt="" />
          <img src={assets.pic3} alt="" />
          <img src={assets.pic4} alt="" />
        </div>
      </div>

      {/* LOGOUT */}
      <button onClick={handleLogout}>Logout</button>

    </div>
  )
}

export default RightSidebar;