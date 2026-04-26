import { useState } from 'react'

function ChannelStats({ channelData, onChannelSelect }) {
  const [sortBy, setSortBy] = useState('visitors')
  const [sortOrder, setSortOrder] = useState('desc')

  const sortedData = [...channelData].sort((a, b) => {
    if (sortOrder === 'desc') {
      return b[sortBy] - a[sortBy]
    } else {
      return a[sortBy] - b[sortBy]
    }
  })

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const getSortIcon = (field) => {
    if (sortBy !== field) return ''
    return sortOrder === 'desc' ? ' ↓' : ' ↑'
  }

  return (
    <div className="channel-stats">
      <h2>渠道统计</h2>
      <table className="channel-table">
        <thead>
          <tr>
            <th>渠道</th>
            <th onClick={() => handleSort('visitors')}>
              访客量{getSortIcon('visitors')}
            </th>
            <th onClick={() => handleSort('registrations')}>
              注册量{getSortIcon('registrations')}
            </th>
            <th onClick={() => handleSort('registrationRate')}>
              注册转化率{getSortIcon('registrationRate')}
            </th>
            <th onClick={() => handleSort('payments')}>
              付费量{getSortIcon('payments')}
            </th>
            <th onClick={() => handleSort('paymentRate')}>
              付费转化率{getSortIcon('paymentRate')}
            </th>
            <th onClick={() => handleSort('arpu')}>
              ARPU值{getSortIcon('arpu')}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.map((channel, index) => (
            <tr 
              key={channel.channel} 
              onClick={() => onChannelSelect(channel.channel)}
              style={{ cursor: 'pointer' }}
            >
              <td>{channel.channel}</td>
              <td>{channel.visitors}</td>
              <td>{channel.registrations}</td>
              <td>{(channel.registrationRate * 100).toFixed(2)}%</td>
              <td>{channel.payments}</td>
              <td>{(channel.paymentRate * 100).toFixed(2)}%</td>
              <td>¥{(channel.arpu).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ChannelStats