import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function PriceChart({ data, height = 300 }) {
  // Generate sample 24h data if not provided
  const chartData = data || generateSampleData();

  return (
    <div className="bg-white rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-700 mb-4">Price History (24h)</h3>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => value}
            stroke="#9ca3af"
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 12 }}
            tickFormatter={(value) => `${value}%`}
            stroke="#9ca3af"
          />
          <Tooltip
            formatter={(value) => [`${value.toFixed(1)}%`, 'Yes Price']}
            labelFormatter={(label) => `Time: ${label}`}
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#0ea5e9"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function generateSampleData() {
  const data = [];
  let price = 50 + Math.random() * 30;

  for (let i = 24; i >= 0; i--) {
    const hour = new Date();
    hour.setHours(hour.getHours() - i);
    const timeStr = hour.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

    // Random walk
    price = Math.max(5, Math.min(95, price + (Math.random() - 0.5) * 5));

    data.push({
      time: timeStr,
      price: price,
    });
  }

  return data;
}

export default PriceChart;
