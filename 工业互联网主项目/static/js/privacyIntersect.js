const user1FileInput = document.getElementById('user1File');
const user2FileInput = document.getElementById('user2File');
const user3FileInput = document.getElementById('user3File');
const user4FileInput = document.getElementById('user4File');
const user5FileInput = document.getElementById('user5File');
const user6FileInput = document.getElementById('user6File');
const hashBtn = document.getElementById('hashBtn');
const fetchBtn = document.getElementById('fetchBtn');
const nextBtn = document.getElementById('nextBtn');
const resultFormatSelect = document.getElementById('resultFormat');

// 存储哈希后的文件
let hashedFiles = [];

// 监听机构1文件上传
user1FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构1上传文件：', [...files]);
});

// 监听机构2文件上传
user2FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构2上传文件：', [...files]);
});

// 监听机构3文件上传
user3FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构3上传文件：', [...files]);
});

// 监听机构4文件上传
user4FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构4上传文件：', [...files]);
});

// 监听机构5文件上传
user5FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构5上传文件：', [...files]);
});

// 监听机构6文件上传
user6FileInput.addEventListener('change', function (e) {
    const files = e.target.files;
    console.log('机构6上传文件：', [...files]);
});

// 定义哈希函数
async function hashString(str) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// 哈希并导出为csv文件
hashBtn.addEventListener('click', async function () {
    const allFileInputs = [user1FileInput, user2FileInput, user3FileInput, user4FileInput, user5FileInput, user6FileInput];
    hashedFiles = [];
    let fileCount = 0;
    for (const input of allFileInputs) {
        const files = input.files;
        for (const file of files) {
            fileCount++;
        }
    }

    if (fileCount < 1) {
        alert('至少需要1个机构上传文件');
        return;
    }


    for (const input of allFileInputs) {
        const files = input.files;
        for (const file of files) {
            const text = await file.text();
            const lines = text.split('\n');
            const dataArray = lines.map(line => line.split(','));
            const hashedDataArray = [];

            console.log(dataArray);

            for (let row of dataArray) {
                const hashedRow = [];
                for (let value of row) {
                    const hashedValue = await hashString(value);
                    hashedRow.push(hashedValue);
                }
                hashedDataArray.push(hashedRow);
            }
            const originalName = file.name;
            const hashedFileName = `${originalName}-hashed.csv`;
            const hashedFileContent = hashedDataArray.map(row => row.join(',')).join('\n');
            const hashedFile = new File([hashedFileContent], hashedFileName, { type: 'text/csv' });
            hashedFiles.push(hashedFile);

            // 这里可以实现导出逻辑，例如使用a标签下载
            const link = document.createElement('a');
            link.href = URL.createObjectURL(hashedFile);
            link.download = hashedFile.name;
            link.click();
        }

    }
});

// 发送给服务器按钮点击事件
fetchBtn.addEventListener('click', async function () {
        const allFileInputs = [user1FileInput, user2FileInput, user3FileInput, user4FileInput, user5FileInput, user6FileInput];
        let fileCount = 0;
        for (const input of allFileInputs) {
            const files = input.files;
            for (const file of files) {
                fileCount++;
            }
        }

        if (fileCount < 2) {
            alert('至少需要2个机构上传文件');
            return;
        }

        for (const input of allFileInputs) {
            const files = input.files;
            for (const file of files) {
                const text = await file.text();
                const lines = text.split('\n');
                const dataArray = lines.map(line => line.split(','));
                const hashedDataArray = [];
    
                for (let row of dataArray) {
                    const hashedRow = [];
                    for (let value of row) {
                        const hashedValue = await hashString(value);
                        hashedRow.push(hashedValue);
                    }
                    hashedDataArray.push(hashedRow);
                }
                const originalName = file.name;
                console.log(originalName+"-hashed.csv已发送给服务器");
                const hashedFileName = `${originalName}-hashed.csv`;
                const hashedFileContent = hashedDataArray.map(row => row.join(',')).join('\n');
                const hashedFile = new File([hashedFileContent], hashedFileName, { type: 'text/csv' });
            }
        }
    });

// 求出交集并导出按钮点击事件
nextBtn.addEventListener('click', async function () {
    const allFileInputs = [user1FileInput, user2FileInput, user3FileInput, user4FileInput, user5FileInput, user6FileInput];
    let fileCount = 0;
    for (const input of allFileInputs) {
        if (input.files.length > 0) {
            fileCount++;
        }
    }
    if (fileCount < 2) {
        alert('至少需要2个机构上传文件');
        return;
    }

    const resultNameInput = document.querySelector('.input-group input[type="text"]');
    const resultName = resultNameInput.value;
    if (!resultName) {
        alert('请输入求交结果名称');
        return;
    }

    const resultFormat = resultFormatSelect.value;

    // 存储所有文件的数据
    let allDataArrays = [];


    // 读取所有文件的数据
    for (const input of allFileInputs) {
        const files = input.files;
        for (const file of files) {
            const text = await file.text();
            const lines = text.split('\n');
            const dataArray = lines.map(line => line.split(','));
            allDataArrays.push(dataArray);
        }
    }
    // 求交集
    let intersection = allDataArrays[0];
    for (let i = 1; i < allDataArrays.length; i++) {
        intersection = intersection.filter(row => {
            return allDataArrays[i].some(otherRow => {
                return JSON.stringify(row) === JSON.stringify(otherRow);
            });
        });
    }

    // 将交集数据转换为 CSV 格式
    const intersectionCSV = intersection.map(row => row.join(',')).join('\n');
    console.log(intersection);

    // 添加 UTF-8 BOM 标记
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
    const csvBlob = new Blob([bom, intersectionCSV], { type: 'text/csv;charset=UTF-8' });

    // 创建新的 CSV 文件
    const newFileName = `${resultName}.csv`;
    const newFile = new File([csvBlob], newFileName, { type: 'text/csv;charset=UTF-8' });

    // 实现导出逻辑，例如使用 a 标签下载
    const link = document.createElement('a');
    link.href = URL.createObjectURL(newFile);
    link.download = newFile.name;
    link.click();
});