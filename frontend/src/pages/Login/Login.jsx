import React, { useState, useContext } from 'react'
import './Login.css'
import assets from '../../assets/assets'
import API from '../../services/api'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AppContext } from '../../context/AppContext'

const Login = () => {

  const navigate = useNavigate();

  // 🔥 CONTEXT
  const { setUserData } = useContext(AppContext);

  const [currState, setCurrState] = useState("Sign Up");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      if (currState === "Sign Up") {

        await API.post("/auth/signup", {
          username: userName,
          email,
          password
        });

        toast.success("Signup successful ✔");
        setCurrState("Login");

      } else {

        const res = await API.post("/auth/login", {
          email,
          password
        });

        // 🔥 SAVE DATA
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);

        // 🔥 CONTEXT UPDATE (IMPORTANT)
        setUserData(res.data.user);

        toast.success("Login successful ✔");

        navigate("/chat");
      }

    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Error occurred");
    }
  }

  return (
    <div className='login'>

      <div className='login-wrapper'>

        <div className='login-left'>
          <img src={assets.logo_big} alt="" className='logo'/>
        </div>

        <form onSubmit={onSubmitHandler} className='login-form'>
          <h2>{currState}</h2>

          {currState === "Sign Up" &&
            <input
              onChange={(e) => setUserName(e.target.value)}
              value={userName}
              type="text"
              placeholder='UserName'
              className='form-input'
              required
            />
          }

          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            placeholder='Email Address'
            className='form-input'
            required
          />

          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            placeholder='Password'
            className='form-input'
            required
          />

          <button type='submit'>
            {currState === "Sign Up" ? "Create Account" : "Login Now"}
          </button>

          <div className="login-term">
            <input type="checkbox" required />
            <p>Agree to the term of use & privacy policy.</p>
          </div>

          <div className="login-forgot">
            {
              currState === "Sign Up"
                ? <p className="login-toggle">
                    Already have an account
                    <span onClick={() => setCurrState("Login")}> login here</span>
                  </p>
                : <p className="login-toggle">
                    Create an account
                    <span onClick={() => setCurrState("Sign Up")}> click here</span>
                  </p>
            }
          </div>

        </form>

      </div>

    </div>
  )
}

export default Login