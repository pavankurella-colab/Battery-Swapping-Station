import React from "react";
import { useData } from "@/contexts/DataContext";
import MetricCard from "@/components/MetricCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { dailySwapData, batteryHealthDistribution } from "@/lib/mockData";
import { BarChart3, TrendingUp, DollarSign, ArrowLeftRight } from "lucide-react";

const PIE_COLORS = ["hsl(152,70%,45%)", "hsl(210,80%,55%)", "hsl(38,92%,55%)", "hsl(0,80%,60%)", "hsl(252,85%,60%)"];

const AdminAnalytics = () => {
  const { swaps, billing } = useData();
  const totalRevenue = billing.reduce((a, b) => a + b.amount, 0);
  const avgSwapFee = totalRevenue / (billing.length || 1);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-display font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm">System-wide performance metrics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <MetricCard title="Weekly Swaps" value={dailySwapData.reduce((a, b) => a + b.swaps, 0)} icon={ArrowLeftRight} variant="primary" trend={{ value: 15, positive: true }} />
        <MetricCard title="Weekly Revenue" value={`$${dailySwapData.reduce((a, b) => a + b.revenue, 0).toFixed(2)}`} icon={DollarSign} trend={{ value: 18.3, positive: true }} />
        <MetricCard title="Avg Swap Fee" value={`$${avgSwapFee.toFixed(2)}`} icon={TrendingUp} />
        <MetricCard title="Total Records" value={swaps.length} icon={BarChart3} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Daily Swap Volume</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailySwapData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230,20%,90%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(230,20%,90%)", fontSize: 12 }} />
                <Bar dataKey="swaps" fill="hsl(252,85%,60%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardHeader><CardTitle className="font-display text-lg">Revenue Trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailySwapData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(230,20%,90%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: "0.75rem", border: "1px solid hsl(230,20%,90%)", fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" stroke="hsl(220,70%,55%)" strokeWidth={2} dot={{ fill: "hsl(220,70%,55%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-card">
        <CardHeader><CardTitle className="font-display text-lg">Battery Health Distribution</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={batteryHealthDistribution} dataKey="count" nameKey="range" cx="50%" cy="50%" outerRadius={110} innerRadius={60} label={({ range, count }) => `${range}: ${count}`}>
                {batteryHealthDistribution.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminAnalytics;
