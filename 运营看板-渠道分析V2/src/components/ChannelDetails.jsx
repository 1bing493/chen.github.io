import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function ChannelDetails({ timeSeriesData, selectedChannel, onChannelSelect }) {
  const [metric, setMetric] = useState('visitors')

  const channelData = timeSeriesData.filter(item => item.channel === selectedChannel)

  const getMetricLabel = (metric) => {
    switch (metric) {
      case 'visitors': return '访客量'
      case 'registrations': return '注册量'
      case 'payments': return '付费量'
      case 'arpu': return 'ARPU值'
      default: return metric
    }
  }

  return (
    <div className="channel-details">
      <h2>渠道详情</h2>
      <div className="channel-selector">
        <label>选择渠道：</label>
        <select 
          value={selectedChannel} 
          onChange={(e) => onChannelSelect(e.target.value)}
        >
          <option value="抖音">抖音</option>
          <option value="微信公众号">微信公众号</option>
          <option value="微信视频号">微信视频号</option>
        </select>
      </div>
      <div className="channel-selector">
        <label>选择指标：</label>
        <select 
          value={metric} 
          onChange={(e) => setMetric(e.target.value)}
        >
          <option value="visitors">访客量</option>
          <option value="registrations">注册量</option>
          <option value="payments">付费量</option>
          <option value="arpu">ARPU值</option>
        </select>
      </div>
      <div className="chart-container">
        <div className="chart-title">{selectedChannel} - {getMetricLabel(metric)}趋势</div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey={metric} 
              stroke="#8884d8" 
              activeDot={{ r: 8 }} 
              name={getMetricLabel(metric)}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChannelDetails