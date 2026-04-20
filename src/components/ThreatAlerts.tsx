
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bell, AlertTriangle, Shield, Clock, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ThreatAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  const generateAlerts = () => {
    const alertTypes = [
      { type: 'Intrusion Attempt', severity: 'critical', description: 'Multiple failed login attempts detected' },
      { type: 'Malware Signature', severity: 'high', description: 'Suspicious file behavior identified' },
      { type: 'Data Exfiltration', severity: 'critical', description: 'Unusual outbound data transfer' },
      { type: 'Phishing Attempt', severity: 'medium', description: 'Suspicious email links detected' },
      { type: 'Port Scanning', severity: 'low', description: 'Network reconnaissance activity' },
      { type: 'DDoS Pattern', severity: 'high', description: 'Traffic spike from multiple sources' }
    ];

    const newAlerts = [];
    for (let i = 0; i < 8; i++) {
      const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      const timestamp = new Date(Date.now() - Math.random() * 3600000 * 24).toLocaleString();
      newAlerts.push({
        id: i,
        ...alert,
        timestamp,
        acknowledged: Math.random() > 0.7
      });
    }
    return newAlerts;
  };

  useEffect(() => {
    setAlerts(generateAlerts());
  }, []);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-500/10';
      case 'high': return 'border-orange-500 bg-orange-500/10';
      case 'medium': return 'border-yellow-500 bg-yellow-500/10';
      case 'low': return 'border-green-500 bg-green-500/10';
      default: return 'border-gray-500 bg-gray-500/10';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-yellow-400" />;
      default:
        return <Shield className="w-4 h-4 text-green-400" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'unacknowledged') return !alert.acknowledged;
    return alert.severity === filter;
  });

  const acknowledgeAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ));
  };

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-cyber-orange" />
            <span>Threat Alerts</span>
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {alerts.filter(a => !a.acknowledged).length}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="bg-cyber-darker text-white text-sm border border-cyber-blue/20 rounded px-2 py-1"
            >
              <option value="all">All</option>
              <option value="unacknowledged">Unacknowledged</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredAlerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`p-3 border-l-4 rounded-lg ${getSeverityColor(alert.severity)} ${
                alert.acknowledged ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  {getSeverityIcon(alert.severity)}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-semibold text-white">{alert.type}</h4>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        alert.severity === 'critical' ? 'bg-red-900/50 text-red-400' :
                        alert.severity === 'high' ? 'bg-orange-900/50 text-orange-400' :
                        alert.severity === 'medium' ? 'bg-yellow-900/50 text-yellow-400' :
                        'bg-green-900/50 text-green-400'
                      }`}>
                        {alert.severity.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{alert.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
                  </div>
                </div>
                {!alert.acknowledged && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => acknowledgeAlert(alert.id)}
                    className="text-xs border-cyber-blue/30 text-cyber-blue hover:bg-cyber-blue/10"
                  >
                    Acknowledge
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {filteredAlerts.length === 0 && (
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-400">No alerts matching current filter</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ThreatAlerts;
