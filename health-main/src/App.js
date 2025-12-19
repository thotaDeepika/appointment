// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PatientHome from './pages/PatientHome';
import DoctorHome from './pages/DoctorHome';
import PatientLogin from './pages/PatientLogin';
import PatientRegister from './pages/PatientRegister';
import DoctorLogin from './pages/DoctorLogin';
import DoctorRegister from './pages/DoctorRegister';
import DoctorList from './pages/patients/DoctorList';
import PrivateRoute from './components/PrivateRoute';

// import AdminHome from './pages/AdminHome';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/patientlogin" element={<PatientLogin />} />
        <Route path="/doctorlogin" element={<DoctorLogin/>}/>
        <Route path="/patientregister" element={<PatientRegister />} />
        <Route path="/patienthome" element={<PatientHome />} />
        <Route path="/doctorhome" element={<DoctorHome />} />
        <Route path="/doctorregister" element={<DoctorRegister/>}/>
        <Route path="/doctors" element={<PrivateRoute><DoctorList /></PrivateRoute>} />
        {/* <Route path="/admin" element={<AdminHome />} /> */}
        
      </Routes>
    </Router>
  );
};

export default App;
