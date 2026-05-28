import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "./App.css";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

function App() {
  const [latest, setLatest] = useState(null);
  const [labels, setLabels] = useState([]);
  const [heartRate, setHeartRate] = useState([]);
  const [steps, setSteps] = useState([]);
  const [calories, setCalories] = useState([]);
  const [distance, setDistance] = useState([]);
  const [startTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      axios.get("http://127.0.0.1:5000/data")
        .then(res => {
          const last = res.data.slice(-1)[0];

          if (last) {
            setLatest(last);

            setLabels(prev => [...prev, new Date().toLocaleTimeString()].slice(-10));
            setHeartRate(prev => [...prev, last.heart_rate].slice(-10));
            setSteps(prev => [...prev, last.steps].slice(-10));
            setCalories(prev => [...prev, last.calories].slice(-10));
            setDistance(prev => [...prev, last.distance].slice(-10));
          }
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // 🔥 STATUS
  const getStatus = (hr) => {
    if (hr > 130) return { text: "CRITICAL 🚨", color: "#8B0000" };
    if (hr > 110) return { text: "HIGH ⚠️", color: "#ff4d4d" };
    if (hr > 90) return { text: "MODERATE ⚡", color: "#ffa500" };
    return { text: "NORMAL ✅", color: "#28a745" };
  };

  // 🤖 AI SUGGESTION
  const getSuggestion = (hr, steps) => {
    if (hr > 130) return "🚨 Immediate rest required!";
    if (hr > 110) return "⚠️ Slow down and relax";
    if (steps < 3) return "🚶 Start moving!";
    return "✅ You are doing great!";
  };

  // 🟢 ACTIVITY STATUS
  const getActivity = (steps) => {
    if (steps > 10) return "🟢 Active";
    if (steps === 0) return "⚪ Idle";
    return "🟠 Light Activity";
  };

  // 📊 SUMMARY
  const avgHeart =
    heartRate.length > 0
      ? (heartRate.reduce((a, b) => a + b, 0) / heartRate.length).toFixed(1)
      : 0;

  const totalSteps = steps.reduce((a, b) => a + b, 0);
  const totalCalories = calories.reduce((a, b) => a + b, 0);

  const timer = Math.floor((new Date() - startTime) / 1000);

  const createChart = (label, data, color) => ({
    labels,
    datasets: [
      {
        label,
        data,
        borderColor: color,
        tension: 0.4
      }
    ]
  });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>

      {/* HEADER */}
      <div className="header">
        🏃 Smart Fitness Dashboard
      </div>

      {latest && (
        <>
          {/* 🔥 CARDS */}
          <div className="stats">

            <motion.div className="card red" whileHover={{ scale: 1.1 }}>
              ❤️ {latest.heart_rate}
              <span>{getStatus(latest.heart_rate).text}</span>
            </motion.div>

            <motion.div className="card blue" whileHover={{ scale: 1.1 }}>
              👣 {latest.steps}
              <span>Steps</span>
            </motion.div>

            <motion.div className="card orange" whileHover={{ scale: 1.1 }}>
              🔥 {latest.calories}
              <span>Calories</span>
            </motion.div>

            <motion.div className="card green" whileHover={{ scale: 1.1 }}>
              📏 {latest.distance}
              <span>Distance</span>
            </motion.div>

          </div>

          {/* 📊 SUMMARY */}
          <div className="info">
            📈 Avg HR: <b>{avgHeart}</b> |
            👣 Total Steps: <b>{totalSteps}</b> |
            🔥 Calories: <b>{totalCalories}</b> |
            ⏱ Time: <b>{timer}s</b>
          </div>

          {/* 🧠 AI + STATUS */}
          <div className="info">
            💡 {getSuggestion(latest.heart_rate, latest.steps)} |
            🧍 Status: {getActivity(latest.steps)}
          </div>

          {/* 🚨 ALERT */}
          {latest.heart_rate > 110 && (
            <motion.div
              className="alert"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              🚨 High Heart Rate Alert!
            </motion.div>
          )}
        </>
      )}

      {/* 📊 GRAPHS */}
      <div className="graphs">

        <motion.div className="graph-card">
          <h3>❤️ Heart Rate</h3>
          <Line data={createChart("Heart Rate", heartRate, "#ff4d4d")} />
        </motion.div>

        <motion.div className="graph-card">
          <h3>👣 Steps</h3>
          <Line data={createChart("Steps", steps, "#007bff")} />
        </motion.div>

        <motion.div className="graph-card">
          <h3>🔥 Calories</h3>
          <Line data={createChart("Calories", calories, "#ff9900")} />
        </motion.div>

        <motion.div className="graph-card">
          <h3>📏 Distance</h3>
          <Line data={createChart("Distance", distance, "#28a745")} />
        </motion.div>

      </div>

    </motion.div>
  );
}

export default App;