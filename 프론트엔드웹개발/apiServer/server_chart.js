const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

// 미들웨어 (클라이언트에서 접근 가능하도록 CORS 허용)
app.use(cors());

// 실시간 데이터를 제공하는 REST API (GET 방식)
app.get('/api/data', (req, res) => {
    // 1. 값(Value) 생성: 10 ~ 100 사이의 랜덤한 가상 데이터 생성 
    const randomValue = Math.floor(Math.random() * 91) + 10;
    
    // 2. 라벨(Label) 생성: 현재 시간 (시:분:초)
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const timeLabel = `${hours}:${minutes}:${seconds}`;

    // 3. JSON 형태로 응답 (Axios가 이 데이터를 받게 됩니다)
    res.json({
        label: timeLabel,
        value: randomValue
    });
    console.log(timeLabel, randomValue); // 서버 콘솔에 출력 (디버깅용)
});

app.listen(PORT, () => {
    console.log(`실시간 데이터 서버 실행 중: http://localhost:${PORT}`);
});