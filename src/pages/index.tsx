
import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Activity, Eye, Database, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ThreatMonitor from '@/components/ThreatMonitor';
import NetworkAnalytics from '@/components/NetworkAnalytics';
import SystemStatus from '@/components/SystemStatus';
import ThreatAlerts from '@/components/ThreatAlerts';
import VulnerabilityScanner from '@/components/VulnerabilityScanner';
import SecurityCompliance from '@/components/SecurityCompliance';
import IncidentResponse from '@/components/IncidentResponse';

const Index = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      title: 'Threats Detected',
      value: '1,247',
      change: '+23',
      icon: AlertTriangle,
      color: 'text-cyber-red'
    },
    {
      title: 'Protected Assets',
      value: '98.7%',
      change: '+0.3%',
      icon: Shield,
      color: 'text-cyber-green'
    },
    {
      title: 'Active Monitoring',
      value: '24/7',
      change: 'Online',
      icon: Activity,
      color: 'text-cyber-blue'
    },
    {
      title: 'Detection Rate',
      value: '99.4%',
      change: '+1.2%',
      icon: Eye,
      color: 'text-cyber-purple'
    }
  ];

  return (
    <div className="min-h-screen bg-cyber-darker text-white">
      {/* Header */}
      <header className="bg-cyber-dark border-b border-cyber-blue/20 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
                CyberThreats Detector
              </h1>
              <p className="text-gray-400 text-sm">Advanced Threat Detection & Response</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-sm">System Time</p>
            <p className="text-cyber-blue font-mono">
              {currentTime.toLocaleString()}
            </p>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-cyber-dark/50 border-cyber-blue/20 hover:border-cyber-blue/40 transition-all duration-300 hover:animate-pulse-glow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${stat.color}`}>{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r from-cyber-dark to-cyber-blue/20 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Threat Monitor - Takes 2 columns */}
          <div className="lg:col-span-2">
            <ThreatMonitor />
          </div>
          
          {/* System Status */}
          <div>
            <SystemStatus />
          </div>
        </div>

        {/* Secondary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Network Analytics */}
          <NetworkAnalytics />
          
          {/* Threat Alerts */}
          <ThreatAlerts />
        </div>

        {/* New Enhanced Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Vulnerability Scanner */}
          <VulnerabilityScanner />
          
          {/* Security Compliance */}
          <SecurityCompliance />
          
          {/* Incident Response */}
          <IncidentResponse />
        </div>

        {/* Features Section */}
        <div className="mt-12">
          <h2 className="text-xl font-bold text-center mb-8 bg-gradient-to-r from-cyber-blue to-cyber-purple bg-clip-text text-transparent">
            Advanced Detection Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-cyber-dark/30 border-cyber-blue/20 hover:border-cyber-blue/40 transition-all duration-300 hover:animate-float">
              <CardContent className="p-6 text-center">
                <Database className="w-12 h-12 text-cyber-blue mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Data Collection</h3>
                <p className="text-gray-400">Comprehensive gathering of network logs, system events, and user activities for robust threat analysis.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-cyber-dark/30 border-cyber-purple/20 hover:border-cyber-purple/40 transition-all duration-300 hover:animate-float" style={{ animationDelay: '0.5s' }}>
              <CardContent className="p-6 text-center">
                <Zap className="w-12 h-12 text-cyber-purple mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">ML-Powered Detection</h3>
                <p className="text-gray-400">Advanced machine learning algorithms for detecting both known and emerging cyber threats in real-time.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-cyber-dark/30 border-cyber-green/20 hover:border-cyber-green/40 transition-all duration-300 hover:animate-float" style={{ animationDelay: '1s' }}>
              <CardContent className="p-6 text-center">
                <Activity className="w-12 h-12 text-cyber-green mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Real-Time Monitoring</h3>
                <p className="text-gray-400">Continuous 24/7 monitoring with instant alerting for immediate threat response and mitigation.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
