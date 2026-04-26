import { useState } from 'react'

function DataUpload({ onDataUpload }) {
  const [csvFile, setCsvFile] = useState(null)

  const handleFileChange = (e) => {
    setCsvFile(e.target.files[0])
  }

  const handleUpload = () => {
    if (!csvFile) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const csvData = e.target.result
      const rows = csvData.split('\n')
      const headers = rows[0].split(',')
      const data = []

      for (let i = 1; i < rows.length; i++) {
        const values = rows[i].split(',')
        if (values.length === headers.length) {
          const row = {}
          headers.forEach((header, index) => {
            row[header] = values[index]
          })
          data.push(row)
        }
      }

      onDataUpload(data)
    }
    reader.readAsText(csvFile)
  }

  return (
    <div className="data-upload">
      <h2>数据导入</h2>
      <input type="file" accept=".csv" onChange={handleFileChange} />
      <button className="upload-btn" onClick={handleUpload}>导入数据</button>
      <p>支持CSV格式数据导入，包含日期、访客id、是否注册、是否付费、付费量、渠道等字段</p>
      <p>示例格式：2024-01-01,user1,1,0,0,抖音</p>
    </div>
  )
}

export default DataUpload