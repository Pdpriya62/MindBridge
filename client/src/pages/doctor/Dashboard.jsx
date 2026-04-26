import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctorDashboard } from '../../api/doctor.api';

export default function DoctorDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getDoctorDashboard();
        if (response.data.success) {
          setData(response.data.data);
        }
      } catch (err) {
        console.error('Dashboard error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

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
      <div className="max-w-7xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Doctor Dashboard</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Today's Appointments</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{data?.todayAppointments?.length || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Upcoming</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{data?.upcomingCount || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Completed Sessions</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">{data?.completedCount || 0}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Today's Schedule</h2>
          {data?.todayAppointments?.length > 0 ? (
            <div className="space-y-4">
              {data.todayAppointments.map(apt => (
                <div key={apt.appointment_id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium">{apt.patient_name}</p>
                    <p className="text-gray-500">{apt.start_time} - {apt.end_time}</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">{apt.status}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No appointments scheduled for today</p>
          )}
        </div>
      </div>
    </div>
  );
}