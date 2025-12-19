import React, { useState } from 'react';
import "../styles/RegisterStyles.css";
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';

const DoctorRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      setLoading(true);
      const response = await registerUser({
        ...formData,
        role: 'doctor'
      });

      if (response.data.success) {
        alert('Registration successful! Please login.');
        navigate('/doctorlogin');
      } else {
        setError(response.data.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      if (error.response) {
        if (error.response.status === 409) {
          setError('Email already exists. Please use a different email or try logging in');
        } else {
          setError(error.response.data.message || 'Server error: ' + error.response.status);
        }
      } else if (error.request) {
        setError('No response from server. Check your network connection and server status.');
      } else {
        setError('Error: ' + error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="card p-4">
        <h1 className="text-center">Doctor Register Form</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <div className="form-group mb-3">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-control"
            disabled={loading}
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="form-control"
            disabled={loading}
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="form-control"
            disabled={loading}
          />
        </div>

        <div className="form-group mb-3">
          <label htmlFor="specialization">Specialization</label>
          <input
            id="specialization"
            name="specialization"
            type="text"
            value={formData.specialization}
            onChange={handleChange}
            required
            className="form-control"
            disabled={loading}
          />
        </div>

        <Link to="/doctorlogin" className="ms-2">Already user login here</Link>
        <br />
        <button 
          className="btn btn-primary" 
          type="submit"
          disabled={loading}
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default DoctorRegister;
