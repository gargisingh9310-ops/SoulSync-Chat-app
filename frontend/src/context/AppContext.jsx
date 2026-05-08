import { createContext, useEffect, useState } from "react";
import API from "../services/api";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

  const [userData, setUserData] = useState(null);
  const [chatData, setChatData] = useState([]);

  // 🔥 NEW: selected user (chat ke liye)
  const [selectedUser, setSelectedUser] = useState(null);

  // 🔥 LOAD USER FROM BACKEND
  const loadUserData = async (userId) => {
    try {
      if (!userId) return; // ⚠️ fix

      const res = await API.get(`/users/${userId}`);
      setUserData(res.data);

      localStorage.setItem("user", JSON.stringify(res.data));

    } catch (err) {
      console.log("Error loading user:", err);
    }
  };

  // 🔥 LOAD USER FROM LOCALSTORAGE
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user && user._id) {
      setUserData(user);
      loadUserData(user._id);
    }
  }, []);

  const value = {
    userData,
    setUserData,
    chatData,
    setChatData,
    selectedUser,       // 🔥 add
    setSelectedUser,    // 🔥 add
    loadUserData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;