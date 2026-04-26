import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const moodColors = {
  Happy: '#22c55e',
  Sad: '#3b82f6',
  Anxious: '#f59e0b',
  Calm: '#10b981',
  Angry: '#ef4444',
  Neutral: '#6b7280'
};

export default function MoodChart({ data }) {
  if (!data || data.length === 0) {
    return <p className="text-gray-500 text-center py-8">No mood data available</p>;
  }

  const dates = [...new Set(data.map(d => d.log_date))];
  const categories = [...new Set(data.map(d => d.mood_category))];

  const chartData = dates.map(date => {
    const point = { date };
    categories.forEach(cat => {
      const entry = data.find(d => d.log_date === date && d.mood_category === cat);
      point[cat] = entry ? entry.avg_intensity : null;
    });
    return point;
  });

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis domain={[1, 10]} />
        <Tooltip />
        <Legend />
        {categories.map(cat => (
          <Line
            key={cat}
            type="monotone"
            dataKey={cat}
            stroke={moodColors[cat] || '#6b7280'}
            strokeWidth={2}
            connectNulls
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}