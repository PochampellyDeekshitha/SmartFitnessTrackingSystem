# 🏃‍♂️ Smart Fitness Tracking System (Real-Time)

## 📌 Overview

The Smart Fitness Tracking System is a real-time data streaming application that monitors fitness parameters such as heart rate, steps, calories, and distance. The system uses distributed streaming technologies to process and visualize data with low latency, enabling real-time insights and alerts.

---

## 🎯 Features

* 📡 Real-time data streaming using Apache Kafka
* ⚡ Low-latency processing with Apache Spark Streaming
* 📊 Live dashboard with charts and metrics
* 🚨 Alert system for abnormal heart rate
* 🔄 Continuous data generation and monitoring
* 🌐 Interactive frontend using React

---

## 🏗️ Architecture

**Data Producer → Kafka → Spark Streaming → Flask Backend → React Frontend**

---

## 🧰 Technologies Used

* Python (Data Producer)
* Apache Kafka (Streaming Platform)
* Apache Spark Streaming (Processing Engine)
* Flask (Backend API)
* React.js (Frontend Dashboard)
* Chart.js (Visualization)

---

## 📊 Dataset

The system uses a **synthetic dataset** generated in real-time to simulate wearable device data:

* Heart Rate (60–130 bpm)
* Steps (0–20)
* Calories (1–10)
* Distance (0.1–1.0 km)

---

## ⚙️ Setup Instructions

### 1️⃣ Start Kafka Server

```bash
cd C:\kafka
bin\windows\kafka-server-start.bat config\kraft\server.properties
```

---

### 2️⃣ Create Topic

```bash
bin\windows\kafka-topics.bat --create --topic fitness_data --bootstrap-server localhost:9092 --partitions 1 --replication-factor 1
```

---

### 3️⃣ Run Producer

```bash
cd producer
py -3.10 producer.py
```

---

### 4️⃣ Run Spark Streaming

```bash
spark-submit consumer.py
```

---

### 5️⃣ Run Flask Backend

```bash
cd backend
py app.py
```

---

### 6️⃣ Run React Frontend

```bash
cd frontend
npm start
```

---

## 🔄 Data Flow

1. Python producer generates fitness data
2. Data is sent to Kafka topic (`fitness_data`)
3. Spark Streaming processes data in real time
4. Flask backend stores and serves data
5. React dashboard displays live updates

---

## 📈 Results

* Real-time data processing with low latency
* Accurate alert generation for abnormal heart rate
* Stable system performance under continuous streaming
* Interactive visualization of fitness metrics

---

## 🚀 Future Scope

* Integration with real wearable devices
* Machine learning for predictive analytics
* Cloud deployment for scalability
* Mobile application development
* Enhanced security and healthcare integration


Kill Java processes
taskkill /F /IM java.exe


🔥 STEP 1: Kill everything
taskkill /F /IM java.exe

🔥 STEP 2: Start Kafka (VERY IMPORTANT)
cd C:\kafka
bin\windows\kafka-server-start.bat config\kraft\server.properties
👉 Wait 10–15 seconds

🔥 STEP 3: Start Backend
cd Desktop\Smart-Fitness-System\backend
py -3.10 app.py

🔥 STEP 4: Start Producer
cd Desktop\Smart-Fitness-System\producer
py -3.10 producer.py

🔥 STEP 5: Start Spark
cd Desktop\Smart-Fitness-System\spark
py -3.10 consumer.py

Output in http://127.0.0.1:5000/data

🔥 STEP 6: Start frontend
PS C:\Users\91768\OneDrive\Desktop\Smart-Fitness-System\frontend>npm start

