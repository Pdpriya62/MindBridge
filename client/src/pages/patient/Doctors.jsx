import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctors, getDoctorSlots } from '../../api/doctorDirectory.api';
import { bookAppointment } from '../../api/patient.api';

export default function PatientDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableSlots, setAvailableSlots] = useState([]);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchDoctors();
  }, []);

  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      fetchSlots();
    }
  }, [selectedDoctor, selectedDate]);

  const fetchDoctors = async () => {
    try {
      const response = await getDoctors();
      if (response.data.success) {
        setDoctors(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSlots = async () => {
    try {
      const response = await getDoctorSlots(selectedDoctor.doctor_id, selectedDate);
      if (response.data.success) {
        setAvailableSlots(response.data.data);
      }
    } catch (err) {
      console.error('Fetch slots error:', err);
    }
  };

  const handleBook = async (slot) => {
    setBooking(true);
    try {
      await bookAppointment({
        doctor_id: selectedDoctor.doctor_id,
        appointment_date: selectedDate,
        start_time: slot.start_time,
        end_time: slot.end_time
      });
      alert('Appointment booked successfully!');
      setSelectedDoctor(null);
      setSelectedDate('');
      setAvailableSlots([]);
    } catch (err) {
      console.error('Book error:', err);
      alert(err.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Doctors</h1>

        {!selectedDoctor ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctors.map(doctor => (
              <div key={doctor.doctor_id} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-xl font-semibold">{doctor.full_name}</h3>
                <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                <p className="text-gray-600 mt-2">{doctor.bio}</p>
                <p className="text-gray-500 text-sm mt-2">{doctor.email}</p>
                <button
                  onClick={() => setSelectedDoctor(doctor)}
                  className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Book Appointment
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-lg shadow">
            <button onClick={() => { setSelectedDoctor(null); setSelectedDate(''); }} className="mb-4 text-blue-600 hover:underline">
              ← Back to doctors
            </button>
            <h2 className="text-xl font-semibold mb-4">Book with {selectedDoctor.full_name}</h2>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {selectedDate && (
              <div>
                <h3 className="font-medium mb-2">Available Slots</h3>
                {availableSlots.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {availableSlots.map(slot => (
                      <button
                        key={slot.availability_id}
                        onClick={() => handleBook(slot)}
                        disabled={booking}
                        className="bg-green-100 text-green-800 px-4 py-2 rounded-lg hover:bg-green-200 transition disabled:opacity-50"
                      >
                        {slot.start_time} - {slot.end_time}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No available slots for this date</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}