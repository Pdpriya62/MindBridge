import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getPatientSessions } from '../../api/patient.api';

export default function PatientSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await getPatientSessions();
      if (response.data.success) {
        setSessions(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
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
      <div className="max-w-4xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Sessions</h1>

        {sessions.length > 0 ? (
          <div className="space-y-4">
            {sessions.map(session => (
              <div key={session.session_id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{session.doctor_name}</h3>
                    <p className="text-gray-600">{session.specialization}</p>
                    <p className="text-gray-500 mt-2">
                      {new Date(session.appointment_date).toLocaleDateString()} at {session.start_time}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <p className="text-sm text-gray-500">Session completed successfully</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-lg shadow text-center">
            <p className="text-gray-500">No sessions yet. Complete an appointment to see your session history here.</p>
            <a href="/patient/appointments" className="inline-block mt-4 text-blue-600 hover:underline">View Appointments</a>
          </div>
        )}
      </div>
    </div>
  );
}