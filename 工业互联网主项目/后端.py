from flask import Flask, request, jsonify,render_template,send_file,send_from_directory,make_response
import os
import mysql.connector

app = Flask(__name__, static_folder='static')

# 创建数据库连接
mydb = mysql.connector.connect(
    host="localhost",
    user="root",
    password="123456",
    database="my_database"
)
mycursor = mydb.cursor()

# 检查是否已经存在名为'id'的列
check_column_sql = "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_NAME = 'user' AND COLUMN_NAME = 'id'"
mycursor.execute(check_column_sql)
result = mycursor.fetchone()

# 如果'id'列不存在，则添加自增长id列
if result[0] == 0:
    add_auto_increment_column_sql = "ALTER TABLE user ADD COLUMN id INT AUTO_INCREMENT PRIMARY KEY"
    mycursor.execute(add_auto_increment_column_sql)
else:
    print("Column 'id' already exists in the 'user' table.")
# 创建 Flask 应用程序
app = Flask(__name__)
app.static_folder = 'static'
app.static_url_path = '/static'

create_data_table_sql = "CREATE TABLE IF NOT EXISTS data1 (id INT PRIMARY KEY, col1 INT, col2 INT, col3 INT, col4 INT, col5 INT)"
mycursor.execute(create_data_table_sql)

@app.route('/', methods=['GET'])
def index():
    return render_template('Login/login.html')

@app.route('/index.html', methods=['GET'])
def system_index():  # 将函数名从 index 改为 system_index
    return render_template('管理系统/index.html')

@app.route('/safeFilter.html', methods=['GET'])
def main_index():
    return render_template('功能界面/safeFilter.html')

@app.route('/incomplete.html', methods=['GET'])
def incomplete_index():
    return render_template('管理系统/incomplete.html')

@app.route('/detail-ul.html', methods=['GET'])
def detail_index():
    return render_template('功能界面/detail-ul.html')

@app.route('/detail-ur.html', methods=['GET'])
def detail1_index():
    return render_template('功能界面/detail-ur.html')

@app.route('/detail-ml.html', methods=['GET'])
def detail2_index():
    return render_template('功能界面/detail-ml.html')

@app.route('/detail-mr.html', methods=['GET'])
def detail3_index():
    return render_template('功能界面/detail-mr.html')
#隐私求交
@app.route('/privacyIntersect.html', methods=['GET'])
def privacyIntersect_index():
    return render_template('功能界面/privacyIntersect.html')

@app.route('/input', methods=['POST'])
def input_data():
    data = [
        [50, 85, 89, 60, 95],
        [12, 22, 31, 41, 51, 9, 71, 82, 93, 10, 11, 12],
        [2, 9, 3, 4, 5, 6, 7, 8, 9, 11, 10, 12],
        [20, 30, 20, 35, 36],
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
        [9, 8, 3, 5, 7, 8, 9, 12, 3, 9]
    ]

    for idx, d in enumerate(data, start=1):
        sql_check = "SELECT * FROM data1 WHERE id = %(id)s"
        check_values = {'id': idx}
        mycursor.execute(sql_check, check_values)
        result = mycursor.fetchone()

        if result:
            sql_update = "UPDATE data1 SET col1 = %(col1)s, col2 = %(col2)s, col3 = %(col3)s, col4 = %(col4)s, col5 = %(col5)s WHERE id = %(id)s"
            update_values = {'col1': d[0], 'col2': d[1], 'col3': d[2], 'col4': d[3], 'col5': d[4], 'id': idx}
            mycursor.execute(sql_update, update_values)
        else:
            sql_insert = "INSERT INTO data1 (id, col1, col2, col3, col4, col5) VALUES (%(id)s, %(col1)s, %(col2)s, %(col3)s, %(col4)s, %(col5)s)"
            insert_values = {'id': idx, 'col1': d[0], 'col2': d[1], 'col3': d[2], 'col4': d[3], 'col5': d[4]}
            mycursor.execute(sql_insert, insert_values)

    mydb.commit()

    return jsonify(data)


