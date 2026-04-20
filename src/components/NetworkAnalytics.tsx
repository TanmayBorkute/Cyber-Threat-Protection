
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Network, TrendingUp } from 'lucide-react';

const NetworkAnalytics = () => {
  const trafficData = [
    { name: 'HTTP', value: 45, color: '#00F5FF' },
    { name: 'HTTPS', value: 30, color: '#10B981' },
    { name: 'FTP', value: 15, color: '#F59E0B' },
    { name: 'SSH', value: 10, color: '#EF4444' }
  ];

  const hourlyData = [
    { hour: '00:00', normal: 120, anomalous: 5 },
    { hour: '04:00', normal: 80, anomalous: 2 },
    { hour: '08:00', normal: 200, anomalous: 8 },
    { hour: '12:00', normal: 300, anomalous: 15 },
    { hour: '16:00', normal: 250, anomalous: 12 },
    { hour: '20:00', normal: 180, anomalous: 7 }
  ];

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Network className="w-5 h-5 text-cyber-purple" />
          <span>Network Analytics</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Protocol Distribution */}
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Protocol Distribution</h4>
          <div className="h-48 flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    border: '1px solid #00F5FF', 
                    borderRadius: '8px',
                    color: '#fff'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {trafficData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-xs text-gray-400">{item.name}: {item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hourly Traffic Analysis */}
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Traffic Analysis (24h)</h4>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="hour" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0F172A', 
                    border: '1px solid #00F5FF', 
                    borderRadius: '8px',
                    color: '#fff'
                  }} 
                />
                <Bar dataKey="normal" fill="#10B981" name="Normal Traffic" />
                <Bar dataKey="anomalous" fill="#EF4444" name="Anomalous Traffic" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-cyber-darker/50 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Bandwidth Usage</p>
            <p className="text-lg font-bold text-cyber-blue">847.3 GB</p>
            <p className="text-xs text-green-400">+12% from yesterday</p>
          </div>
          <div className="bg-cyber-darker/50 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Anomaly Rate</p>
            <p className="text-lg font-bold text-cyber-orange">2.4%</p>
            <p className="text-xs text-red-400">+0.3% from average</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NetworkAnalytics;
