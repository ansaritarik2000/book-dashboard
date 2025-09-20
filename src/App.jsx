import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <>
     <BrowserRouter>
      <Routes>
        {/* Home/Dashboard */}
        <Route path="/" element={<Dashboard />} />

        {/* Agar future me Add/Edit book ko alag page banana ho */}
        {/* <Route path="/add-book" element={<BookForm />} /> */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
