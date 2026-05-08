import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login/Login'
import Chat from './pages/chat/Chat'
import ProfileUpdate from './pages/ProfileUpdate/ProfileUpdate'
import ProtectedRoute from './components/ProtectedRoute'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <>
      <ToastContainer/>

      <Routes>
        <Route path='/' element={<Login/>}/>

        <Route 
          path='/chat' 
          element={
            <ProtectedRoute>
              <Chat/>
            </ProtectedRoute>
          } 
        />

        <Route 
          path='/profile' 
          element={
            <ProtectedRoute>
              <ProfileUpdate/>
            </ProtectedRoute>
          } 
        />

      </Routes>
    </>
  )
}

export default App