import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const token = localStorage.getItem("token");
  const [stats, setStats] = useState(null);

  const fetchStats = async () => {
    try {
      const { data } = await axios.get("https://taskflowproject-backend.vercel.app/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setStats(data.stats);
      }
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  if (!stats) {
    return <p style={{ color: "white", textAlign: "center" }}>Loading...</p>;
  }

  const BarData = [
    { name: "Users", value: stats.totalUsers },
    { name: "Projects", value: stats.totalProjects },
    { name: "Tasks", value: stats.totalTasks },
    { name: "Leaders", value: stats.totalLeaders },
    { name: "Members", value: stats.totalMembers },
  ];

  const pieData = [
    { name: "Completed", value: stats.avgProgress },
    { name: "Remaining", value: 100 - stats.avgProgress },
  ];

  const COLORS = ["#FFD700", "#8884d8"]; // gold + purple contrast

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <div className="flex-content">
          <div className="content">
            <p>
              <strong>Total Users</strong>
              <br />
              <br /> {stats.totalUsers}
            </p>
          </div>
          <div className="content">
            <p>
              <strong>Total Projects</strong>
              <br />
              <br /> {stats.totalProjects}
            </p>
          </div>
          <div className="content">
            <p>
              <strong>Total Tasks</strong>
              <br />
              <br /> {stats.totalTasks}
            </p>
          </div>
        </div>

        <div className="flex-content">
          <div className="content">
            <p>
              <strong>Leaders</strong>
              <br />
              <br /> {stats.totalLeaders}
            </p>
          </div>
          <div className="content">
            <p>
              <strong>Members</strong>
              <br />
              <br /> {stats.totalMembers}
            </p>
          </div>
          <div className="content">
            <p>
              <strong>Average Progress</strong>
              <br />
              <br /> {stats.avgProgress}%
            </p>
          </div>
        </div>
      </div>

      <div className="graph">
        <div className="graph-box">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={BarData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#FFD700" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="graph-box">
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={120}
                fill="#FFD700"
                dataKey="value"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
