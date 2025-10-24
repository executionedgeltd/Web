/**
 * Power BI Dashboards Component for Manage360
 * Embedded Power BI reports and business intelligence dashboards
 */
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { RefreshCw, ExternalLink, Download, Maximize2, BarChart3 } from 'lucide-react';

interface PowerBIReport {
  id: string;
  title: string;
  description: string;
  category: 'financial' | 'operational' | 'client' | 'strategic';
  lastUpdated: string;
  embeddedUrl?: string;
}

/**
 * PowerBIDashboards Component
 * Displays embedded Power BI reports and business intelligence dashboards
 */
export function PowerBIDashboards() {
  const [activeReport, setActiveReport] = useState('financial-overview');
  const [isLoading, setIsLoading] = useState(false);

  // Mock Power BI reports data
  const powerBIReports: PowerBIReport[] = [
    {
      id: 'financial-overview',
      title: 'Financial Performance Dashboard',
      description: 'Comprehensive view of financial metrics, revenue, and profitability',
      category: 'financial',
      lastUpdated: '2024-01-22',
      embeddedUrl: 'https://app.powerbi.com/reportEmbed?reportId=financial-123'
    },
    {
      id: 'operational-efficiency',
      title: 'Operational Efficiency Metrics',
      description: 'Team productivity, project delivery, and operational KPIs',
      category: 'operational',
      lastUpdated: '2024-01-21',
      embeddedUrl: 'https://app.powerbi.com/reportEmbed?reportId=operations-456'
    },
    {
      id: 'client-engagement',
      title: 'Client Engagement Analytics',
      description: 'Client satisfaction, engagement levels, and relationship metrics',
      category: 'client',
      lastUpdated: '2024-01-20',
      embeddedUrl: 'https://app.powerbi.com/reportEmbed?reportId=client-789'
    },
    {
      id: 'strategic-initiatives',
      title: 'Strategic Initiatives Tracking',
      description: 'Progress on key strategic projects and transformation efforts',
      category: 'strategic',
      lastUpdated: '2024-01-19',
      embeddedUrl: 'https://app.powerbi.com/reportEmbed?reportId=strategy-101'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Dashboards' },
    { value: 'financial', label: 'Financial' },
    { value: 'operational', label: 'Operational' },
    { value: 'client', label: 'Client' },
    { value: 'strategic', label: 'Strategic' }
  ];

  const handleRefresh = () => {
    setIsLoading(true);
    // Simulate data refresh
    setTimeout(() => {
      setIsLoading(false);
      alert('Dashboard data refreshed successfully');
    }, 1500);
  };

  const handleFullScreen = (reportId: string) => {
    // In a real implementation, this would open the Power BI report in full screen
    alert(`Opening ${reportId} in full screen mode`);
  };

  const handleExport = (reportId: string) => {
    // In a real implementation, this would export the Power BI report
    alert(`Exporting ${reportId} report`);
  };

  const currentReport = powerBIReports.find(report => report.id === activeReport);

  return (
    <div className="space-y-6">
      {/* Header and Controls */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Power BI Business Intelligence</CardTitle>
              <CardDescription>
                Interactive dashboards and analytics for data-driven decision making
              </CardDescription>
            </div>
            <div className="flex gap-2 mt-4 sm:mt-0">
              <Button 
                variant="outline" 
                onClick={handleRefresh}
                disabled={isLoading}
                className="bg-transparent"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Refreshing...' : 'Refresh Data'}
              </Button>
              <Button variant="outline" className="bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export All
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Report Selector Sidebar */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-lg">Available Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {powerBIReports.map((report) => (
                <Button
                  key={report.id}
                  variant={activeReport === report.id ? "default" : "outline"}
                  className="w-full justify-start h-auto py-3 bg-transparent"
                  onClick={() => setActiveReport(report.id)}
                >
                  <div className="text-left">
                    <div className="font-medium text-sm">{report.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      Updated: {report.lastUpdated}
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Main Dashboard Display */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>{currentReport?.title}</CardTitle>
                <CardDescription>{currentReport?.description}</CardDescription>
              </div>
              <div className="flex gap-2 mt-4 sm:mt-0">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleFullScreen(activeReport)}
                  className="bg-transparent"
                >
                  <Maximize2 className="h-4 w-4 mr-2" />
                  Full Screen
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => handleExport(activeReport)}
                  className="bg-transparent"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button size="sm">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open in Power BI
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {/* Power BI Embedded Report Placeholder */}
            <div className="bg-muted/30 border rounded-lg h-96 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Power BI Dashboard</h3>
                <p className="text-muted-foreground mb-4 max-w-md">
                  This area would display the embedded Power BI report for "{currentReport?.title}".
                  In a production environment, this would show live business intelligence data.
                </p>
                <div className="text-sm text-muted-foreground">
                  <p>Report ID: {currentReport?.id}</p>
                  <p>Last Updated: {currentReport?.lastUpdated}</p>
                </div>
              </div>
            </div>

            {/* Dashboard Metrics Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">+12.5%</div>
                <div className="text-sm text-muted-foreground">Revenue Growth</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">94%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">28</div>
                <div className="text-sm text-muted-foreground">Active Projects</div>
              </Card>
              <Card className="p-4 text-center">
                <div className="text-2xl font-bold text-orange-600">88%</div>
                <div className="text-sm text-muted-foreground">On-Time Delivery</div>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Reports Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Analytics</CardTitle>
          <CardDescription>
            Supplementary reports and detailed analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {powerBIReports.filter(report => report.id !== activeReport).map((report) => (
              <Card key={report.id} className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-blue-600" />
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setActiveReport(report.id)}
                  >
                    View
                  </Button>
                </div>
                <h4 className="font-semibold mb-2">{report.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                <div className="flex justify-between items-center text-xs text-muted-foreground">
                  <span>Updated: {report.lastUpdated}</span>
                  <span className="capitalize">{report.category}</span>
                </div>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}