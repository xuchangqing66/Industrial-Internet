const ctx = document.getElementById('realtimeChart').getContext('2d');
const realtimeChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
        datasets: [{
            label: '隐私风险等级',
            data: [30, 45, 25, 60, 55, 40, 70, 50],
            borderColor: '#1a73e8',
            fill: false,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

let modelComparisonChart = null;

async function checkProgress() {
    try {
        const response = await fetch('/progress');
        const data = await response.json();

        if (data.status === 'started') {
            updateProgress(0, '初始化中...');
            setTimeout(checkProgress, 1000);
        } else if (data.status === '需求分析完成') {
            updateProgress(10, '需求分析完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status === '数据加载完成') {
            updateProgress(20, '数据加载完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status === '隐私风险评估完成') {
            updateProgress(30, '隐私风险评估完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status === '隐私技术选择完成') {
            updateProgress(40, '隐私技术选择完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status === '数据预处理完成') {
            updateProgress(50, '数据预处理完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status.startsWith('Training')) {
            const [current, total] = data.status.match(/(\d+)\/(\d+)/).slice(1).map(Number);
            updateProgress(50 + (current / total) * 40, `模型训练中: ${data.status}`);
            setTimeout(checkProgress, 1000);
        } else if (data.status === '模型训练完成') {
            updateProgress(90, '模型训练完成');
            setTimeout(checkProgress, 1000);
        } else if (data.status === 'completed') {
            updateProgress(100, '建模完成');
            showResult(data.result);
            showCharts(data.charts);
        } else if (data.status === 'error') {
            updateProgress(100, '建模失败');
            showError(data.result);
        }
    } catch (error) {
        console.error('进度获取失败:', error);
        setTimeout(checkProgress, 1000);
    }
}

function updateProgress(percentage, status) {
    const progressBar = document.getElementById('trainingProgress');
    progressBar.style.width = `${percentage}%`;
    progressBar.querySelector('.progress-text').textContent = `${Math.round(percentage)}% - ${status}`;
}

function showResult(result) {
    const resultCard = document.getElementById('resultCard');
    const resultContent = document.getElementById('resultContent');
    resultContent.innerHTML = result;
    //resultCard.style.display = 'block';
}

function showError(error) {
    const resultCard = document.getElementById('resultCard');
    const resultContent = document.getElementById('resultContent');
    resultContent.innerHTML = `
        <div class="error-message">
            <p style="color: #ff2323;">${error}</p>
        </div>
    `;
    resultCard.style.display = 'block';
}

function showCharts(charts) {
    const chartCanvas = document.getElementById('modelComparisonChart');
    if (modelComparisonChart) {
        modelComparisonChart.destroy();
    }

    if (charts.length > 0) {
        modelComparisonChart = new Chart(chartCanvas, charts[0]);
    }
}

document.getElementById('startButton').addEventListener('click', async () => {
    try {
        document.getElementById('startButton').classList.add('loading');
        await fetch('/privacy-modeling', { method: 'POST' });
        checkProgress();
    } catch (error) {
        console.error('请求出错:', error);
        showError('请求出错，请稍后再试。');
    } finally {
        document.getElementById('startButton').classList.remove('loading');
    }
});

document.getElementById('uploadButton').addEventListener('click', async () => {
    const fileInput = document.getElementById('fileInput');
    const file = fileInput.files[0];
    if (!file) {
        showError('请先选择一个文件');
        return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
        const response = await fetch('/upload-sample', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        showResult(data.result);
    } catch (error) {
        console.error('文件上传失败:', error);
        showError('文件上传失败，请稍后再试');
    }
});