import React, { useState } from 'react'
import './ProfileUpdate.css'
import assets from '../../assets/assets'
import API from '../../services/api'
import { useNavigate } from 'react-router-dom'

const ProfileUpdate = () => {

  const navigate = useNavigate();

  const [image, setImage] = useState(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = async (e) => {
    e.preventDefault();

    let imageData = "";

    // 🔥 convert image → base64
    if (image) {
      const reader = new FileReader();
      reader.readAsDataURL(image);

      reader.onloadend = async () => {
        imageData = reader.result;

        await updateProfile(imageData);
      };
    } else {
      await updateProfile("");
    }
  };

  const updateProfile = async (imageData) => {
    try {
      const res = await API.put(`/users/${user._id}`, {
        name,
        bio,
        avatar: imageData // 🔥 important
      });

      // 🔥 update localStorage
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Profile updated ✔");

      navigate("/chat");

    } catch (err) {
      console.log(err);
      alert("Error updating profile");
    }
  };

  return (
    <div className='profile'>
      <div className="profile-container">

        <form onSubmit={handleSubmit} className='profile-form'>

          <h3>Profile Details</h3>

          <label htmlFor="avatar" className='avatar-upload'>
            <input 
              onChange={(e)=>setImage(e.target.files[0])} 
              type="file" 
              id="avatar" 
              hidden
            />

            <img 
              src={image ? URL.createObjectURL(image) : assets.avatar_icon} 
              alt="" 
            />

            <p>Upload Profile Image</p>
          </label>

          <input 
            type="text" 
            placeholder='Your Name' 
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

          <textarea 
            placeholder='Write bio'
            value={bio}
            onChange={(e)=>setBio(e.target.value)}
          ></textarea>

          <button type='submit'>Save</button>

        </form>

      </div>
    </div>
  )
}

export default ProfileUpdate;