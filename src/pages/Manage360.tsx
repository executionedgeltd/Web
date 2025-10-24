/**
 * Manage360 Portal - Management and Analytics Dashboard
 * Features approval workflows, Power BI integration, and executive analytics
 */
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { 
  BarChart3, 
  CheckCircle, 
  Clock, 
  FileText, 
  TrendingUp, 
  Users, 
  AlertTriangle,
  Download,
  RefreshCw
} from 'lucide-react';

// Components
import { ApprovalWorkflows } from '../components/Manage360/ApprovalWorkflows';
import { PowerBIDashboards } from '../components/Manage360/PowerBIDashboards';
import { ExecutiveAnalytics } from '../components/Manage360/ExecutiveAnalytics';

/**
 * Manage360 Portal Component
 * Main dashboard for management oversight and analytics
 */
export default function Manage360() {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock executive metrics
  const executiveMetrics = [
    {
      title: 'Pending Approvals',
      value: '12',
      change: '+2',
      icon: Clock,
      color: 'text-orange-500',
      description: 'Awaiting your review'
    },
    {
      title: 'Completed This Week',
      value: '28',
      change: '+15%',
      icon: CheckCircle,
      color: 'text-green-500',
      description: 'From last week'
    },
    {
      title: 'Team Performance',
      value: '94%',
      change: '+3%',
      icon: TrendingUp,
      color: 'text-blue-500',
      description: 'On target metrics'
    },
    {
      title: 'Active Projects',
      value: '8',
      change: '-1',
      icon: Users,
      color: 'text-purple-500',
      description: 'Across all clients'
    }
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Manage360</h1>
            <p className="text-muted-foreground mt-2">
              Executive oversight, approval workflows, and business intelligence
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-transparent">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
            <Button className="bg-primary hover:bg-primary/90">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Executive Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {executiveMetrics.map((metric, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {metric.title}
              </CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <span className="text-green-500 mr-1">{metric.change}</span>
                {metric.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Executive Overview</TabsTrigger>
          <TabsTrigger value="approvals">Approval Workflows</TabsTrigger>
          <TabsTrigger value="analytics">Power BI Analytics</TabsTrigger>
          <TabsTrigger value="reports">Detailed Reports</TabsTrigger>
        </TabsList>

        {/* Executive Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
                <CardDescription>
                  Common management tasks and approvals
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Button className="h-16 flex-col gap-2 bg-primary hover:bg-primary/90">
                    <CheckCircle className="h-5 w-5" />
                    <span className="text-sm">Review Approvals</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                    <BarChart3 className="h-5 w-5" />
                    <span className="text-sm">View Reports</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                    <Users className="h-5 w-5" />
                    <span className="text-sm">Team Management</span>
                  </Button>
                  <Button variant="outline" className="h-16 flex-col gap-2 bg-transparent">
                    <TrendingUp className="h-5 w-5" />
                    <span className="text-sm">Performance</span>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Urgent Alerts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-orange-500" />
                  Urgent Alerts
                </CardTitle>
                <CardDescription>
                  Items requiring immediate attention
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Budget Overrun - Client A</p>
                      <p className="text-xs text-muted-foreground">Project: Digital Transformation</p>
                    </div>
                    <Badge variant="destructive">High Priority</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Contract Renewal</p>
                      <p className="text-xs text-muted-foreground">Client B - Expires in 5 days</p>
                    </div>
                    <Badge variant="secondary">Medium</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Executive Analytics Component */}
          <ExecutiveAnalytics />
        </TabsContent>

        {/* Approval Workflows Tab */}
        <TabsContent value="approvals">
          <ApprovalWorkflows />
        </TabsContent>

        {/* Power BI Analytics Tab */}
        <TabsContent value="analytics">
          <PowerBIDashboards />
        </TabsContent>

        {/* Detailed Reports Tab */}
        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Reports</CardTitle>
              <CardDescription>
                Comprehensive business intelligence and analysis reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <FileText className="h-8 w-8 text-blue-500" />
                      <div>
                        <p className="font-medium">Financial Performance</p>
                        <p className="text-sm text-muted-foreground">Q4 2024 Report</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <Users className="h-8 w-8 text-green-500" />
                      <div>
                        <p className="font-medium">Team Productivity</p>
                        <p className="text-sm text-muted-foreground">Weekly Analysis</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <TrendingUp className="h-8 w-8 text-purple-500" />
                      <div>
                        <p className="font-medium">Client Engagement</p>
                        <p className="text-sm text-muted-foreground">Monthly Review</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}