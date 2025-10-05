import React, { useState } from 'react';
import { Server, Code, Box, Shield, Lock, Cloud, Database, ChevronRight, CheckCircle, Clock } from 'lucide-react';

const SecurityCategoriesUI = () => {
  const [expandedId, setExpandedId] = useState(null);
  
  const categories = [
    {
      _id: "68e040a0e1a90c92318a1ed1",
      name: "code",
      displayName: "Source Code Analysis",
      description: "Deep scanning for vulnerabilities in source code across multiple languages",
      icon: "Code",
      color: "#3B82F6",
      enabled: true,
      order: 1
    },
    {
      _id: "68e040a0e1a90c92318a1ed2",
      name: "container",
      displayName: "Container Security",
      description: "Scan Docker images and containers for vulnerabilities and misconfigurations",
      icon: "Box",
      color: "#10B981",
      enabled: true,
      order: 2
    },
    {
      _id: "68e040a0e1a90c92318a1ed4",
      name: "iac",
      displayName: "Infrastructure as Code",
      description: "Security scanning for Terraform, CloudFormation, Ansible, and other IaC tools",
      icon: "Server",
      color: "#8B5CF6",
      enabled: true,
      order: 3
    },
    {
      _id: "68e040a0e1a90c92318a1ed5",
      name: "secrets",
      displayName: "Secrets Detection",
      description: "Identify exposed API keys, passwords, and sensitive credentials in your codebase",
      icon: "Lock",
      color: "#EF4444",
      enabled: true,
      order: 4
    },
    {
      _id: "68e040a0e1a90c92318a1ed6",
      name: "cloud",
      displayName: "Cloud Security",
      description: "Monitor and secure your cloud infrastructure across AWS, Azure, and GCP",
      icon: "Cloud",
      color: "#F59E0B",
      enabled: false,
      order: 5
    },
    {
      _id: "68e040a0e1a90c92318a1ed7",
      name: "dependencies",
      displayName: "Dependency Scanning",
      description: "Detect vulnerabilities in third-party libraries and package dependencies",
      icon: "Database",
      color: "#06B6D4",
      enabled: true,
      order: 6
    }
  ];

  const iconMap = {
    Code: Code,
    Box: Box,
    Server: Server,
    Lock: Lock,
    Cloud: Cloud,
    Database: Database
  };

  const getIcon = (iconName) => {
    const IconComponent = iconMap[iconName] || Shield;
    return IconComponent;
  };

  return (
    <div >
      <div className="max-w-5xl mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-8 h-8 text-purple-400" />
            <h1 className="text-3xl font-bold text-white">Security Scanners</h1>
          </div>
          <p className="text-slate-400 text-sm">
            Comprehensive security analysis across your entire development lifecycle
          </p>
        </div>

        {/* Dashboard Stats - Horizontal Card */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-800 p-6 mb-8 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between flex-wrap gap-8">
            {/* Total Verticals */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{categories.length}</div>
                <p className="text-sm text-slate-400">Total Verticals</p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-12 bg-slate-800"></div>

            {/* Active Scanners */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{categories.filter(c => c.enabled).length}</div>
                <p className="text-sm text-slate-400">Active Scanners</p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-12 bg-slate-800"></div>

            {/* Coming Soon */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-slate-700/30 border border-slate-600/30 flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-slate-400" />
              </div>
              <div>
                <div className="text-3xl font-bold text-white">{categories.filter(c => !c.enabled).length}</div>
                <p className="text-sm text-slate-400">In Development</p>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-12 bg-slate-800"></div>

            {/* Coverage */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-400 text-lg font-bold">%</span>
              </div>
              <div>
                <div className="text-3xl font-bold text-white">
                  {Math.round((categories.filter(c => c.enabled).length / categories.length) * 100)}%
                </div>
                <p className="text-sm text-slate-400">Coverage</p>
              </div>
            </div>
          </div>
        </div>

        {/* List */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg border border-slate-800 overflow-hidden">
          {categories.map((category, index) => {
            const Icon = getIcon(category.icon);
            const isExpanded = expandedId === category._id;
            
            return (
              <div
                key={category._id}
                className={`border-b border-slate-800 last:border-b-0 transition-all duration-200 ${
                  isExpanded ? 'bg-slate-800/50' : 'hover:bg-slate-800/30'
                }`}
              >
                {/* Main Row */}
                <div
                  className="flex items-center gap-4 p-4 cursor-pointer"
                  onClick={() => setExpandedId(isExpanded ? null : category._id)}
                >
                  {/* Icon */}
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-200 hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${category.color}20, ${category.color}10)`,
                      border: `1px solid ${category.color}30`
                    }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <h3 className="text-white font-semibold text-base">{category.displayName}</h3>
                      <span className="text-slate-500 font-mono text-xs">/{category.name}</span>
                    </div>
                  </div>

                  {/* Status & Expand */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    {category.enabled ? (
                      <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/10 rounded-full border border-emerald-500/20">
                        <CheckCircle className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400 text-xs font-medium">Active</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 px-3 py-1 bg-slate-700/30 rounded-full border border-slate-600/30">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span className="text-slate-400 text-xs font-medium">Coming Soon</span>
                      </div>
                    )}
                    <ChevronRight 
                      className={`w-5 h-5 text-slate-500 transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                <div 
                  className={`overflow-hidden transition-all duration-200 ${
                    isExpanded ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-4 pb-4 pl-[74px]">
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-6 flex items-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
            <span>Ready to use</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-slate-500"></div>
            <span>In development</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecurityCategoriesUI;