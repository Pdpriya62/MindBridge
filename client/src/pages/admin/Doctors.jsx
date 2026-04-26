import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getAdminDoctors, approveDoctor, updateDoctor } from '../../api/admin.api';

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ specialization: '', bio: '' });

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const response = await getAdminDoctors();
      if (response.data.success) {
        setDoctors(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await approveDoctor(id);
      fetchDoctors();
    } catch (err) {
      console.error('Approve error:', err);
    }
  };

  const handleEdit = (doctor) => {
    setEditingId(doctor.doctor_id);
    setEditForm({ specialization: doctor.specialization, bio: doctor.bio });
  };

  const handleSave = async (id) => {
    try {
      await updateDoctor(id, editForm);
      setEditingId(null);
      fetchDoctors();
    } catch (err) {
      console.error('Update error:', err);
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
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Doctor Management</h1>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Specialization</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {doctors.map(doctor => (
                <tr key={doctor.doctor_id}>
                  <td className="px-6 py-4 font-medium">{doctor.full_name}</td>
                  <td className="px-6 py-4">
                    {editingId === doctor.doctor_id ? (
                      <input type="text" value={editForm.specialization} onChange={(e) => setEditForm({ ...editForm, specialization: e.target.value })} className="px-2 py-1 border rounded" />
                    ) : (
                      doctor.specialization
                    )}
                  </td>
                  <td className="px-6 py-4">{doctor.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${doctor.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {doctor.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      {!doctor.approved && (
                        <button onClick={() => handleApprove(doctor.doctor_id)} className="bg-green-100 text-green-700 px-3 py-1 rounded text-sm hover:bg-green-200">
                          Approve
                        </button>
                      )}
                      {editingId === doctor.doctor_id ? (
                        <>
                          <button onClick={() => handleSave(doctor.doctor_id)} className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm hover:bg-blue-200">Save</button>
                          <button onClick={() => setEditingId(null)} className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-200">Cancel</button>
                        </>
                      ) : (
                        <button onClick={() => handleEdit(doctor)} className="text-blue-600 hover:underline text-sm">Edit</button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}