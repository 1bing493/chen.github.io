const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// 数据存储路径
const dataPath = path.join(__dirname, 'data', 'channelData.json');

// 确保数据目录存在
if (!fs.existsSync(path.join(__dirname, 'data'))) {
  fs.mkdirSync(path.join(__dirname, 'data'), { recursive: true });
}

// 初始化数据
if (!fs.existsSync(dataPath)) {
  const initialData = {
    channelData: [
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
    ],
    timeSeriesData: [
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
  };
  fs.writeFileSync(dataPath, JSON.stringify(initialData, null, 2));
}

// 获取所有渠道数据
app.get('/api/channel-data', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    res.json(data.channelData);
  } catch (error) {
    res.status(500).json({ error: '读取数据失败' });
  }
});

// 获取时间序列数据
app.get('/api/time-series-data', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    res.json(data.timeSeriesData);
  } catch (error) {
    res.status(500).json({ error: '读取数据失败' });
  }
});

// 上传渠道数据
app.post('/api/upload-channel-data', (req, res) => {
  try {
    const newData = req.body;
    const existingData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    existingData.channelData = newData;
    fs.writeFileSync(dataPath, JSON.stringify(existingData, null, 2));
    res.json({ success: true, message: '数据上传成功' });
  } catch (error) {
    res.status(500).json({ error: '上传数据失败' });
  }
});

// 启动服务器
app.listen(port, () => {
  console.log(`服务器运行在 http://localhost:${port}`);
});