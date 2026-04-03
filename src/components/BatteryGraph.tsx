import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

const BatteryGraph = ({ data }: any) => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="time" />
          <YAxis />

          <Tooltip />
          <Legend />

          <Line type="monotone" dataKey="soc" name="Charge %" />
          <Line type="monotone" dataKey="soh" name="Health %" />
          <Line type="monotone" dataKey="temp" name="Temp °C" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BatteryGraph;