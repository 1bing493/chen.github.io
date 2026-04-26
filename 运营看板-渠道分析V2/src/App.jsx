import { useState, useEffect } from 'react'
import ChannelStats from './components/ChannelStats.jsx'
import ChannelDetails from './components/ChannelDetails.jsx'
import DataUpload from './components/DataUpload.jsx'
import { mockChannelData, mockTimeSeriesData } from './data/mockData.js'

function App() {
  const [rawData, setRawData] = useState([])
  const [channelData, setChannelData] = useState(mockChannelData)
  const [timeSeriesData, setTimeSeriesData] = useState(mockTimeSeriesData)
  const [selectedChannel, setSelectedChannel] = useState('抖音')
  const [dateRange, setDateRange] = useState({
    start: '2024-01-01',
    end: '2024-01-07'
  })

  const processRawData = (data) => {
    // 按日期和渠道分组处理数据
    const processedData = []
    const channelMap = new Map()
    
    // 按日期和渠道分组
    data.forEach(item => {
      const key = `${item.date}-${item.channel}`
      if (!channelMap.has(key)) {
        channelMap.set(key, {
          date: item.date,
          channel: item.channel,
          visitors: 0,
          registrations: 0,
          payments: 0,
          revenue: 0
        })
      }
      
      const entry = channelMap.get(key)
      entry.visitors += 1
      if (item.isRegistered === '1' || item.isRegistered === 'true') {
        entry.registrations += 1
      }
      if (item.isPaid === '1' || item.isPaid === 'true') {
        entry.payments += 1
        entry.revenue += parseFloat(item.paymentAmount || 0)
      }
    })
    
    // 转换为数组并计算指标
    channelMap.forEach(entry => {
      entry.registrationRate = entry.visitors > 0 ? entry.registrations / entry.visitors : 0
      entry.paymentRate = entry.visitors > 0 ? entry.payments / entry.visitors : 0
      entry.arpu = entry.visitors > 0 ? entry.revenue / entry.visitors : 0
      processedData.push(entry)
    })
    
    return processedData
  }

  const aggregateChannelData = (processedData) => {
    const channelAggregate = new Map()
    
    processedData.forEach(item => {
      if (!channelAggregate.has(item.channel)) {
        channelAggregate.set(item.channel, {
          channel: item.channel,
          visitors: 0,
          registrations: 0,
          payments: 0,
          revenue: 0
        })
      }
      
      const entry = channelAggregate.get(item.channel)
      entry.visitors += item.visitors
      entry.registrations += item.registrations
      entry.payments += item.payments
      entry.revenue += item.revenue || 0
    })
    
    const result = []
    channelAggregate.forEach(entry => {
      entry.registrationRate = entry.visitors > 0 ? entry.registrations / entry.visitors : 0
      entry.paymentRate = entry.visitors > 0 ? entry.payments / entry.visitors : 0
      entry.arpu = entry.visitors > 0 ? entry.revenue / entry.visitors : 0
      result.push(entry)
    })
    
    return result
  }

  const filterDataByDateRange = (data) => {
    return data.filter(item => {
      return item.date >= dateRange.start && item.date <= dateRange.end
    })
  }

  const handleDataUpload = (newData) => {
    setRawData(newData)
  }

  useEffect(() => {
    if (rawData.length > 0) {
      const processedData = processRawData(rawData)
      const filteredData = filterDataByDateRange(processedData)
      const aggregatedData = aggregateChannelData(filteredData)
      setTimeSeriesData(filteredData)
      setChannelData(aggregatedData)
    }
  }, [rawData, dateRange])

  return (
    <div className="app">
      <h1>渠道分析运营看板</h1>
      <DataUpload onDataUpload={handleDataUpload} />
      <div className="date-range-selector">
        <h3>时间范围选择</h3>
        <div className="date-inputs">
          <div>
            <label>开始日期：</label>
            <input 
              type="date" 
              value={dateRange.start} 
              onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
            />
          </div>
          <div>
            <label>结束日期：</label>
            <input 
              type="date" 
              value={dateRange.end} 
              onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
            />
          </div>
        </div>
      </div>
      <ChannelStats 
        channelData={channelData} 
        onChannelSelect={setSelectedChannel}
      />
      <ChannelDetails 
        timeSeriesData={timeSeriesData} 
        selectedChannel={selectedChannel}
        onChannelSelect={setSelectedChannel}
      />
    </div>
  )
}

export default App