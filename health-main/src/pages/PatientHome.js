import React, { useState, useRef, useEffect } from 'react';
import '../styles/PatientHome.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Link } from 'react-router-dom';
import {
  faSearch,
  faUser,
  faCalendarAlt,
  faHeart,
  faMapMarkerAlt,
  faEnvelope,
  faBell,
  faAmbulance,
  faChevronRight,
  faChevronLeft,
  faStar,
  faPhoneAlt,
  faClipboardList,
  faFileAlt,
  faStethoscope,
  faFileMedical,
  faHospital
} from '@fortawesome/free-solid-svg-icons';

import { useNavigate } from 'react-router-dom';

// Health tips data
const healthTipsData = [ { tip: 'Stay Hydrated: Drink at least 8 glasses of water daily to maintain optimal body functions and energy levels.', image: 'https://thumbs.dreamstime.com/b/celebrate-world-water-day-clean-drop-fresh-blue-ripples-saving-environment-embracing-ecology-featuring-nasa-349203350.jpg' }, 
  { tip: 'Exercise Regularly: Aim for at least 30 minutes of physical activity each day to improve cardiovascular health and boost mood.', image: 'https://media-cldnry.s-nbcnews.com/image/upload/newscms/2015_18/512061/exercise-outside-woman-stock-today-150427-tease.jpg' },
   { tip: 'Eat Healthy: Include plenty of fruits, vegetables, and whole grains in your diet for essential nutrients and better digestion.', image: 'https://media.istockphoto.com/id/1409236261/photo/healthy-food-healthy-eating-background-fruit-vegetable-berry-vegetarian-eating-superfood.jpg?s=612x612&w=0&k=20&c=kYZKgwsQbH_Hscl3mPRKkus0h1OPuL0TcXxZcO2Zdj0=' },
    { tip: 'Get Enough Sleep: Aim for 7-8 hours of quality sleep each night to support immune function and mental clarity.', image: 'https://www.cdc.gov/sleep/media/images/Sleep-WomanPeacefullySleeping-1217582444.jpg' },
     { tip: 'Manage Stress: Practice relaxation techniques like meditation or yoga to reduce stress and improve overall wellbeing.', image: 'https://ananda.ai/wp-content/uploads/2022/10/vlog-60-1024x536.jpg' }, 
     { tip: 'Limit Screen Time: Take regular breaks from digital devices to reduce eye strain and improve sleep quality.', image: 'https://bia.ca/wp-content/uploads/2017/05/61076975_m-Mindfulness.jpg' }, 
     { tip: 'Practice Mindfulness: Take a few minutes each day to practice mindfulness techniques to improve mental health.', image: 'https://www.wellmark.com/-/media/sites/blue-magazine/2019-content-marketing/june-publish/full_screentime_info.png?sc_lang=en&hash=3109294B48BE325935F6B079FA68F23D' } ];

