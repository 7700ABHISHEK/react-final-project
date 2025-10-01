import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SignIn from './components/SignIn'
import { ToastContainer } from 'react-toastify'
import Dashboard from './pages/Dashboard'
import Navbar from './components/Navbar'
import RoomList from './pages/RoomList'
import AddRoom from './pages/AddRoom'

const App = () => {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path='/sign-in' element={<SignIn />} />
                <Route path='/' element={<Dashboard />} />
                <Route path='/room-list' element={<RoomList />} />
                <Route path='/add-room' element={<AddRoom />} />
            </Routes>
        </BrowserRouter>
        )
}

export default App