// 生成mock数据的脚本

import fs from 'fs';
import path from 'path';

// 生成日期范围
function generateDateRange(startDate, endDate) {
  const dates = [];
  let currentDate = new Date(startDate);
  const lastDate = new Date(endDate);
  
  while (currentDate <= lastDate) {
    dates.push(currentDate.toISOString().split('T')[0]);
    currentDate.setDate(currentDate.getDate() + 1);
  }
  
  return dates;
}

// 生成随机数
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 生成mock数据
function generateMockData() {
  const dates = generateDateRange('2026-03-01', '2026-03-31');
  const channels = ['抖音', '微信公众号', '微信视频号', '小红书', '快手'];
  const data = [];
  
  // 为每个日期生成数据
  dates.forEach(date => {
    // 为每个渠道生成访客数据
    channels.forEach(channel => {
      // 每个渠道每天的访客数
      const visitorCount = getRandomInt(500, 2000);
      
      // 为每个访客生成数据
      for (let i = 1; i <= visitorCount; i++) {
        const visitorId = `user_${date.replace(/-/g, '')}_${channel}_${i}`;
        const isRegistered = Math.random() > 0.7 ? '1' : '0'; // 30%注册率
        const isPaid = isRegistered === '1' && Math.random() > 0.8 ? '1' : '0'; // 20%付费率
        const paymentAmount = isPaid === '1' ? getRandomInt(50, 500) : '0';
        
        data.push([
          date,
          visitorId,
          isRegistered,
          isPaid,
          paymentAmount,
          channel
        ]);
      }
    });
  });
  
  return data;
}

// 生成CSV文件
function generateCSV() {
  const data = generateMockData();
  const headers = ['date', 'visitorId', 'isRegistered', 'isPaid', 'paymentAmount', 'channel'];
  const csvContent = [
    headers.join(','),
    ...data.map(row => row.join(','))
  ].join('\n');
  
  const filePath = path.join(process.cwd(), 'mock_data_2026_03.csv');
  fs.writeFileSync(filePath, csvContent, 'utf8');
  
  console.log(`Mock数据已生成，保存为：${filePath}`);
  console.log(`共生成 ${data.length} 条数据`);
  
  return filePath;
}

// 执行生成
generateCSV();

export { generateCSV };