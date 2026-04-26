import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import { getJournalEntries, createJournalEntry, updateJournalEntry, deleteJournalEntry } from '../../api/journal.api';

export default function Journal() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', body: '' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const response = await getJournalEntries();
      if (response.data.success) {
        setEntries(response.data.data);
      }
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateJournalEntry(editingId, formData);
      } else {
        await createJournalEntry(formData);
      }
      setShowForm(false);
      setEditingId(null);
      setFormData({ title: '', body: '' });
      fetchEntries();
    } catch (err) {
      console.error('Save error:', err);
    }
  };

  const handleEdit = (entry) => {
    setFormData({ title: entry.title, body: entry.body });
    setEditingId(entry.entry_id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await deleteJournalEntry(id);
        fetchEntries();
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    entry.body.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1 className="text-3xl font-bold text-gray-800">My Journal</h1>
          <button
            onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ title: '', body: '' }); }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? 'Cancel' : 'New Entry'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Entry' : 'New Journal Entry'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Give your entry a title..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea
                  value={formData.body}
                  onChange={(e) => setFormData({ ...formData, body: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="8"
                  placeholder="Write your thoughts..."
                  required
                />
              </div>
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                {editingId ? 'Update' : 'Save'}
              </button>
            </form>
          </div>
        )}

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search journal entries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-4">
          {filteredEntries.length > 0 ? filteredEntries.map(entry => (
            <div key={entry.entry_id} className="bg-white p-6 rounded-lg shadow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-semibold text-gray-800">{entry.title || 'Untitled'}</h3>
                <div className="flex space-x-2">
                  <button onClick={() => handleEdit(entry)} className="text-blue-600 hover:underline text-sm">Edit</button>
                  <button onClick={() => handleDelete(entry.entry_id)} className="text-red-600 hover:underline text-sm">Delete</button>
                </div>
              </div>
              <p className="text-gray-600 whitespace-pre-wrap mb-4">{entry.body}</p>
              <div className="text-sm text-gray-400">
                {new Date(entry.created_at).toLocaleString()}
                {entry.updated_at !== entry.created_at && ` (edited ${new Date(entry.updated_at).toLocaleString()})`}
              </div>
            </div>
          )) : (
            <p className="text-gray-500 text-center py-8">No journal entries yet. Start writing!</p>
          )}
        </div>
      </div>
    </div>
  );
}