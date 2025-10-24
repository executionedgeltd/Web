/**
 * Executive Analytics Component for Manage360
 * High-level business metrics and performance indicators for executives
 */
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { TrendingUp, TrendingDown, Target, DollarSign, Users, Clock } from 'lucide-react';

interface KPI {
  title: string;
  value: string;
  change: number;
  target: string;
  icon: React.ComponentType<any>;
  color: string;
  trend: 'up' | 'down';
}

interface ProjectStatus {
  name: string;
  client: string;
  progress: number;
  status: 'on-track' | 'at-risk' | 'delayed';
  budget: string;
  timeline: string;
}

/**
 * ExecutiveAnalytics Component
 * Displays key performance indicators and executive-level metrics
 */
export function ExecutiveAnalytics() {
  // Mock KPI data
  const kpis: KPI[] = [
    {
      title: 'Revenue Growth',
      value: '$2.8M',
      change: 12.5,
      target: '$3.0M',
      icon: DollarSign,
      color: 'text-green-500',
      trend: 'up'
    },
    {
      title: 'Client Satisfaction',
      value: '94%',
      change: 3.2,
      target: '95%',
      icon: Users,
      color: 'text-blue-500',
      trend: 'up'
    },
    {
      title: 'Project Delivery',
      value: '88%',
      change: -2.1,
      target: '90%',
      icon: Target,
      color: 'text-orange-500',
      trend: 'down'
    },
    {
      title: 'Team Utilization',
      value: '76%',
      change: 5.7,
      target: '80%',
      icon: Clock,
      color: 'text-purple-500',
      trend: 'up'
    }
  ];

  // Mock project status data
  const projects: ProjectStatus[] = [
    {
      name: 'Digital Transformation',
      client: 'Client A',
      progress: 85,
      status: 'on-track',
      budget: '$450K',
      timeline: 'Q2 2024'
    },
    {
      name: 'Market Expansion',
      client: 'Client B',
      progress: 45,
      status: 'at-risk',
      budget: '$320K',
      timeline: 'Q3 2024'
    },
    {
      name: 'Process Optimization',
      client: 'Client C',
      progress: 92,
      status: 'on-track',
      budget: '$280K',
      timeline: 'Q1 2024'
    },
    {
      name: 'Technology Upgrade',
      client: 'Internal',
      progress: 30,
      status: 'delayed',
      budget: '$150K',
      timeline: 'Q2 2024'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'on-track': 
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">On Track</Badge>;
      case 'at-risk': 
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">At Risk</Badge>;
      case 'delayed': 
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Delayed</Badge>;
      default: 
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const getTrendIcon = (trend: 'up' | 'down') => {
    return trend === 'up' 
      ? <TrendingUp className="h-4 w-4 text-green-500" />
      : <TrendingDown className="h-4 w-4 text-red-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <Card>
        <CardHeader>
          <CardTitle>Key Performance Indicators</CardTitle>
          <CardDescription>
            Executive-level business metrics and performance tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, index) => (
              <Card key={index} className="relative overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    {kpi.title}
                  </CardTitle>
                  <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{kpi.value}</div>
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground mt-1">
                    {getTrendIcon(kpi.trend)}
                    <span className={kpi.trend === 'up' ? 'text-green-600' : 'text-red-600'}>
                      {kpi.change > 0 ? '+' : ''}{kpi.change}%
                    </span>
                    <span>from last period</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    Target: {kpi.target}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Portfolio */}
      <Card>
        <CardHeader>
          <CardTitle>Project Portfolio Status</CardTitle>
          <CardDescription>
            Current status and progress of key client projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {projects.map((project, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div>
                      <h4 className="font-semibold text-lg">{project.name}</h4>
                      <p className="text-sm text-muted-foreground">{project.client}</p>
                    </div>
                    {getStatusBadge(project.status)}
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-primary">{project.budget}</div>
                    <div className="text-sm text-muted-foreground">{project.timeline}</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategic Initiatives */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Strategic Initiatives</CardTitle>
            <CardDescription>
              Key strategic projects and transformation efforts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">AI Integration Program</p>
                  <p className="text-sm text-muted-foreground">Phase 2 Implementation</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">In Progress</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Market Expansion - APAC</p>
                  <p className="text-sm text-muted-foreground">New office setup</p>
                </div>
                <Badge className="bg-green-100 text-green-800">Completed</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Talent Development</p>
                  <p className="text-sm text-muted-foreground">Leadership program</p>
                </div>
                <Badge className="bg-orange-100 text-orange-800">Planning</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Management</CardTitle>
            <CardDescription>
              Current risk assessment and mitigation status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Budget Overruns</p>
                  <p className="text-sm text-muted-foreground">2 projects exceeding budget</p>
                </div>
                <Badge variant="destructive">High Risk</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Resource Constraints</p>
                  <p className="text-sm text-muted-foreground">Specialized skill shortage</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Client Dependencies</p>
                  <p className="text-sm text-muted-foreground">Decision delays impacting timelines</p>
                </div>
                <Badge className="bg-blue-100 text-blue-800">Low Risk</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}