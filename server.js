const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(cors());
app.use(express.json());

// 临时内存存储（之后会替换为数据库）
let instrumentData = [];
let usageRecords = [];
let inventoryData = {
    contractNo: '',
    projectName: '',
    outboundInfo: {
        date: '',
        receiver: '',
        manager: ''
    },
    inboundInfo: {
        date: '',
        status: '正常',
        returner: '',
        manager: ''
    },
    instruments: [],
    generateTime: ''
};

// API 端点

// 仪器数据相关
app.get('/api/instruments', (req, res) => {
    res.json(instrumentData);
});

app.post('/api/instruments', (req, res) => {
    const newInstrument = req.body;
    instrumentData.push(newInstrument);
    res.status(201).json(newInstrument);
});

app.put('/api/instruments', (req, res) => {
    const updatedData = req.body;
    if (Array.isArray(updatedData)) {
        instrumentData = updatedData;
        res.json({ message: '所有仪器数据已更新' });
    } else {
        res.status(400).json({ error: '请求体必须是数组' });
    }
});

app.delete('/api/instruments/:id', (req, res) => {
    const id = req.params.id;
    const initialLength = instrumentData.length;
    instrumentData = instrumentData.filter(instrument => instrument.id !== id);
    
    if (instrumentData.length < initialLength) {
        res.json({ message: '仪器已删除' });
    } else {
        res.status(404).json({ error: '未找到该仪器' });
    }
});

// 使用记录相关
app.get('/api/usage-records', (req, res) => {
    res.json(usageRecords);
});

app.post('/api/usage-records', (req, res) => {
    const newRecord = req.body;
    usageRecords.push(newRecord);
    res.status(201).json(newRecord);
});

app.put('/api/usage-records', (req, res) => {
    const updatedData = req.body;
    if (Array.isArray(updatedData)) {
        usageRecords = updatedData;
        res.json({ message: '所有使用记录已更新' });
    } else {
        res.status(400).json({ error: '请求体必须是数组' });
    }
});

// 出入库数据相关
app.get('/api/inventory', (req, res) => {
    res.json(inventoryData);
});

app.put('/api/inventory', (req, res) => {
    const updatedData = req.body;
    inventoryData = updatedData;
    res.json({ message: '出入库数据已更新' });
});

// 静态文件服务（用于前端页面）
app.use(express.static(__dirname));

// 启动服务器
app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`前端页面访问地址: http://localhost:${PORT}/index.html`);
});
