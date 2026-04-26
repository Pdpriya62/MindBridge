import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctorSessions, addSessionNotes } from '../../api/doctor.api';

export default function DoctorSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingNotes, setEditingNotes] = useState({});

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const response = await getDoctorSessions();
      if (response.data.success) {
        setSessions(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotes = async (sessionId) => {
    try {
      await addSessionNotes(sessionId, editingNotes[sessionId] || '');
      setEditingNotes({ ...editingNotes, [sessionId]: undefined });
      fetchSessions();
    } catch (err) {
      console.error('Save notes error:', err);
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
      <div className="max-w-5xl mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Session Notes</h1>

        <div className="space-y-4">
          {sessions.map(session => (
            <div key={session.session_id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold">{session.patient_name}</h3>
                  <p className="text-gray-600">{new Date(session.appointment_date).toLocaleDateString()} at {session.start_time}</p>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Session Notes (Private)</label>
                {editingNotes[session.session_id] !== undefined ? (
                  <div>
                    <textarea
                      value={editingNotes[session.session_id]}
                      onChange={(e) => setEditingNotes({ ...editingNotes, [session.session_id]: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      rows="4"
                      placeholder="Add session notes..."
                    />
                    <div className="mt-2 flex gap-2">
                      <button onClick={() => handleSaveNotes(session.appointment_id)} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
                      <button onClick={() => setEditingNotes({ ...editingNotes, [session.session_id]: undefined })} className="bg-gray-100 text-gray-700 px-4 py-2 rounded hover:bg-gray-200">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-gray-700 bg-gray-50 p-3 rounded-md min-h-[60px]">{session.doctor_notes || 'No notes yet'}</p>
                    <button onClick={() => setEditingNotes({ ...editingNotes, [session.session_id]: session.doctor_notes || '' })} className="mt-2 text-blue-600 hover:underline">Edit Notes</button>
                  </div>
                )}
              </div>
            </div>
          ))}
          {sessions.length === 0 && <p className="text-gray-500 text-center py-8">No completed sessions yet</p>}
        </div>
      </div>
    </div>
  );
}