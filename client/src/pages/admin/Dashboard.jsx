import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getAdminStats } from '../../api/admin.api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAdminStats();
        if (response.data.success) {
          setStats(response.data.data);
        }
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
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
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Patients</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats?.total_patients || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Doctors</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats?.total_doctors || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Appointments</h3>
            <p className="text-3xl font-bold text-purple-600 mt-2">{stats?.total_appointments || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Completed Sessions</h3>
            <p className="text-3xl font-bold text-emerald-600 mt-2">{stats?.completed_sessions || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Mood Logs</h3>
            <p className="text-3xl font-bold text-orange-600 mt-2">{stats?.total_mood_logs || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-500 text-sm font-medium">Journal Entries</h3>
            <p className="text-3xl font-bold text-pink-600 mt-2">{stats?.total_journal_entries || 0}</p>
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Platform Overview</h2>
          <p className="text-gray-600">Welcome to the MindBridge admin panel. Use the navigation to manage users and doctors.</p>
        </div>
      </div>
    </div>
  );
}