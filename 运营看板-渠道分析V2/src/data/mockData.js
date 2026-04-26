// 模拟渠道数据
export const mockChannelData = [
  {
    channel: '抖音',
    visitors: 12000,
    registrations: 2400,
    registrationRate: 0.2,
    payments: 600,
    paymentRate: 0.05,
    arpu: 120
  },
  {
    channel: '微信公众号',
    visitors: 8000,
    registrations: 2000,
    registrationRate: 0.25,
    payments: 480,
    paymentRate: 0.06,
    arpu: 150
  },
  {
    channel: '微信视频号',
    visitors: 6000,
    registrations: 1800,
    registrationRate: 0.3,
    payments: 360,
    paymentRate: 0.06,
    arpu: 130
  }
]

// 模拟时间序列数据
export const mockTimeSeriesData = [
  // 抖音数据
  { channel: '抖音', date: '2024-01-01', visitors: 1000, registrations: 200, payments: 50, arpu: 110 },
  { channel: '抖音', date: '2024-01-02', visitors: 1200, registrations: 240, payments: 60, arpu: 115 },
  { channel: '抖音', date: '2024-01-03', visitors: 1100, registrations: 220, payments: 55, arpu: 112 },
  { channel: '抖音', date: '2024-01-04', visitors: 1300, registrations: 260, payments: 65, arpu: 118 },
  { channel: '抖音', date: '2024-01-05', visitors: 1400, registrations: 280, payments: 70, arpu: 120 },
  { channel: '抖音', date: '2024-01-06', visitors: 1500, registrations: 300, payments: 75, arpu: 122 },
  { channel: '抖音', date: '2024-01-07', visitors: 1600, registrations: 320, payments: 80, arpu: 125 },
  
  // 微信公众号数据
  { channel: '微信公众号', date: '2024-01-01', visitors: 700, registrations: 175, payments: 42, arpu: 140 },
  { channel: '微信公众号', date: '2024-01-02', visitors: 750, registrations: 187, payments: 45, arpu: 142 },
  { channel: '微信公众号', date: '2024-01-03', visitors: 800, registrations: 200, payments: 48, arpu: 145 },
  { channel: '微信公众号', date: '2024-01-04', visitors: 850, registrations: 212, payments: 51, arpu: 148 },
  { channel: '微信公众号', date: '2024-01-05', visitors: 900, registrations: 225, payments: 54, arpu: 150 },
  { channel: '微信公众号', date: '2024-01-06', visitors: 950, registrations: 237, payments: 57, arpu: 152 },
  { channel: '微信公众号', date: '2024-01-07', visitors: 1000, registrations: 250, payments: 60, arpu: 155 },
  
  // 微信视频号数据
  { channel: '微信视频号', date: '2024-01-01', visitors: 500, registrations: 150, payments: 30, arpu: 120 },
  { channel: '微信视频号', date: '2024-01-02', visitors: 550, registrations: 165, payments: 33, arpu: 122 },
  { channel: '微信视频号', date: '2024-01-03', visitors: 600, registrations: 180, payments: 36, arpu: 125 },
  { channel: '微信视频号', date: '2024-01-04', visitors: 650, registrations: 195, payments: 39, arpu: 128 },
  { channel: '微信视频号', date: '2024-01-05', visitors: 700, registrations: 210, payments: 42, arpu: 130 },
  { channel: '微信视频号', date: '2024-01-06', visitors: 750, registrations: 225, payments: 45, arpu: 132 },
  { channel: '微信视频号', date: '2024-01-07', visitors: 800, registrations: 240, payments: 48, arpu: 135 }
]