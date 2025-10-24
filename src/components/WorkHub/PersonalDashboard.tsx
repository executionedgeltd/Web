/**
 * Personal Dashboard component for WorkHub portal
 * Displays time tracking statistics and recent entries
 */
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { Button } from '../../components/ui/button';
import { Clock, TrendingUp, Target, BarChart3 } from 'lucide-react';

interface DashboardStats {
  weeklyHours: number;
  weeklyTarget: number;
  billableHours: number;
  projectAllocation: Array<{ project: string; hours: number; percentage: number }>;
  recentEntries: Array<{ project: string; task: string; hours: number; date: string }>;
}

/**
 * PersonalDashboard component for displaying time tracking analytics
 */
export function PersonalDashboard() {
  const stats: DashboardStats = {
    weeklyHours: 32.5,
    weeklyTarget: 40,
    billableHours: 28.5,
    projectAllocation: [
      { project: 'Client A - Strategy', hours: 15, percentage: 46 },
      { project: 'Client B - Transformation', hours: 10, percentage: 31 },
      { project: 'Internal Projects', hours: 7.5, percentage: 23 }
    ],
    recentEntries: [
      { project: 'Client A - Strategy', task: 'Market Analysis', hours: 4, date: '2024-01-22' },
      { project: 'Client B - Transformation', task: 'Process Mapping', hours: 3.5, date: '2024-01-22' },
      { project: 'Internal Projects', task: 'Team Training', hours: 2, date: '2024-01-21' }
    ]
  };

  const progressPercentage = (stats.weeklyHours / stats.weeklyTarget) * 100;

  return (
    <div className="space-y-6">
      {/* Weekly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.weeklyHours}h</div>
            <p className="text-xs text-muted-foreground">
              {stats.weeklyTarget - stats.weeklyHours}h remaining this week
            </p>
            <Progress value={progressPercentage} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Billable Hours</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.billableHours}h</div>
            <p className="text-xs text-muted-foreground">
              {((stats.billableHours / stats.weeklyHours) * 100).toFixed(1)}% billable rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Target</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.weeklyTarget}h</div>
            <p className="text-xs text-muted-foreground">
              Target completion: {progressPercentage.toFixed(1)}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Project Allocation and Recent Entries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Allocation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Project Allocation
            </CardTitle>
            <CardDescription>Current week distribution across projects</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.projectAllocation.map((project, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{project.project}</span>
                    <span>{project.hours}h ({project.percentage}%)</span>
                  </div>
                  <Progress value={project.percentage} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Time Entries */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Time Entries</CardTitle>
            <CardDescription>Your most recent logged hours</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentEntries.map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{entry.project}</p>
                    <p className="text-sm text-muted-foreground">{entry.task}</p>
                    <p className="text-xs text-muted-foreground">{entry.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{entry.hours}h</p>
                    <Button variant="outline" size="sm" className="bg-transparent mt-1">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default PersonalDashboard;
