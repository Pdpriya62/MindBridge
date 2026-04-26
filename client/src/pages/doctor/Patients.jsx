import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctorPatients, getPatientMood } from '../../api/doctor.api';

export default function DoctorPatients() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientMoods, setPatientMoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    if (selectedPatient) {
      fetchPatientMoods(selectedPatient.patient_id);
    }
  }, [selectedPatient]);

  const fetchPatients = async () => {
    try {
      const response = await getDoctorPatients();
      if (response.data.success) {
        setPatients(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatientMoods = async (patientId) => {
    try {
      const response = await getPatientMood(patientId);
      if (response.data.success) {
        setPatientMoods(response.data.data);
      }
    } catch (err) {
      console.error('Fetch mood error:', err);
    }
  };

  const getMoodColor = (category) => {
    const colors = {
      Happy: 'bg-green-100 text-green-800',
      Sad: 'bg-blue-100 text-blue-800',
      Anxious: 'bg-yellow-100 text-yellow-800',
      Calm: 'bg-emerald-100 text-emerald-800',
      Angry: 'bg-red-100 text-red-800',
      Neutral: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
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
        <h1 className="text-3xl font-bold text-gray-800 mb-8">My Patients</h1>

        {!selectedPatient ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {patients.map(patient => (
              <div key={patient.patient_id} className="bg-white p-6 rounded-lg shadow cursor-pointer hover:shadow-md" onClick={() => setSelectedPatient(patient)}>
                <h3 className="text-lg font-semibold">{patient.full_name}</h3>
                <p className="text-gray-600">{patient.email}</p>
                <p className="text-gray-500 text-sm mt-2">Gender: {patient.gender || 'Not specified'}</p>
              </div>
            ))}
            {patients.length === 0 && <p className="text-gray-500">No patients yet</p>}
          </div>
        ) : (
          <div>
            <button onClick={() => setSelectedPatient(null)} className="mb-4 text-blue-600 hover:underline">← Back to patients</button>
            <div className="bg-white p-6 rounded-lg shadow mb-6">
              <h2 className="text-xl font-semibold mb-2">{selectedPatient.full_name}</h2>
              <p className="text-gray-600">{selectedPatient.email}</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold mb-4">Mood History</h3>
              {patientMoods.length > 0 ? (
                <div className="space-y-3">
                  {patientMoods.map(mood => (
                    <div key={mood.mood_id} className={`p-3 rounded-lg ${getMoodColor(mood.mood_category)}`}>
                      <div className="flex justify-between">
                        <span className="font-medium">{mood.mood_category}</span>
                        <span>Intensity: {mood.intensity}/10</span>
                      </div>
                      <p className="text-sm mt-1">{new Date(mood.logged_at).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No mood data available</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}