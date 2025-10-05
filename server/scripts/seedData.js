
// ==================== scripts/seedData.js ====================
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import ApiDocumentation from '../models/ApiDocumentation.js';
import Vertical from '../models/Vertical.js';

dotenv.config();

const verticals = [
  {
    name: 'code',
    displayName: 'Code Security',
    description: 'Static code analysis and vulnerability detection',
    icon: 'Code',
    color: '#3B82F6',
    order: 1
  },
  {
    name: 'iac',
    displayName: 'Infrastructure as Code',
    description: 'IaC scanning for Terraform, CloudFormation, etc.',
    icon: 'Server',
    color: '#8B5CF6',
    order: 2
  },
  {
    name: 'container',
    displayName: 'Container Security',
    description: 'Docker and Kubernetes security scanning',
    icon: 'Container',
    color: '#10B981',
    order: 3
  },
  {
    name: 'dependency',
    displayName: 'Dependency Management',
    description: 'Third-party library vulnerability scanning',
    icon: 'Package',
    color: '#F59E0B',
    order: 4
  },
  {
    name: 'integration',
    displayName: 'Integrations',
    description: 'Third-party integrations like Jira, Slack, GitHub',
    icon: 'Plug',
    color: '#EF4444',
    order: 5
  },
  {
    name: 'dashboard',
    displayName: 'Dashboard',
    description: 'Dashboard and analytics endpoints',
    icon: 'LayoutDashboard',
    color: '#06B6D4',
    order: 6
  }
];

const apiDocs = [
  // Code vertical
  {
    vertical: 'code',
    method: 'GET',
    path: '/code/activity-summary',
    title: 'Get Code Activity Summary',
    description: 'Retrieves a summary of code scanning activities',
    requiresAuth: false,
    queryParams: [
      { name: 'startDate', type: 'string', required: false, description: 'Start date (ISO 8601)' },
      { name: 'endDate', type: 'string', required: false, description: 'End date (ISO 8601)' }
    ],
    responses: [
      {
        statusCode: 200,
        description: 'Success',
        example: {
          totalScans: 145,
          totalIssues: 89,
          criticalIssues: 12
        }
      }
    ],
    order: 1
  },
  // IAC vertical
  {
    vertical: 'iac',
    method: 'GET',
    path: '/iac/scan-results',
    title: 'Get IaC Scan Results',
    description: 'Retrieve infrastructure as code scan results',
    requiresAuth: true,
    requiresPaidSubscription: true,
    queryParams: [
      { name: 'provider', type: 'string', required: false, description: 'Cloud provider: aws, azure, gcp' }
    ],
    responses: [
      {
        statusCode: 200,
        description: 'Success',
        example: {
          scans: [],
          total: 10
        }
      }
    ],
    order: 1
  },
  // Container vertical
  {
    vertical: 'container',
    method: 'POST',
    path: '/container/scan',
    title: 'Scan Container Image',
    description: 'Initiate a security scan for a container image',
    requiresAuth: true,
    requestBody: {
      contentType: 'application/json',
      schema: {
        imageUrl: 'string',
        tag: 'string'
      },
      example: {
        imageUrl: 'myregistry/myapp',
        tag: 'latest'
      }
    },
    responses: [
      {
        statusCode: 201,
        description: 'Scan initiated',
        example: {
          scanId: 'scan-123',
          status: 'pending'
        }
      }
    ],
    order: 1
  },
  // Integration vertical
  {
    vertical: 'integration',
    method: 'POST',
    path: '/integration/jira/connect',
    title: 'Connect Jira Integration',
    description: 'Connect Jira workspace to sync issues',
    requiresAuth: true,
    requestBody: {
      contentType: 'application/json',
      schema: {
        apiToken: 'string',
        domain: 'string',
        email: 'string'
      }
    },
    responses: [
      {
        statusCode: 200,
        description: 'Connected successfully'
      }
    ],
    tags: ['jira', 'integration'],
    order: 1
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/api_docs');
    
    await ApiDocumentation.deleteMany({});
    await Vertical.deleteMany({});
    
    await Vertical.insertMany(verticals);
    await ApiDocumentation.insertMany(apiDocs);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