@app.route('/clean', methods=['POST'])
def clean_data():
    data = [
        [20, 10, 35, 56, 39],
        [2, 9, 7, 6, 8, 9, 3, 2, 1, 2, 1, 2],
        [1, 3, 5, 6, 5, 6, 2, 2, 1, 3, 2, 1],
        [10, 20, 20, 15, 10],
        [2, 3, 5, 6, 5, 5, 9, 1, 2, 3],
        [2, 5, 3, 2, 2, 1, 2, 3, 5, 9]
    ]

    for idx, d in enumerate(data, start=1):
        sql_check = "SELECT * FROM data1 WHERE id = %(id)s"
        check_values = {'id': idx}
        mycursor.execute(sql_check, check_values)
        result = mycursor.fetchone()

        if result:
            sql_update = "UPDATE data1 SET col1 = %(col1)s, col2 = %(col2)s, col3 = %(col3)s, col4 = %(col4)s, col5 = %(col5)s WHERE id = %(id)s"
            update_values = {'col1': d[0], 'col2': d[1], 'col3': d[2], 'col4': d[3], 'col5': d[4], 'id': idx}
            mycursor.execute(sql_update, update_values)
        else:
            sql_insert = "INSERT INTO data1 (id, col1, col2, col3, col4, col5) VALUES (%(id)s, %(col1)s, %(col2)s, %(col3)s, %(col4)s, %(col5)s)"
            insert_values = {'id': idx, 'col1': d[0], 'col2': d[1], 'col3': d[2], 'col4': d[3], 'col5': d[4]}
            mycursor.execute(sql_insert, insert_values)

    mydb.commit()

    return jsonify(data)


@app.route('/login', methods=['POST'])
def login_post():
    # 创建响应对象并设置跨域头
    response = make_response()
    response.headers['Access-Control-Allow-Origin'] = '*'
    # 获取用户名和密码
    username = request.form.get('username')
    password = request.form.get('password')

    if username == 'admin' and password == '123456':
        # 保存用户名和密码到数据库
        sql = "INSERT INTO user (username, password) VALUES (%s, %s)"
        val = (username, password)
        mycursor.execute(sql, val)
        mydb.commit()

        return jsonify({'respResult': '1', 'message': '登录成功'})
    else:
        return jsonify({'respResult': '0', 'message': '用户名或密码错误'})



@app.route('/clear-ul-before', methods=['POST'])
def clear_ul_before():
    return jsonify([125, 153, 200, 185, 150])

@app.route('/clear-ul-after', methods=['POST'])
def clear_ul_after():
    return jsonify([25, 15, 95, 58, 35])

@app.route('/clear-ml-before', methods=['POST'])
def clear_ml_before():
    return jsonify([[12, 22, 31, 41, 51, 9, 71, 82, 93, 10, 11, 12],
                    [2, 9, 3, 4, 5, 6, 7, 8, 9, 11, 10, 12]])

@app.route('/clear-ml-after', methods=['POST'])
def clear_ml_after():
    return jsonify([[2, 9, 7, 6, 8, 9, 3, 2, 1, 2, 1, 2],
                    [1, 3, 5, 6, 5, 6, 2, 2, 1, 3, 2, 1]])

@app.route('/clear-ur-before', methods=['POST'])
def clear_ur_before():
    return jsonify([20, 30, 20, 35, 36])

@app.route('/clear-ur-after', methods=['POST'])
def clear_ur_after():
    return jsonify([10, 20, 20, 15, 10])

