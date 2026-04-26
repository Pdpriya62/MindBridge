import { useEffect, useState } from 'react';
import Navbar from '../../components/Navbar';
import MoodChart from '../../components/MoodChart';
import { getMoods, createMood, getMoodTags, createMoodTag, getMoodTrends } from '../../api/mood.api';

const MOOD_CATEGORIES = ['Happy', 'Sad', 'Anxious', 'Calm', 'Angry', 'Neutral'];

export default function MoodLog() {
  const [moods, setMoods] = useState([]);
  const [trends, setTrends] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [newMood, setNewMood] = useState({ mood_category: 'Neutral', intensity: 5, notes: '', tag_ids: [] });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [moodsRes, trendsRes, tagsRes] = await Promise.all([
        getMoods(),
        getMoodTrends(),
        getMoodTags()
      ]);
      if (moodsRes.data.success) setMoods(moodsRes.data.data);
      if (trendsRes.data.success) setTrends(trendsRes.data.data);
      if (tagsRes.data.success) setTags(tagsRes.data.data);
    } catch (err) {
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createMood(newMood);
      setShowForm(false);
      setNewMood({ mood_category: 'Neutral', intensity: 5, notes: '', tag_ids: [] });
      fetchData();
    } catch (err) {
      console.error('Create mood error:', err);
    }
  };

  const getMoodColor = (category) => {
    const colors = {
      Happy: 'bg-green-100 text-green-800 border-green-300',
      Sad: 'bg-blue-100 text-blue-800 border-blue-300',
      Anxious: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      Calm: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      Angry: 'bg-red-100 text-red-800 border-red-300',
      Neutral: 'bg-gray-100 text-gray-800 border-gray-300'
    };
    return colors[category] || colors.Neutral;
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
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Mood Tracker</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {showForm ? 'Cancel' : 'Log Mood'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow mb-8">
            <h2 className="text-xl font-semibold mb-4">How are you feeling?</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {MOOD_CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewMood({ ...newMood, mood_category: cat })}
                    className={`p-3 rounded-lg border-2 transition ${
                      newMood.mood_category === cat ? getMoodColor(cat) : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Intensity (1-10)</label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newMood.intensity}
                  onChange={(e) => setNewMood({ ...newMood, intensity: parseInt(e.target.value) })}
                  className="w-full"
                />
                <div className="text-center font-semibold">{newMood.intensity}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
                <textarea
                  value={newMood.notes}
                  onChange={(e) => setNewMood({ ...newMood, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tags</label>
                <div className="flex flex-wrap gap-2">
                  {tags.map(tag => (
                    <button
                      key={tag.tag_id}
                      type="button"
                      onClick={() => {
                        const ids = newMood.tag_ids.includes(tag.tag_id)
                          ? newMood.tag_ids.filter(id => id !== tag.tag_id)
                          : [...newMood.tag_ids, tag.tag_id];
                        setNewMood({ ...newMood, tag_ids: ids });
                      }}
                      className={`px-3 py-1 rounded-full text-sm ${
                        newMood.tag_ids.includes(tag.tag_id) ? 'bg-blue-500 text-white' : 'bg-gray-100'
                      }`}
                    >
                      {tag.tag_name}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Save Mood
              </button>
            </form>
          </div>
        )}

        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Mood Trends (Last 30 Days)</h2>
          <MoodChart data={trends} />
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Mood History</h2>
          <div className="space-y-4">
            {moods.length > 0 ? moods.map(mood => (
              <div key={mood.mood_id} className={`p-4 rounded-lg border-2 ${getMoodColor(mood.mood_category)}`}>
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-semibold text-lg">{mood.mood_category}</span>
                    <span className="ml-3">Intensity: {mood.intensity}/10</span>
                    {mood.tags && <span className="ml-3 text-sm opacity-75">Tags: {mood.tags}</span>}
                  </div>
                  <span className="text-sm opacity-75">
                    {new Date(mood.logged_at).toLocaleString()}
                  </span>
                </div>
                {mood.notes && <p className="mt-2 opacity-90">{mood.notes}</p>}
              </div>
            )) : (
              <p className="text-gray-500 text-center py-8">No mood entries yet. Start logging!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}