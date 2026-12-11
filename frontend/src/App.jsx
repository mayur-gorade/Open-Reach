import { useState } from 'react'
import './App.css'
import Home from './Pages/Home'
import Register from './Pages/Register'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from './Pages/Login'
import FindWork from './Pages/FindWork'
import JobDetails from './Pages/JobDetails'
import StudentProfile from './Pages/StudentProfile'
import ProtectedRoute from "./ProtectedRoute"
import StudentDashBoard from './Pages/StudentDashBoard'


function App() {
 

  return (
    <BrowserRouter>
        <Routes>
           <Route path="/"  element={<Home/>}/>
            <Route path="/register"  element={<Register/>}/>
            <Route path="/login" element={<Login />} />
            <Route path ="/find-work" element={<FindWork/>}/>
            <Route path="/job/:id"  element={<JobDetails/>}/>
            <Route path="/api/student-profiles" element={
                                      <ProtectedRoute allowedRoles={["STUDENT"]}>
                                          <StudentProfile/>
                                      </ProtectedRoute>}/>

            <Route
                path="/student-dashboard"
                element={
                      <ProtectedRoute allowedRoles={["STUDENT"]}>
                        <StudentDashBoard />
                       </ProtectedRoute>}/>




        </Routes>
    </BrowserRouter>
  )
}

export default App
