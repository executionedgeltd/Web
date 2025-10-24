/**
 * Approval Workflows Component for Manage360
 * Handles business approval processes and workflow management
 */
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { CheckCircle, XCircle, Clock, Search, Filter, FileText } from 'lucide-react';

interface ApprovalItem {
  id: string;
  title: string;
  requester: string;
  department: string;
  date: string;
  amount?: string;
  status: 'pending' | 'approved' | 'rejected' | 'escalated';
  priority: 'low' | 'medium' | 'high';
  type: 'budget' | 'contract' | 'expense' | 'project' | 'resource';
}

/**
 * ApprovalWorkflows Component
 * Manages business approval processes and workflow tracking
 */
export function ApprovalWorkflows() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  // Mock approval data
  const approvalItems: ApprovalItem[] = [
    {
      id: 'AP-001',
      title: 'Q1 Marketing Budget Approval',
      requester: 'Sarah Chen',
      department: 'Marketing',
      date: '2024-01-22',
      amount: '$45,000',
      status: 'pending',
      priority: 'high',
      type: 'budget'
    },
    {
      id: 'AP-002',
      title: 'Client Contract Renewal - TechCorp',
      requester: 'Michael Rodriguez',
      department: 'Business Development',
      date: '2024-01-21',
      amount: '$120,000',
      status: 'pending',
      priority: 'medium',
      type: 'contract'
    },
    {
      id: 'AP-003',
      title: 'Team Training Equipment Purchase',
      requester: 'David Kim',
      department: 'HR',
      date: '2024-01-20',
      amount: '$8,500',
      status: 'approved',
      priority: 'low',
      type: 'expense'
    },
    {
      id: 'AP-004',
      title: 'New Project Kickoff - Digital Transformation',
      requester: 'Lisa Wang',
      department: 'Consulting',
      date: '2024-01-19',
      status: 'escalated',
      priority: 'high',
      type: 'project'
    },
    {
      id: 'AP-005',
      title: 'Additional Resource Request - Client A',
      requester: 'James Wilson',
      department: 'Delivery',
      date: '2024-01-18',
      status: 'rejected',
      priority: 'medium',
      type: 'resource'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-red-500" />;
      case 'escalated': return <Clock className="h-4 w-4 text-orange-500" />;
      default: return <Clock className="h-4 w-4 text-blue-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved': return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Approved</Badge>;
      case 'rejected': return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Rejected</Badge>;
      case 'escalated': return <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">Escalated</Badge>;
      default: return <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">Pending</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high': return <Badge variant="destructive">High</Badge>;
      case 'medium': return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium</Badge>;
      default: return <Badge variant="outline" className="bg-gray-100">Low</Badge>;
    }
  };

  const filteredItems = approvalItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.requester.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchesType = filterType === 'all' || item.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApprove = (id: string) => {
    console.log(`Approved: ${id}`);
    // In real implementation, this would update the backend
    alert(`Approval ${id} has been approved`);
  };

  const handleReject = (id: string) => {
    console.log(`Rejected: ${id}`);
    // In real implementation, this would update the backend
    alert(`Approval ${id} has been rejected`);
  };

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Approval Workflows</CardTitle>
          <CardDescription>
            Manage and review business approvals and workflow requests
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search approvals..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="escalated">Escalated</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="budget">Budget</SelectItem>
                <SelectItem value="contract">Contract</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
                <SelectItem value="project">Project</SelectItem>
                <SelectItem value="resource">Resource</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Approval List */}
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <Card key={item.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="mt-1">
                      {getStatusIcon(item.status)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg truncate">{item.title}</h3>
                        {getStatusBadge(item.status)}
                        {getPriorityBadge(item.priority)}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Requester:</span>
                          <span>{item.requester}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Department:</span>
                          <span>{item.department}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Date:</span>
                          <span>{item.date}</span>
                        </div>
                      </div>
                      {item.amount && (
                        <div className="mt-2">
                          <span className="font-medium text-foreground">Amount: </span>
                          <span className="text-lg font-bold text-primary">{item.amount}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {item.status === 'pending' && (
                    <div className="flex gap-2 ml-4">
                      <Button 
                        size="sm" 
                        onClick={() => handleApprove(item.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleReject(item.id)}
                        className="bg-transparent border-red-200 text-red-700 hover:bg-red-50"
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No approval items found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}