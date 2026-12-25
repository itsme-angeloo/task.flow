import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import './App.css';
import UserPage from './pages/UserPage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';


import './index.css';

export default function App() {

  return (
    <BrowserRouter>
        <Routes>
          <Route path='/' element={<UserPage />}/>
          <Route path='/login' element={<LoginPage />}/>
          <Route path='/register' element={<RegistrationPage />}/>
        </Routes>
    </BrowserRouter>
  )
}
