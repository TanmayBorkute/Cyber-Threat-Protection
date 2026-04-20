
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Users, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const IncidentResponse = () => {
  const [incidents, setIncidents] = useState([
    {
      id: 'INC-001',
      title: 'Suspicious Login Activity',
      severity: 'medium',
      status: 'investigating',
      assignee: 'Security Team Alpha',
      created: '2024-05-25 14:30',
      description: 'Multiple failed login attempts from unusual IP ranges'
    },
    {
      id: 'INC-002',
      title: 'Malware Detection',
      severity: 'high',
      status: 'contained',
      assignee: 'Security Team Beta',
      created: '2024-05-25 12:15',
      description: 'Trojan detected on workstation in accounting department'
    },
    {
      id: 'INC-003',
      title: 'Data Exfiltration Attempt',
      severity: 'critical',
      status: 'active',
      assignee: 'Incident Commander',
      created: '2024-05-25 16:45',
      description: 'Unusual outbound traffic patterns detected'
    }
  ]);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'border-red-500 bg-red-500/10 text-red-400';
      case 'high': return 'border-orange-500 bg-orange-500/10 text-orange-400';
      case 'medium': return 'border-yellow-500 bg-yellow-500/10 text-yellow-400';
      case 'low': return 'border-green-500 bg-green-500/10 text-green-400';
      default: return 'border-gray-500 bg-gray-500/10 text-gray-400';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-red-900/50 text-red-400';
      case 'investigating': return 'bg-yellow-900/50 text-yellow-400';
      case 'contained': return 'bg-blue-900/50 text-blue-400';
      case 'resolved': return 'bg-green-900/50 text-green-400';
      default: return 'bg-gray-900/50 text-gray-400';
    }
  };

  const updateIncidentStatus = (id, newStatus) => {
    setIncidents(incidents.map(inc => 
      inc.id === id ? { ...inc, status: newStatus } : inc
    ));
  };

  return (
    <Card className="bg-cyber-dark/50 border-cyber-blue/20">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-cyber-orange" />
            <span>Incident Response</span>
            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {incidents.filter(i => i.status === 'active').length} Active
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-4 gap-2 text-center">
          <div className="bg-red-900/20 p-2 rounded">
            <p className="text-xs text-gray-400">Active</p>
            <p className="text-lg font-bold text-red-400">{incidents.filter(i => i.status === 'active').length}</p>
          </div>
          <div className="bg-yellow-900/20 p-2 rounded">
            <p className="text-xs text-gray-400">Investigating</p>
            <p className="text-lg font-bold text-yellow-400">{incidents.filter(i => i.status === 'investigating').length}</p>
          </div>
          <div className="bg-blue-900/20 p-2 rounded">
            <p className="text-xs text-gray-400">Contained</p>
            <p className="text-lg font-bold text-blue-400">{incidents.filter(i => i.status === 'contained').length}</p>
          </div>
          <div className="bg-green-900/20 p-2 rounded">
            <p className="text-xs text-gray-400">Resolved</p>
            <p className="text-lg font-bold text-green-400">{incidents.filter(i => i.status === 'resolved').length}</p>
          </div>
        </div>

        <div className="space-y-3">
          {incidents.map((incident) => (
            <div key={incident.id} className={`p-3 border-l-4 rounded-lg ${getSeverityColor(incident.severity)}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-semibold text-white">{incident.id}</h4>
                    <span className={`text-xs px-2 py-1 rounded ${getStatusColor(incident.status)}`}>
                      {incident.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300">{incident.title}</p>
                  <p className="text-xs text-gray-400 mt-1">{incident.description}</p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Users className="w-3 h-3" />
                      <span>{incident.assignee}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{incident.created}</span>
                    </span>
                  </div>
                </div>
                <div className="flex flex-col space-y-1 ml-4">
                  {incident.status === 'active' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => updateIncidentStatus(incident.id, 'investigating')}
                      className="text-xs border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                    >
                      Investigate
                    </Button>
                  )}
                  {incident.status === 'investigating' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => updateIncidentStatus(incident.id, 'contained')}
                      className="text-xs border-blue-500 text-blue-400 hover:bg-blue-500/10"
                    >
                      Contain
                    </Button>
                  )}
                  {incident.status === 'contained' && (
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => updateIncidentStatus(incident.id, 'resolved')}
                      className="text-xs border-green-500 text-green-400 hover:bg-green-500/10"
                    >
                      Resolve
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default IncidentResponse;
