import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctorAppointments, updateAppointmentStatus } from '../../api/doctor.api';

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await getDoctorAppointments();
      if (response.data.success) {
        setAppointments(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      fetchAppointments();
    } catch (err) {
      console.error('Update error:', err);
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
      <div className="max-w-5xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Appointments</h1>

        <div className="space-y-4">
          {appointments.map(apt => (
            <div key={apt.appointment_id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{apt.patient_name}</h3>
                  <p className="text-gray-600">{new Date(apt.appointment_date).toLocaleDateString()} at {apt.start_time}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(apt.status)}`}>{apt.status}</span>
              </div>
              {apt.status === 'upcoming' && (
                <div className="mt-4 flex gap-2">
                  <button onClick={() => handleStatusChange(apt.appointment_id, 'completed')} className="bg-green-100 text-green-700 px-4 py-2 rounded hover:bg-green-200">Mark Complete</button>
                  <button onClick={() => handleStatusChange(apt.appointment_id, 'no_show')} className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200">No Show</button>
                  <button onClick={() => handleStatusChange(apt.appointment_id, 'cancelled')} className="bg-red-100 text-red-700 px-4 py-2 rounded hover:bg-red-200">Cancel</button>
                </div>
              )}
            </div>
          ))}
          {appointments.length === 0 && <p className="text-gray-500 text-center py-8">No appointments</p>}
        </div>
      </div>
    </div>
  );
}