const PatientHome = () => {
  const [search, setSearch] = useState('');
  const [tipIndex, setTipIndex] = useState(0);
  const [showProfile, setShowProfile] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [appointmentData, setAppointmentData] = useState({
    doctor: '',
    date: '',
    time: '',
    reason: ''
  });
  const [nextAppointments, setNextAppointments] = useState([]);

  useEffect(() => {
    const savedAppointments = JSON.parse(localStorage.getItem('appointments')) || [];
    setNextAppointments(savedAppointments);
  
    const interval = setInterval(() => {
      setTipIndex((prevIndex) => (prevIndex + 1) % healthTipsData.length);
    }, 5000);
  
    return () => clearInterval(interval);
  }, []);
  
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setSuccessMessage(`Searching for doctors related to "${search}"`);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleBooking = (e) => {
    e.preventDefault();
    if (appointmentData.doctor && appointmentData.date && appointmentData.time) {
      const updatedAppointments = [...nextAppointments, appointmentData];
      setNextAppointments(updatedAppointments);
      localStorage.setItem('appointments', JSON.stringify(updatedAppointments));
  
      setSuccessMessage(`Appointment booked with ${appointmentData.doctor} on ${appointmentData.date} at ${appointmentData.time}`);
      setAppointmentData({ doctor: '', date: '', time: '', reason: '' });
      setTimeout(() => setSuccessMessage(''), 4000);
    }
  };
  
  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSuccessMessage('Your message has been sent! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  const handleProfileClick = () => {
    setShowProfile(!showProfile);
  };

  const handleEmergency = () => {
    setSuccessMessage('Emergency services contacted! Help is on the way.');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleInputChange = (e, formType) => {
    const { name, value } = e.target;
    
    if (formType === 'contact') {
      setFormData({
        ...formData,
        [name]: value
      });
    } else if (formType === 'appointment') {
      setAppointmentData({
        ...appointmentData,
        [name]: value
      });
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTipIndex((prevIndex) => (prevIndex + 1) % healthTipsData.length);
    }, 5000); // Change tip every 5 seconds

    return () => clearInterval(interval); // Clear interval on unmount
  }, []);

  // Get today's date for min attribute in date input
  const today = new Date().toISOString().split('T')[0];

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  const user = JSON.parse(localStorage.getItem('user'));
  
  const navigate = useNavigate();

  return (
    <div className="patient-container">
      {successMessage && (
        <div className="success-message">
          <p>{successMessage}</p>
        </div>
      )}
      
      <header className="patient-header">
        <h1><FontAwesomeIcon icon={faHospital} /> HealthConnect Patient Portal</h1>
        <div className="profile-icon" onClick={handleProfileClick}>
          <FontAwesomeIcon icon={faUser} size="lg" />
        </div>
        {showProfile && (
          <div className="profile-details">
            <h2><FontAwesomeIcon icon={faUser} /> Your Profile</h2>
            <p>Name: {user?.name}</p>
            <p>Email: {user?.email}</p>

            <p><strong>Age:</strong> 30</p>
            <p><strong>Phone:</strong> (123) 456-7890</p>
            <p><strong>Blood Type:</strong> O+</p>
            <button><FontAwesomeIcon icon={faFileAlt} /> Edit Profile</button>
            <button><FontAwesomeIcon icon={faFileMedical} /> Medical Records</button>
            <Link 
              to="/" 
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition duration-300"
            >
              Logout
            </Link>
          </div>
        )}
      </header>

      <main className="patient-main">
        <section className="upcoming-appointments-section">
          <h2><FontAwesomeIcon icon={faCalendarAlt} /> Your Upcoming Appointments</h2>
          {nextAppointments.length > 0 ? (
            <div className="appointments-list">
              {nextAppointments.map((apt, index) => (
                <div key={index} className="appointment-card">
                  <div className="appointment-icon">
                    <FontAwesomeIcon icon={faStethoscope} />
                  </div>
                  <div className="appointment-details">
                    <h3>{apt.doctor}</h3>
                    <p><FontAwesomeIcon icon={faCalendarAlt} /> {formatDate(apt.date)} at {apt.time}</p>
                    <p><FontAwesomeIcon icon={faClipboardList} /> {apt.reason}</p>
                  </div>
                  <div className="appointment-actions">
                    <button className="reschedule-btn">Reschedule</button>
                    <button className="cancel-btn">Cancel</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-appointments">You have no upcoming appointments scheduled.</p>
          )}
        </section>

        <section className="find-doctor-section">
          <h2><FontAwesomeIcon icon={faSearch} /> Find a Doctor</h2>
          <button onClick={() => navigate('/doctors')}>View All Doctors</button>
        </section>
        
        <section className="booking-section">
          <h2><FontAwesomeIcon icon={faCalendarAlt} /> Book an Appointment</h2>
          <form onSubmit={handleBooking} className="booking-form">
            <div className="form-group">
              <label htmlFor="doctor">Doctor:</label>
              <select 
                id="doctor" 
                name="doctor" 
                value={appointmentData.doctor}
                onChange={(e) => handleInputChange(e, 'appointment')}
                required
              >
                <option value="">Select a doctor</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="date">Date:</label>
              <input 
                type="date" 
                id="date" 
                name="date"
                min={today}
                value={appointmentData.date}
                onChange={(e) => handleInputChange(e, 'appointment')}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="time">Time:</label>
              <input 
                type="time" 
                id="time" 
                name="time"
                value={appointmentData.time}
                onChange={(e) => handleInputChange(e, 'appointment')}
                required 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="reason">Reason for Visit:</label>
              <textarea 
                id="reason" 
                name="reason"
                placeholder="Briefly describe your symptoms or reason for visit"
                value={appointmentData.reason}
                onChange={(e) => handleInputChange(e, 'appointment')}
              ></textarea>
            </div>
            
            <button type="submit"><FontAwesomeIcon icon={faCalendarAlt} /> Book Appointment</button>
          </form>
        </section>

        <section className="health-tips-section">
          <h2><FontAwesomeIcon icon={faHeart} /> Health Tips & Wellness</h2>
          <div className="health-tip">
            <img src={healthTipsData[tipIndex].image} alt="Health Tip" className="health-tip-image" />
            <p className="health-tip-text">{healthTipsData[tipIndex].tip}</p>
          </div>
          <div className="tip-navigation">
            <button onClick={() => setTipIndex((tipIndex - 1 + healthTipsData.length) % healthTipsData.length)}>
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
            <span>{tipIndex + 1} of {healthTipsData.length}</span>
            <button onClick={() => setTipIndex((tipIndex + 1) % healthTipsData.length)}>
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          </div>
        </section>

        <section className="emergency-section">
          <h2><FontAwesomeIcon icon={faAmbulance} /> Emergency Services</h2>
          <div className="emergency-info">
            <p>For medical emergencies, please call emergency services immediately or use our emergency request button below.</p>
            <button onClick={handleEmergency}>
              <FontAwesomeIcon icon={faAmbulance} /> Request Emergency Services
            </button>
            <div className="emergency-contacts">
              <p><strong>Emergency Hotline:</strong> 911</p>
              <p><strong>24/7 Nurse Line:</strong> (800) 555-1234</p>
              <p><strong>Poison Control:</strong> (800) 222-1222</p>
              <p><strong>Mental Health Crisis Line:</strong> (988)</p>
            </div>
            <div className="emergency-tips">
              <h3>Emergency Preparedness Tips</h3>
              <ul>
                <li>Keep important medical information easily accessible</li>
                <li>Know the location of your nearest emergency room</li>
                <li>Always keep emergency contacts updated in your profile</li>
                <li>If experiencing chest pain, difficulty breathing, or severe bleeding, call 911 immediately</li>
              </ul>
              <div className="nearest-facilities">
                <h3>Nearest Emergency Facilities</h3>
                <div className="facility-card">
                  <FontAwesomeIcon icon={faHospital} />
                  <div className="facility-info">
                    <h4>Central Hospital Emergency Room</h4>
                    <p><FontAwesomeIcon icon={faMapMarkerAlt} /> 123 Medical Center Drive (2.3 miles)</p>
                    <p><FontAwesomeIcon icon={faPhoneAlt} /> (555) 123-4567</p>
                    <p>Average wait time: 25 min</p>
                  </div>
                </div>
                <div className="facility-card">
                  <FontAwesomeIcon icon={faHospital} />
                  <div className="facility-info">
                    <h4>Westside Urgent Care</h4>
                    <p><FontAwesomeIcon icon={faMapMarkerAlt} /> 456 Health Parkway (3.8 miles)</p>
                    <p><FontAwesomeIcon icon={faPhoneAlt} /> (555) 987-6543</p>
                    <p>Average wait time: 15 min</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default PatientHome;
