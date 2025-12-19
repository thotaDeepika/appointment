import React, { useState, useEffect } from 'react';
import { getDoctors } from '../../services/api';

const DoctorList = () => {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const response = await getDoctors();
                if (response.data.success) {
                    setDoctors(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching doctors:', error);
            }
        };

        fetchDoctors();
    }, []);

    return (
        <div className="p-4">
            <h2 className="text-xl mb-4">Doctors</h2>
            {doctors.map((doc) => (
                <div key={doc._id} className="border p-2 mb-2">
                    <h3 className="font-bold">{doc.name}</h3>
                    <p>Specialization: {doc.specialization}</p>
                    <button className="bg-green-500 text-white px-2 py-1 mt-2">Book Appointment</button>
                </div>
            ))}
        </div>
    );
};

export default DoctorList;
