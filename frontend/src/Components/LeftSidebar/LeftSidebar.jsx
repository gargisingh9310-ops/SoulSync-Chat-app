import React, { useEffect, useState, useContext } from 'react'
import './LeftSidebar.css'
import assets from '../../assets/assets'
import API from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../../context/AppContext'

const LeftSidebar = () => {

  const navigate = useNavigate();
  const { setSelectedUser } = useContext(AppContext); // 🔥 IMPORTANT

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // 🔥 FETCH USERS
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await API.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchUsers();
  }, []);

  // 🔥 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  // 🔥 FILTER USERS
  const filteredUsers = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='ls'>

      {/* TOP */}
      <div className="ls-top">

        <div className="ls-nav">
          <img src={assets.logo} className='logo' alt="" />

          <div className="menu">
            <img src={assets.menu_icon} alt="" />

            <div className="sub-menu">
              <p onClick={() => navigate("/profile")}>Edit Profile</p>
              <hr />
              <p onClick={handleLogout}>Logout</p>
            </div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="ls-search">
          <img src={assets.search_icon} alt="" />
          <input
            type="text"
            placeholder='Search Here...'
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

      </div>

      {/* USER LIST */}
      <div className="ls-list">

        {filteredUsers.map((user) => (
          <div
            key={user._id}
            className="friends"
            onClick={() => setSelectedUser(user)} // 🔥 THIS FIXES EVERYTHING
          >

            <img src={assets.profile_img} alt="" />

            <div>
              <p>{user.username}</p>
              <span>{user.bio || "Hey there 👋"}</span>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default LeftSidebar;