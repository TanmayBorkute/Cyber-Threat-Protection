
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Server, Cpu, HardDrive, Wifi, CheckCircle, AlertCircle } from 'lucide-react';

const SystemStatus = () => {
  const systemMetrics = [
    { name: 'CPU Usage', value: 67, status: 'normal', icon: Cpu },
    { name: 'Memory', value: 84, status: 'warning', icon: HardDrive },
    { name: 'Network', value: 45, status: 'normal', icon: Wifi },
    { name: 'Storage', value: 23, status: 'normal', icon: Server }
  ];

  const services = [
    { name: 'Threat Detection Engine', status: 'online', uptime: '99.9%' },
    { name: 'Network Scanner', status: 'online', uptime: '99.7%' },
    { name: 'Behavioral Analysis', status: 'online', uptime: '99.8%' },
    { name: 'Alert System', status: 'online', uptime: '100%' },
    { name: 'Log Aggregator', status: 'maintenance', uptime: '98.9%' }
  ];

  const getStatusColor = (value, status) => {
    if (status === 'warning' || value > 80) return 'text-yellow-400';
    if (value > 60) return 'text-orange-400';
    return 'text-green-400';
  };

  const getProgressColor = (value, status) => {
    if (status === 'warning' || value > 80) return 'bg-yellow-400';
    if (value > 60) return 'bg-orange-400';
    return 'bg-green-400';
  };

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20 h-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Server className="w-5 h-5 text-cyber-green" />
          <span>System Status</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* System Metrics */}
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">System Resources</h4>
          <div className="space-y-4">
            {systemMetrics.map((metric, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <metric.icon className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{metric.name}</span>
                  </div>
                  <span className={`text-sm font-medium ${getStatusColor(metric.value, metric.status)}`}>
                    {metric.value}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${getProgressColor(metric.value, metric.status)} transition-all duration-300`}
                    style={{ width: `${metric.value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Service Status */}
        <div>
          <h4 className="text-sm font-semibold text-gray-300 mb-3">Service Health</h4>
          <div className="space-y-2">
            {services.map((service, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-cyber-darker/30 rounded-lg">
                <div className="flex items-center space-x-2">
                  {service.status === 'online' ? (
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-yellow-400" />
                  )}
                  <span className="text-sm text-gray-300">{service.name}</span>
                </div>
                <div className="text-right">
                  <div className={`text-xs px-2 py-1 rounded-full ${
                    service.status === 'online' 
                      ? 'bg-green-900/50 text-green-400' 
                      : 'bg-yellow-900/50 text-yellow-400'
                  }`}>
                    {service.status}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{service.uptime}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 gap-3">
          <div className="bg-cyber-darker/50 p-3 rounded-lg text-center">
            <p className="text-xs text-gray-400">System Uptime</p>
            <p className="text-lg font-bold text-cyber-green">127 days</p>
          </div>
          <div className="bg-cyber-darker/50 p-3 rounded-lg text-center">
            <p className="text-xs text-gray-400">Last Security Update</p>
            <p className="text-sm font-medium text-cyber-blue">2 hours ago</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SystemStatus;
