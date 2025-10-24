/**
 * Time Entry Form component for WorkHub portal
 * Handles logging time entries for projects and tasks
 */
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Calendar, Clock, Save, Plus } from 'lucide-react';

interface TimeEntry {
  client: string;
  project: string;
  task: string;
  description: string;
  hours: number;
  date: string;
  billable: boolean;
}

/**
 * TimeEntryForm component for logging work hours
 */
export function TimeEntryForm() {
  const [formData, setFormData] = useState<TimeEntry>({
    client: '',
    project: '',
    task: '',
    description: '',
    hours: 0,
    date: new Date().toISOString().split('T')[0],
    billable: true
  });

  const clients = [
    { id: 'client-a', name: 'Client A' },
    { id: 'client-b', name: 'Client B' },
    { id: 'client-c', name: 'Client C' },
    { id: 'internal', name: 'Internal' }
  ];

  const projects = [
    { id: 'strategy', name: 'Strategy Development', client: 'client-a' },
    { id: 'transformation', name: 'Digital Transformation', client: 'client-b' },
    { id: 'ops', name: 'Operations Optimization', client: 'client-c' },
    { id: 'training', name: 'Team Training', client: 'internal' },
    { id: 'rd', name: 'Research & Development', client: 'internal' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Time entry submitted:', formData);
    // Here you would typically send the data to your backend
    alert('Time entry saved successfully!');
    
    // Reset form
    setFormData({
      client: '',
      project: '',
      task: '',
      description: '',
      hours: 0,
      date: new Date().toISOString().split('T')[0],
      billable: true
    });
  };

  const handleInputChange = (field: keyof TimeEntry, value: string | number | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const filteredProjects = projects.filter(project => 
    !formData.client || project.client === formData.client
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Log Time Entry
        </CardTitle>
        <CardDescription>
          Track your work hours for accurate billing and project management
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Date and Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="hours">Hours</Label>
              <Input
                id="hours"
                type="number"
                step="0.25"
                min="0.25"
                max="24"
                value={formData.hours}
                onChange={(e) => handleInputChange('hours', parseFloat(e.target.value) || 0)}
                placeholder="0.0"
                required
              />
            </div>
          </div>

          {/* Client and Project Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="client">Client</Label>
              <Select value={formData.client} onValueChange={(value) => handleInputChange('client', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select client" />
                </SelectTrigger>
                <SelectContent>
                  {clients.map(client => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="project">Project</Label>
              <Select 
                value={formData.project} 
                onValueChange={(value) => handleInputChange('project', value)}
                disabled={!formData.client}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>
                <SelectContent>
                  {filteredProjects.map(project => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Task and Description */}
          <div className="space-y-2">
            <Label htmlFor="task">Task</Label>
            <Input
              id="task"
              value={formData.task}
              onChange={(e) => handleInputChange('task', e.target.value)}
              placeholder="e.g., Market Analysis, Client Meeting, Documentation"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Detailed description of work performed..."
              rows={3}
            />
          </div>

          {/* Billable Toggle and Submit */}
          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="billable"
                checked={formData.billable}
                onChange={(e) => handleInputChange('billable', e.target.checked)}
                className="rounded border-gray-300"
              />
              <Label htmlFor="billable" className="text-sm font-normal">
                Billable hours
              </Label>
            </div>

            <div className="flex gap-2">
              <Button type="button" variant="outline" className="bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Add Another
              </Button>
              <Button type="submit" className="bg-primary hover:bg-primary/90">
                <Save className="h-4 w-4 mr-2" />
                Save Entry
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default TimeEntryForm;
