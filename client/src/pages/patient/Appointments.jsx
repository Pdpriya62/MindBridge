import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getPatientAppointments, cancelAppointment } from '../../api/patient.api';

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState({ upcoming: [], past: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await getPatientAppointments();
      if (response.data.success) {
        setAppointments(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await cancelAppointment(id);
        fetchAppointments();
      } catch (err) {
        console.error('Cancel error:', err);
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      upcoming: 'bg-blue-100 text-blue-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
      no_show: 'bg-gray-100 text-gray-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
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
      <div className="max-w-4xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Appointments</h1>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
            <a href="/patient/doctors" className="text-blue-600 hover:underline">Book New</a>
          </div>
          {appointments.upcoming.length > 0 ? (
            <div className="space-y-4">
              {appointments.upcoming.map(apt => (
                <div key={apt.appointment_id} className="bg-white p-6 rounded-lg shadow flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold">{apt.doctor_name}</h3>
                    <p className="text-gray-600">{apt.specialization}</p>
                    <p className="text-gray-500 mt-1">
                      {new Date(apt.appointment_date).toLocaleDateString()} at {apt.start_time}
                    </p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </div>
                  <button
                    onClick={() => handleCancel(apt.appointment_id)}
                    className="bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition"
                  >
                    Cancel
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 bg-white p-6 rounded-lg shadow">No upcoming appointments. Book one now!</p>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Past Appointments</h2>
          {appointments.past.length > 0 ? (
            <div className="space-y-4">
              {appointments.past.map(apt => (
                <div key={apt.appointment_id} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold">{apt.doctor_name}</h3>
                      <p className="text-gray-600">{apt.specialization}</p>
                      <p className="text-gray-500 mt-1">
                        {new Date(apt.appointment_date).toLocaleDateString()} at {apt.start_time}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 bg-white p-6 rounded-lg shadow">No past appointments</p>
          )}
        </div>
      </div>
    </div>
  );
}