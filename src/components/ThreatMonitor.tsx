
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AlertTriangle, Shield, Activity } from 'lucide-react';

const ThreatMonitor = () => {
  const [threatData, setThreatData] = useState([]);

  useEffect(() => {
    // Simulate real-time threat data
    const generateThreatData = () => {
      const data = [];
      const now = new Date();
      for (let i = 23; i >= 0; i--) {
        const time = new Date(now.getTime() - i * 60 * 60 * 1000);
        data.push({
          time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          threats: Math.floor(Math.random() * 50) + 10,
          blocked: Math.floor(Math.random() * 45) + 15,
          suspicious: Math.floor(Math.random() * 20) + 5
        });
      }
      return data;
    };

    setThreatData(generateThreatData());
    
    const interval = setInterval(() => {
      setThreatData(generateThreatData());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentThreats = [
    { type: 'DDoS Attack', severity: 'High', source: '192.168.1.100', time: '2 min ago', status: 'active' },
    { type: 'Malware Detection', severity: 'Critical', source: '10.0.0.45', time: '5 min ago', status: 'blocked' },
    { type: 'Suspicious Login', severity: 'Medium', source: '172.16.0.22', time: '8 min ago', status: 'investigating' },
    { type: 'Port Scan', severity: 'Low', source: '203.0.113.15', time: '12 min ago', status: 'monitored' }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return 'text-red-400';
      case 'High': return 'text-orange-400';
      case 'Medium': return 'text-yellow-400';
      case 'Low': return 'text-green-400';
      default: return 'text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-red-500';
      case 'blocked': return 'bg-green-500';
      case 'investigating': return 'bg-yellow-500';
      case 'monitored': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20 h-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Activity className="w-5 h-5 text-cyber-blue" />
          <span>Real-Time Threat Monitor</span>
          <div className="ml-auto flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyber-green rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-400">Live</span>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Threat Timeline Chart */}
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={threatData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" stroke="#64748B" fontSize={12} />
              <YAxis stroke="#64748B" fontSize={12} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0F172A', 
                  border: '1px solid #00F5FF', 
                  borderRadius: '8px',
                  color: '#fff'
                }} 
              />
              <Area 
                type="monotone" 
                dataKey="threats" 
                stackId="1" 
                stroke="#EF4444" 
                fill="#EF4444" 
                fillOpacity={0.3}
                name="Threats Detected"
              />
              <Area 
                type="monotone" 
                dataKey="blocked" 
                stackId="2" 
                stroke="#10B981" 
                fill="#10B981" 
                fillOpacity={0.3}
                name="Threats Blocked"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Current Threats List */}
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Active Threats</h4>
          <div className="space-y-2">
            {currentThreats.map((threat, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-cyber-darker/50 rounded-lg border border-cyber-blue/10 hover:border-cyber-blue/30 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${getStatusColor(threat.status)}`}></div>
                  <div>
                    <p className="text-sm font-medium text-white">{threat.type}</p>
                    <p className="text-xs text-gray-400">{threat.source}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-medium ${getSeverityColor(threat.severity)}`}>
                    {threat.severity}
                  </p>
                  <p className="text-xs text-gray-500">{threat.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ThreatMonitor;

