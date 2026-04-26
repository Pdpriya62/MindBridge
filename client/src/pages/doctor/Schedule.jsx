import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getDoctorSchedule, addScheduleSlot, deleteScheduleSlot } from '../../api/doctor.api';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export default function DoctorSchedule() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newSlot, setNewSlot] = useState({ day_of_week: 'Monday', start_time: '09:00', end_time: '09:50' });

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await getDoctorSchedule();
      if (response.data.success) {
        setSchedule(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await addScheduleSlot(newSlot);
      setShowForm(false);
      setNewSlot({ day_of_week: 'Monday', start_time: '09:00', end_time: '09:50' });
      fetchSchedule();
    } catch (err) {
      console.error('Add error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this slot?')) {
      try {
        await deleteScheduleSlot(id);
        fetchSchedule();
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const groupedSchedule = DAYS.map(day => ({
    day,
    slots: schedule.filter(s => s.day_of_week === day)
  })).filter(g => g.slots.length > 0);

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
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Schedule</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            {showForm ? 'Cancel' : 'Add Slot'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h2 className="text-xl font-semibold mb-4">Add Availability Slot</h2>
            <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Day</label>
                <select value={newSlot.day_of_week} onChange={(e) => setNewSlot({ ...newSlot, day_of_week: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md">
                  {DAYS.map(day => <option key={day} value={day}>{day}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input type="time" value={newSlot.start_time} onChange={(e) => setNewSlot({ ...newSlot, start_time: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input type="time" value={newSlot.end_time} onChange={(e) => setNewSlot({ ...newSlot, end_time: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-md" />
              </div>
              <button type="submit" className="md:col-span-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">Add Slot</button>
            </form>
          </div>
        )}

        <div className="space-y-6">
          {groupedSchedule.map(group => (
            <div key={group.day} className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">{group.day}</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {group.slots.map(slot => (
                  <div key={slot.availability_id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                    <span>{slot.start_time} - {slot.end_time}</span>
                    <button onClick={() => handleDelete(slot.availability_id)} className="text-red-600 hover:text-red-800">×</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          {groupedSchedule.length === 0 && <p className="text-gray-500 text-center py-8">No availability set. Add your first slot!</p>}
        </div>
      </div>
    </div>
  );
}