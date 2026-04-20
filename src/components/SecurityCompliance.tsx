
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, AlertCircle, Clock } from 'lucide-react';

const SecurityCompliance = () => {
  const complianceFrameworks = [
    { name: 'SOC 2', status: 'compliant', score: 98, lastAudit: '2024-01-15' },
    { name: 'ISO 27001', status: 'compliant', score: 95, lastAudit: '2024-02-20' },
    { name: 'GDPR', status: 'partial', score: 87, lastAudit: '2024-03-10' },
    { name: 'HIPAA', status: 'non-compliant', score: 72, lastAudit: '2024-01-30' },
    { name: 'PCI DSS', status: 'compliant', score: 92, lastAudit: '2024-02-15' }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'compliant': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'partial': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'non-compliant': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'compliant': return 'text-green-400';
      case 'partial': return 'text-yellow-400';
      case 'non-compliant': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2 text-white">
          <Shield className="w-5 h-5 text-cyber-green" />
          <span>Security Compliance</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="bg-green-900/20 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Compliant</p>
            <p className="text-xl font-bold text-green-400">
              {complianceFrameworks.filter(f => f.status === 'compliant').length}
            </p>
          </div>
          <div className="bg-yellow-900/20 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Partial</p>
            <p className="text-xl font-bold text-yellow-400">
              {complianceFrameworks.filter(f => f.status === 'partial').length}
            </p>
          </div>
          <div className="bg-red-900/20 p-3 rounded-lg">
            <p className="text-xs text-gray-400">Non-Compliant</p>
            <p className="text-xl font-bold text-red-400">
              {complianceFrameworks.filter(f => f.status === 'non-compliant').length}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {complianceFrameworks.map((framework, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-cyber-darker/30 rounded-lg">
              <div className="flex items-center space-x-3">
                {getStatusIcon(framework.status)}
                <div>
                  <p className="text-sm font-medium text-white">{framework.name}</p>
                  <p className="text-xs text-gray-400">Last audit: {framework.lastAudit}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${getStatusColor(framework.status)}`}>
                  {framework.status.replace('-', ' ').toUpperCase()}
                </p>
                <p className={`text-xs ${getScoreColor(framework.score)}`}>
                  Score: {framework.score}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default SecurityCompliance;
