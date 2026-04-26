import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { getPatientDashboard } from '../../api/patient.api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getPatientDashboard();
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
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Welcome Back</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Next Appointment</h3>
            {data?.nextAppointment ? (
              <div className="mt-2">
                <p className="text-xl font-semibold">{data.nextAppointment.doctor_name}</p>
                <p className="text-gray-600">
                  {new Date(data.nextAppointment.appointment_date).toLocaleDateString()} at {data.nextAppointment.start_time}
                </p>
              </div>
            ) : (
              <p className="text-gray-400 mt-2">No upcoming appointments</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Upcoming Appointments</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{data?.upcomingCount || 0}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Recent Mood</h3>
            {data?.recentMood ? (
              <div className="mt-2">
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  data.recentMood.mood_category === 'Happy' ? 'bg-green-100 text-green-800' :
                  data.recentMood.mood_category === 'Sad' ? 'bg-blue-100 text-blue-800' :
                  data.recentMood.mood_category === 'Anxious' ? 'bg-yellow-100 text-yellow-800' :
                  data.recentMood.mood_category === 'Calm' ? 'bg-emerald-100 text-emerald-800' :
                  data.recentMood.mood_category === 'Angry' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {data.recentMood.mood_category} ({data.recentMood.intensity}/10)
                </span>
              </div>
            ) : (
              <p className="text-gray-400 mt-2">No mood logged</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Recent Journal Entries</h2>
              <Link to="/patient/journal" className="text-blue-600 hover:underline">View All</Link>
            </div>
            {data?.recentJournals?.length > 0 ? (
              <div className="space-y-3">
                {data.recentJournals.map(entry => (
                  <div key={entry.entry_id} className="border-l-4 border-blue-500 pl-4">
                    <h3 className="font-medium">{entry.title || 'Untitled'}</h3>
                    <p className="text-gray-500 text-sm">{new Date(entry.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400">No journal entries yet</p>
            )}
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <Link to="/patient/mood" className="block bg-blue-50 text-blue-700 px-4 py-3 rounded-lg hover:bg-blue-100 transition">
                Log Your Mood
              </Link>
              <Link to="/patient/appointments" className="block bg-green-50 text-green-700 px-4 py-3 rounded-lg hover:bg-green-100 transition">
                Book Appointment
              </Link>
              <Link to="/patient/journal" className="block bg-purple-50 text-purple-700 px-4 py-3 rounded-lg hover:bg-purple-100 transition">
                Write Journal Entry
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}