@app.route('/clear-mr-before', methods=['POST'])
def clear_mr_before():
    return jsonify([[1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                    [9, 8, 3, 5, 7, 8, 9, 12, 3, 9]])

@app.route('/clear-mr-after', methods=['POST'])
def clear_mr_after():
    return jsonify([[2, 3, 5, 6, 5, 5, 9, 1, 2, 3],
                    [2, 5, 3, 2, 2, 1, 2, 3, 5, 9]])


#匿踪查询
from flask import Flask, request, jsonify, render_template
from Crypto.Cipher import AES
from Crypto.Util.Padding import pad, unpad
import sqlite3
import time
import json
import base64
# 导入 Paillier 同态加密库
from phe import paillier
# 导入 Paillier 同态加密库
from phe import paillier
# 生成 AES 密钥
key_hex = '0123456789abcdef0123456789abcdef'  # 16 字节密钥，十六进制字符串
key = bytes.fromhex(key_hex)

# 生成 Paillier 密钥对
public_key, private_key = paillier.generate_paillier_keypair()


# 对数据进行 AES 加密
def encrypt_data(data, iv):
    """
    对数据进行 AES 加密
    :param data: 要加密的数据（字典）
    :param iv: 初始化向量
    :return: 加密后的数据（Base64 编码的字符串）
    """
    cipher = AES.new(key, AES.MODE_CBC, iv)
    data_to_encrypt = json.dumps(data).encode()
    padded_data = pad(data_to_encrypt, AES.block_size)
    encrypted_result = base64.b64encode(cipher.encrypt(padded_data)).decode()
    return encrypted_result


# 初始化数据库
def init_db():
    # 先连接 data1.db 数据库
    conn1 = sqlite3.connect('data1.db')
    cursor1 = conn1.cursor()

    # 删除原有的 resources 表
    cursor1.execute('DROP TABLE IF EXISTS resources')

    # 创建 resources 表
    cursor1.execute('''
        CREATE TABLE IF NOT EXISTS resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            institution TEXT,
            task_id TEXT,
            resource_id TEXT,
            resource_name TEXT,
            resource_info TEXT
        )
    ''')

    # 再连接 data.db 数据库
    conn = sqlite3.connect('data.db')
    cursor = conn.cursor()

    # 删除原有的 resources 表
    cursor.execute('DROP TABLE IF EXISTS resources')

    # 创建 resources 表
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS resources (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            institution TEXT,
            task_id TEXT,
            resource_id TEXT,
            resource_name TEXT,
            resource_info TEXT
        )
    ''')

    # 示例数据列表，包含 10 条数据
    sample_data = [
        {"institution": "node1", "task_id": "179739", "resource_id": "a84a749d-3d", "resource_name": "num1",
         "resource_info": "样本数: 2, 正样本数: 1, 伪样本比例: 50%"},
        {"institution": "node2", "task_id": "185543", "resource_id": "356526a15fe4", "resource_name": "num2",
         "resource_info": "样本数: 3, 正样本数: 0, 伪样本比例: 0%"},
        {"institution": "node3", "task_id": "234567", "resource_id": "e234f567-89", "resource_name": "num3",
         "resource_info": "样本数: 5, 正样本数: 2, 伪样本比例: 20%"},
        {"institution": "node4", "task_id": "345678", "resource_id": "f345g678-90", "resource_name": "num4",
         "resource_info": "样本数: 4, 正样本数: 1, 伪样本比例: 30%"},
        {"institution": "node5", "task_id": "456789", "resource_id": "g456h789-01", "resource_name": "num5",
         "resource_info": "样本数: 6, 正样本数: 3, 伪样本比例: 10%"},
        {"institution": "node6", "task_id": "567890", "resource_id": "h567i890-12", "resource_name": "num6",
         "resource_info": "样本数: 7, 正样本数: 4, 伪样本比例: 5%"},
        {"institution": "node7", "task_id": "678901", "resource_id": "i678j901-23", "resource_name": "num7",
         "resource_info": "样本数: 8, 正样本数: 5, 伪样本比例: 3%"},
        {"institution": "node8", "task_id": "789012", "resource_id": "j789k012-34", "resource_name": "num8",
         "resource_info": "样本数: 9, 正样本数: 6, 伪样本比例: 2%"},
        {"institution": "node9", "task_id": "890123", "resource_id": "k890l123-45", "resource_name": "num9",
         "resource_info": "样本数: 10, 正样本数: 7, 伪样本比例: 1%"},
        {"institution": "node10", "task_id": "901234", "resource_id": "l901m234-56", "resource_name": "num10",
         "resource_info": "样本数: 11, 正样本数: 8, 伪样本比例: 0.5%"}
    ]

    # 生成初始化向量
    iv = b'\x00' * 16  # 这里简单使用固定的 IV，实际应用中应随机生成

    # 插入原始数据到 data.db
    for data in sample_data:
        cursor.execute(
            "INSERT INTO resources (institution, task_id, resource_id, resource_name, resource_info) VALUES (?, ?, ?, ?, ?)",
            (data["institution"], data["task_id"], data["resource_id"], data["resource_name"], data["resource_info"])
        )

    # 插入加密后的数据到 data1.db
    for data in sample_data:
        encrypted_info = encrypt_data(data, iv)
        cursor1.execute(
            "INSERT INTO resources (institution, task_id, resource_id, resource_name, resource_info) VALUES (?, ?, ?, ?, ?)",
            (data["institution"], data["task_id"], data["resource_id"], data["resource_name"], encrypted_info)
        )

    conn.commit()
    conn.close()
    conn1.commit()
    conn1.close()


@app.route('/hiddenQuery.html')
def hiddenQuery_index():
    return render_template('功能界面/hiddenQuery.html', key_hex=key_hex)


@app.route('/api/query', methods=['POST'])
def query():
    data = request.get_json()

    # 打印接收到的数据
    print(f"Received data: {data}")

    # 确保请求中包含 queryKey
    if 'queryKey' not in data:
        return jsonify({"error": "Missing queryKey"}), 400

    encrypted_query = data.get('queryKey')

    # 分离 IV 和加密数据
    iv = bytes.fromhex(encrypted_query.get('iv'))
    ciphertext = base64.b64decode(encrypted_query.get('ciphertext'))

    # 同态加密查询条件
    try:
        # 将加密的查询条件转换为 Paillier 密文（这里简单假设，实际需要更复杂处理）
        cipher = AES.new(key, AES.MODE_CBC, iv)
        query_key_bytes = unpad(cipher.decrypt(ciphertext), AES.block_size)
        query_key = query_key_bytes.decode('utf-8')
        query_key_int = int(''.join([str(ord(c)) for c in query_key]))
        encrypted_query_key = public_key.encrypt(query_key_int)
    except Exception as e:
        print(f"Error processing query key: {str(e)}")
        return jsonify({"error": "Invalid token"}), 400

    # 记录查询开始时间
    start_time = time.time()

    # 真实查询数据库
    conn = sqlite3.connect('data.db')
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM resources")
    rows = cursor.fetchall()
    conn.close()

    # 同态加密条件匹配
    results = []
    for row in rows:
        resource_name = row[4]
        # 将资源名称转换为整数（简单示例，实际应用需要更复杂处理）
        resource_name_int = int(''.join([str(ord(c)) for c in resource_name]))
        encrypted_resource_name = public_key.encrypt(resource_name_int)

        # 同态比较（简单示例，实际需要更复杂逻辑）
        encrypted_comparison = encrypted_resource_name - encrypted_query_key
        decrypted_comparison = private_key.decrypt(encrypted_comparison)

        if decrypted_comparison == 0:
            # 加密查询结果
            data_to_encrypt = json.dumps({
                "institution": row[1],
                "taskId": row[2],
                "resourceId": row[3],
                "resourceName": row[4],
                "resourceInfo": row[5]
            }).encode()
            cipher = AES.new(key, AES.MODE_CBC, iv)
            padded_data = pad(data_to_encrypt, AES.block_size)
            encrypted_result = base64.b64encode(cipher.encrypt(padded_data)).decode()
            results.append({
                "encryptedResult": encrypted_result,
                "iv": iv.hex(),
                "queryTime": time.strftime("%Y-%m-%d %H:%M:%S", time.localtime()),
                "taskDuration": f"{time.time() - start_time:.2f}秒"
            })

    # 模拟结果匿名发送，添加随机噪声
    noise = data.get('noise')
    anonymized_results = {
        "results": results,
        "noise": noise
    }

    # 返回结果
    return jsonify(anonymized_results)

#隐私建模
from flask import Flask, render_template, request, jsonify
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.svm import SVC
from sklearn.impute import SimpleImputer
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
import tenseal as ts
import logging
import time
import os
from threading import Thread, Lock
# 配置日志记录
logging.basicConfig(filename='privacy_modeling.log', level=logging.INFO,
                    format='%(asctime)s - %(levelname)s - %(message)s')
# 全局变量和锁
progress = {
    'current': 0,
    'total': 0,
    'status': 'pending',
    'result': None,
    'charts': []
}
lock = Lock()

# ① 需求分析
def requirement_analysis():
    problem = "预测工业设备是否故障，以保障工业生产的连续性和稳定性，减少因设备故障带来的经济损失和安全风险。"
    data_types = ["温度", "压力", "振动频率", "电流", "转速", "功率", "湿度"]
    sensitive_data = ["设备序列号", "生产厂家信息", "设备维护记录", "操作人员信息"]
    return problem, data_types, sensitive_data

# ② 隐私风险评估
def privacy_risk_assessment(data):
    num_samples, num_features = data.shape
    if num_samples < 100 or num_features < 5:
        return "高"
    elif num_samples < 500 or num_features < 10:
        return "中"
    else:
        return "低"

# ③ 选择隐私保护技术
def select_privacy_technology(risk_level):
    return "同态加密" if risk_level == "高" else "差分隐私" if risk_level == "中" else "安全多方计算"

# ④ 数据预处理
def data_preprocessing(data, privacy_technology, context=None):
    try:
        if data is None or data.empty:
            logging.error("输入数据为空，无法进行预处理。")
            return None

        features = data.iloc[:, :-1]
        labels = data.iloc[:, -1]

        numerical_features = features.select_dtypes(include=[np.number]).columns
        categorical_features = features.select_dtypes(exclude=[np.number]).columns

        numerical_transformer = Pipeline(steps=[
            ('imputer', SimpleImputer(strategy='mean')),
            ('scaler', StandardScaler())
        ])

        categorical_transformer = Pipeline(steps=[
            ('imputer', SimpleImputer(strategy='most_frequent')),
            ('onehot', OneHotEncoder(handle_unknown='ignore'))
        ])

        preprocessor = ColumnTransformer(
            transformers=[
                ('num', numerical_transformer, numerical_features),
                ('cat', categorical_transformer, categorical_features)
            ]
        )

        preprocessed_features = preprocessor.fit_transform(features)

        if privacy_technology == "同态加密":
            if context is None:
                context = ts.context(ts.SCHEME_TYPE.CKKS, poly_modulus_degree=8192, coeff_mod_bit_sizes=[60, 40, 40, 60])
                context.generate_galois_keys()
                context.global_scale = 2**40
            encrypted_data = [ts.ckks_vector(context, row) for row in preprocessed_features]
            return encrypted_data, context
        elif privacy_technology == "差分隐私":
            noise_scale = 0.1
            noisy_data = preprocessed_features + np.random.normal(0, noise_scale, preprocessed_features.shape)
            return noisy_data, None
        else:
            return preprocessed_features, None
    except Exception as e:
        logging.error(f"数据预处理出错: {str(e)}", exc_info=True)
        return None, None

# ⑤ 模型设计与训练
def model_design_and_training(data, labels):
    try:
        if data is None or labels is None:
            logging.error("输入数据或标签为空，无法进行模型训练。")
            return None, 0

        if np.isnan(data).any():
            logging.error("输入数据包含缺失值，请检查数据预处理步骤。")
            return None, 0

        X_train, X_test, y_train, y_test = train_test_split(data, labels, test_size=0.2, random_state=42, stratify=labels)

        models = {
            "LogisticRegression": {
                "model": LogisticRegression(),
                "params": {
                    "solver": ['liblinear', 'lbfgs'],
                    "penalty": ['l2'],
                    "C": [0.1, 1, 10]
                }
            },
            "RandomForestClassifier": {
                "model": RandomForestClassifier(),
                "params": {
                    "n_estimators": [50, 100, 200],
                    "max_depth": [None, 10, 20]
                }
            },
            "DecisionTreeClassifier": {
                "model": DecisionTreeClassifier(),
                "params": {
                    "max_depth": [None, 5, 10, 15],
                    "min_samples_split": [2, 5, 10]
                }
            },
            "GradientBoostingClassifier": {
                "model": GradientBoostingClassifier(),
                "params": {
                    "n_estimators": [50, 100, 150],
                    "learning_rate": [0.01, 0.1, 0.2]
                }
            },
            "SVC": {
                "model": SVC(),
                "params": {
                    "kernel": ['linear', 'rbf'],
                    "C": [0.1, 1, 10]
                }
            }
        }

        best_model = None
        best_accuracy = 0
        metrics = []

        for model_name, model_info in models.items():
            grid_search = GridSearchCV(model_info["model"], model_info["params"], cv=3, error_score='raise')
            start_time = time.time()
            try:
                grid_search.fit(X_train, y_train)
            except Exception as e:
                logging.error(f"{model_name} 训练出错: {str(e)}", exc_info=True)
                continue
            end_time = time.time()
            training_time = end_time - start_time

            y_pred = grid_search.predict(X_test)
            accuracy = accuracy_score(y_test, y_pred)
            precision = precision_score(y_test, y_pred, zero_division=0)
            recall = recall_score(y_test, y_pred, zero_division=0)
            f1 = f1_score(y_test, y_pred, zero_division=0)

            metrics.append({
                'model': model_name,
                'accuracy': accuracy,
                'precision': precision,
                'recall': recall,
                'f1': f1,
                'training_time': training_time
            })

            if accuracy > best_accuracy:
                best_accuracy = accuracy
                best_model = grid_search.best_estimator_

        return best_model, best_accuracy, metrics
    except Exception as e:
        logging.error(f"模型训练出错: {str(e)}", exc_info=True)
        return None, 0, []

# ⑥ 模型部署
def model_deployment(model):
    if model is None:
        return "模型部署失败，请检查日志。"
    try:
        import joblib
        joblib.dump(model, 'trained_model.pkl')
        return "模型已成功部署。"
    except Exception as e:
        logging.error(f"模型部署出错: {str(e)}", exc_info=True)
        return "模型部署失败: " + str(e)

# 多中心数据联合分析
def multi_center_data_analysis(data_list):
    if not data_list:
        return None
    return pd.concat(data_list, axis=0, ignore_index=True)

# 全生命周期隐私保护初始化
def initialize_lifecycle_privacy_protection():
    return ts.context(ts.SCHEME_TYPE.CKKS, poly_modulus_degree=8192, coeff_mod_bit_sizes=[60, 40, 40, 60])

@app.route('/privacyModel.html')
def system_privacyModel():
    return render_template('功能界面/privacyModel.html')

@app.route('/privacy-modeling', methods=['POST'])
def privacy_modeling():
    global progress
    with lock:
        progress['current'] = 0
        progress['total'] = 0
        progress['status'] = 'started'
        progress['result'] = None
        progress['charts'] = []

    thread = Thread(target=run_training)
    thread.start()
    return jsonify({'message': 'Privacy modeling process started'})

@app.route('/progress')
def get_progress():
    global progress
    with lock:
        return jsonify(progress)

def run_training():
    global progress
    result = []
    charts = []
    try:
        # 需求分析
        problem, data_types, sensitive_data = requirement_analysis()
        result.append(f"问题：{problem}<br>所需数据类型：{data_types}<br>敏感数据：{sensitive_data}<br>")
        with lock:
            progress['current'] = 10
            progress['status'] = '需求分析完成'

        # 读取数据
        try:
            file_path = "data.xlsx"
            excel_data = pd.read_excel(file_path)
            center_columns = set(excel_data.columns)

            center1_data = excel_data[list(set(["温度", "压力", "振动频率", "设备故障"]) & center_columns)]
            center2_data = excel_data[list(set(["电流", "转速", "功率", "设备故障"]) & center_columns)]
            center3_data = excel_data[list(set(["湿度", "设备故障"]) & center_columns)]

            combined_data = multi_center_data_analysis([center1_data, center2_data, center3_data])
            if combined_data is None:
                raise Exception("多中心数据合并失败")

            labels = combined_data["设备故障"]
            data = combined_data.drop("设备故障", axis=1)

            result.append("数据加载成功<br>")
            with lock:
                progress['current'] = 20
                progress['status'] = '数据加载完成'

        except Exception as e:
            with lock:
                progress['result'] = f"数据加载失败: {str(e)}"
                progress['status'] = 'error'
            return

        # 隐私风险评估
        risk_level = privacy_risk_assessment(data)
        result.append(f"隐私风险等级：{risk_level}<br>")
        with lock:
            progress['current'] = 30
            progress['status'] = '隐私风险评估完成'

        # 选择隐私技术
        privacy_technology = select_privacy_technology(risk_level)
        result.append(f"选择的隐私保护技术：{privacy_technology}<br>")
        with lock:
            progress['current'] = 40
            progress['status'] = '隐私技术选择完成'

        # 数据预处理
        context = initialize_lifecycle_privacy_protection()
        preprocessed_data, context = data_preprocessing(data, privacy_technology, context)
        if preprocessed_data is None:
            with lock:
                progress['result'] = '数据预处理失败'
                progress['status'] = 'error'
            return
        result.append("数据预处理完成<br>")
        with lock:
            progress['current'] = 50
            progress['status'] = '数据预处理完成'

        # 模型训练
        model, accuracy, metrics = model_design_and_training(preprocessed_data, labels)
        if not metrics:
            with lock:
                progress['result'] = '模型训练失败'
                progress['status'] = 'error'
            return

        # 生成训练数据图表
        accuracy_data = [m['accuracy'] for m in metrics]
        training_time_data = [m['training_time'] for m in metrics]
        charts.append({
            'type': 'bar',
            'data': {
                'labels': [m['model'] for m in metrics],
                'datasets': [{
                    'label': '准确率',
                    'data': accuracy_data,
                    'backgroundColor': 'rgba(75,192,192,0.2)',
                    'borderColor': 'rgba(75,192,192,1)',
                    'borderWidth': 1
                }]
            }
        })

        charts.append({
            'type': 'line',
            'data': {
                'labels': [m['model'] for m in metrics],
                'datasets': [{
                    'label': '训练时间 (秒)',
                    'data': training_time_data,
                    'borderColor': 'rgba(255,99,132,1)',
                    'fill': False
                }]
            }
        })

        with lock:
            progress['charts'] = charts
            progress['current'] = 90
            progress['status'] = '模型训练完成'

        # 模型评估
        if model:
            result.append(f"最佳模型准确率：{accuracy:.2f}<br>")
            deployment_result = model_deployment(model)
            result.append(deployment_result)
            with lock:
                progress['result'] = ''.join(result)
                progress['status'] = 'completed'
        else:
            with lock:
                progress['result'] = '模型训练失败'
                progress['status'] = 'error'

    except Exception as e:
        with lock:
            progress['result'] = f"系统错误: {str(e)}"
            progress['status'] = 'error'
        logging.error(f"系统错误: {str(e)}", exc_info=True)

@app.route('/upload-sample', methods=['POST'])
def upload_sample():
    if 'file' not in request.files:
        return jsonify({'result': '没有文件被上传。'})

    file = request.files['file']
    if file.filename == '':
        return jsonify({'result': '没有选择文件。'})

    try:
        file_path = os.path.join(os.getcwd(), file.filename)
        file.save(file_path)
        return jsonify({'result': '文件上传成功，数据已保存到服务器。'})
    except Exception as e:
        logging.error(f"文件上传失败: {str(e)}", exc_info=True)
        return jsonify({'result': '文件上传失败，请检查日志。'})

#机器遗忘
from flask import Flask, request, jsonify, render_template
import pandas as pd
import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
import joblib
import time



# 从 Excel 文件中读取数据
data_file = '工业互联网数据.xlsx'
df = pd.read_excel(data_file)
original_data = df.values.tolist()

# 分离非数值特征和数值特征
machine_names = df['机器名称'].values
numerical_df = df.drop(['机器名称', '设备状态'], axis=1)
data = numerical_df.values
labels = df['设备状态'].values

# 数据标准化
scaler = StandardScaler()
data = scaler.fit_transform(data)

# 数据分割为10组，每组500条
num_splits = 10
subset_size = len(data) // num_splits  # 现在每组应该有500条数据


class MachineUnlearningModel:
    def __init__(self, num_splits):
        self.num_splits = num_splits
        self.submodels = []
        self.fusion_weights = None
        self.scaler = StandardScaler()
        self.feature_names = ['温度', '压力', '转速', '电流', '功率', '振动频率', '湿度']
        self.optimal_values = {
            '温度': 50.0,
            '压力': 5.0,
            '转速': 300.0,
            '电流': 12.0,
            '功率': 300.0,
            '振动频率': 50.0,
            '湿度': 50.0
        }

    def split_data(self, data, labels):
        """将数据分成多个子集"""
        data_subsets = []
        label_subsets = []
        for i in range(self.num_splits):
            start = i * subset_size
            end = (i + 1) * subset_size
            data_subsets.append(data[start:end])
            label_subsets.append(labels[start:end])
        return data_subsets, label_subsets

    def initial_train(self, data, labels):
        """初始训练所有子模型"""
        data_subsets, label_subsets = self.split_data(data, labels)

        self.submodels = []
        for i in range(self.num_splits):
            submodel = LogisticRegression(solver='liblinear', max_iter=1000)
            submodel.fit(data_subsets[i], label_subsets[i])
            self.submodels.append(submodel)

        # 初始化权重为均匀分布
        self.fusion_weights = np.ones(self.num_splits) / self.num_splits

    def unlearn(self, data_subsets, label_subsets, forget_index):
        """优化后的机器遗忘方法"""
        subset_index = forget_index // subset_size
        local_index = forget_index % subset_size

        # 只更新受影响的子模型
        affected_data = np.delete(data_subsets[subset_index], local_index, axis=0)
        affected_labels = np.delete(label_subsets[subset_index], local_index)

        # 重复训练多次取平均值
        start_time = time.perf_counter()

        n_repeats = 100  # 增加重复次数以获得更稳定的测量
        for _ in range(n_repeats):
            # 重训练受影响的子模型
            new_submodel = LogisticRegression(solver='liblinear', max_iter=1000)
            new_submodel.fit(affected_data, affected_labels)

            # 只替换受影响的子模型
            self.submodels[subset_index] = new_submodel

        end_time = time.perf_counter()

        # 计算平均时间（毫秒）
        avg_time = ((end_time - start_time) * 1000) / n_repeats
        return avg_time

    def predict(self, X):
        """使用简单平均进行预测"""
        predictions = []
        for model in self.submodels:
            pred = model.predict_proba(X)
            predictions.append(pred)
        return np.mean(predictions, axis=0)

    def predict_single(self, X):
        """预测单个样本的类别"""
        proba = self.predict(X.reshape(1, -1))
        return np.argmax(proba, axis=1)[0]

    def get_feature_importance(self, X):
        """获取特征重要性"""
        importance_scores = np.zeros(X.shape[1])
        for model in self.submodels:
            importance_scores += np.abs(model.coef_[0])
        return importance_scores / self.num_splits


# 创建模型实例并进行初始训练
unlearning_model = MachineUnlearningModel(num_splits)
unlearning_model.initial_train(data, labels)


def retrain_full_model(data, labels, delete_index):
    """完全重训练方法"""
    # 删除指定索引的数据
    new_data = np.delete(data, delete_index, axis=0)
    new_labels = np.delete(labels, delete_index)

    # 训练新模型
    start_time = time.perf_counter()

    n_repeats = 100  # 增加重复次数以获得更稳定的测量
    model = None
    for _ in range(n_repeats):
        model = LogisticRegression(solver='liblinear', max_iter=1000)
        model.fit(new_data, new_labels)

    end_time = time.perf_counter()

    # 计算平均时间（毫秒）
    avg_time = ((end_time - start_time) * 1000) / n_repeats
    return avg_time, model


@app.route('/machineForget.html')
def machineForget_index():
    return render_template('功能界面/machineForget.html', deleted_info=None)


@app.route('/forget', methods=['POST'])
def forget_data():
    data_index = request.json.get('数据索引')
    if data_index is None or data_index < 0 or data_index >= len(data):
        return jsonify({"错误信息": "无效的数据索引"}), 400

    # 获取数据子集
    data_subsets, label_subsets = unlearning_model.split_data(data, labels)

    # 计算两种方法的训练时间和获取模型
    retrain_time, retrain_model = retrain_full_model(data, labels, data_index)
    forget_time = unlearning_model.unlearn(data_subsets, label_subsets, data_index)

    # 获取原始特征数据（未标准化）
    original_features = numerical_df.values[data_index]

    # 获取被遗忘数据的预测结果
    test_data = data[data_index].reshape(1, -1)
    retrain_pred = retrain_model.predict_proba(test_data)[0]
    forget_pred = unlearning_model.predict(test_data)[0]

    # 计算模型在整个数据集上的预测准确度
    retrain_accuracy = np.mean(retrain_model.predict(data) == labels)
    forget_predictions = np.array([unlearning_model.predict_single(x) for x in data])
    forget_accuracy = np.mean(forget_predictions == labels)

    # 计算特征重要性
    retrain_importance = np.abs(retrain_model.coef_[0])
    forget_importance = unlearning_model.get_feature_importance(data)

    # 准备返回数据
    deleted_info = {
        'index': data_index,
        'retrain_time': retrain_time,
        'forget_time': forget_time,
        'features': unlearning_model.feature_names,
        'original_features': original_features.tolist(),
        'retrain_pred': retrain_pred.tolist(),
        'forget_pred': forget_pred.tolist(),
        'retrain_accuracy': float(retrain_accuracy),
        'forget_accuracy': float(forget_accuracy),
        'retrain_importance': retrain_importance.tolist(),
        'forget_importance': forget_importance.tolist(),
        'optimal_values': list(unlearning_model.optimal_values.values())
    }

    return jsonify({
        "消息": "数据遗忘成功",
        "deleted_info": deleted_info
    })

if __name__ == '__main__':
    init_db()  # 初始化数据库
    app.run(port=9000)