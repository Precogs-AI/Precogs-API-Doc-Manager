import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, ChevronDown, ChevronRight, Lock, DollarSign, Tag, AlertCircle, CheckCircle, XCircle, Loader2 } from 'lucide-react';

const ApiDocsApp = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVertical, setSelectedVertical] = useState('all');
  const [selectedMethod, setSelectedMethod] = useState('all');
  const [expandedApi, setExpandedApi] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchApis();
  }, []);

  const fetchApis = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('http://localhost:5000/api/v1/docs');
      
      if (!response.ok) {
        throw new Error('Failed to fetch API documentation');
      }
      
      const result = await response.json();
      
      if (result.success && result.data) {
        setApis(result.data);
      } else {
        setApis([]);
      }
    } catch (err) {
      setError(err.message);
      setApis([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredApis = useMemo(() => {
    return apis.filter(api => {
      const matchesSearch = api.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           api.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           api.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesVertical = selectedVertical === 'all' || api.vertical === selectedVertical;
      const matchesMethod = selectedMethod === 'all' || api.method === selectedMethod;
      return matchesSearch && matchesVertical && matchesMethod;
    });
  }, [apis, searchQuery, selectedVertical, selectedMethod]);

  const getMethodColor = (method) => {
    const colors = {
      GET: 'bg-blue-500',
      POST: 'bg-green-500',
      PUT: 'bg-yellow-500',
      DELETE: 'bg-red-500',
      PATCH: 'bg-purple-500'
    };
    return colors[method] || 'bg-gray-500';
  };

  const getStatusColor = (code) => {
    if (code >= 200 && code < 300) return 'text-green-400 bg-green-950/50';
    if (code >= 400 && code < 500) return 'text-yellow-400 bg-yellow-950/50';
    if (code >= 500) return 'text-red-400 bg-red-950/50';
    return 'text-slate-400 bg-slate-800/50';
  };

  return (
    <div className="min-h-screen bg-slate-950">
    

      <div className="max-w-7xl mx-auto px-6 py-8">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
            <p className="text-slate-400">Loading API documentation...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-950/50 border border-red-800 rounded-xl p-6 mb-6 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-400" />
              <div>
                <h3 className="text-lg font-semibold text-red-300 mb-1">Error Loading APIs</h3>
                <p className="text-sm text-red-400">{error}</p>
                <button 
                  onClick={fetchApis}
                  className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm border border-slate-800 p-6 mb-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search APIs, tags, or descriptions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                <select
                  value={selectedVertical}
                  onChange={(e) => setSelectedVertical(e.target.value)}
                  className="px-4 py-2.5 bg-slate-800/50 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Verticals</option>
                  <option value="iac">Infrastructure as Code</option>
                  <option value="code">Code Scanning</option>
                  <option value="container">Container Security</option>
                  <option value="dependency">Dependency Analysis</option>
                  <option value="integration">Integration</option>
                  <option value="dashboard">Dashboard</option>
                </select>

                <select
                  value={selectedMethod}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="px-4 py-2.5 bg-slate-800/50 border border-slate-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Methods</option>
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                  <option value="PATCH">PATCH</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {filteredApis.map((api) => (
                <div key={api._id} className="bg-slate-900/50 backdrop-blur-sm rounded-xl shadow-sm border border-slate-800 overflow-hidden hover:shadow-lg hover:border-slate-700 transition-all">
                  <div 
                    className="p-6 cursor-pointer hover:bg-slate-800/30 transition-colors"
                    onClick={() => setExpandedApi(expandedApi === api._id ? null : api._id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`${getMethodColor(api.method)} text-white text-xs font-bold px-3 py-1 rounded`}>
                            {api.method}
                          </span>
                          <h3 className="text-lg font-semibold text-white">{api.title}</h3>
                          {api.requiresAuth && (
                            <Lock className="w-4 h-4 text-slate-400" title="Requires Authentication" />
                          )}
                          {api.requiresPaidSubscription && (
                            <DollarSign className="w-4 h-4 text-amber-500" title="Paid Subscription Required" />
                          )}
                        </div>
                        <p className="text-sm text-slate-400 mb-3">{api.description}</p>
                        <code className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded font-mono">
                          {api.path}
                        </code>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {api.tags.map((tag, idx) => (
                            <span key={idx} className="inline-flex items-center gap-1 text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded border border-purple-500/30">
                              <Tag className="w-3 h-3" />
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        {expandedApi === api._id ? (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronRight className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {expandedApi === api._id && (
                    <div className="border-t border-slate-800 bg-slate-900/30">
                      <div className="flex border-b border-slate-800 bg-slate-900/50 px-6">
                        {['overview', 'request', 'responses'].map(tab => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-3 text-sm font-medium capitalize transition-colors ${
                              activeTab === tab
                                ? 'text-purple-400 border-b-2 border-purple-500'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {tab}
                          </button>
                        ))}
                      </div>

                      <div className="p-6">
                        {activeTab === 'overview' && (
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-sm font-semibold text-slate-300 mb-2">Authentication</h4>
                              <div className="flex items-center gap-2">
                                {api.requiresAuth ? (
                                  <span className="text-sm text-green-400 flex items-center gap-1">
                                    <CheckCircle className="w-4 h-4" /> Required
                                  </span>
                                ) : (
                                  <span className="text-sm text-slate-500 flex items-center gap-1">
                                    <XCircle className="w-4 h-4" /> Not Required
                                  </span>
                                )}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm font-semibold text-slate-300 mb-2">Subscription</h4>
                              <div className="flex items-center gap-2">
                                {api.requiresPaidSubscription ? (
                                  <span className="text-sm text-amber-400 flex items-center gap-1">
                                    <DollarSign className="w-4 h-4" /> Paid Plan Required
                                  </span>
                                ) : (
                                  <span className="text-sm text-green-400 flex items-center gap-1">
                                    <CheckCircle className="w-4 h-4" /> Free Tier Available
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}

                        {activeTab === 'request' && (
                          <div className="space-y-4">
                            {api.requestBody && (
                              <>
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-300 mb-2">Request Body</h4>
                                  <p className="text-xs text-slate-400 mb-2">Content-Type: {api.requestBody.contentType}</p>
                                  <div className="bg-slate-950 rounded-lg p-4 overflow-x-auto border border-slate-800">
                                    <pre className="text-sm text-green-400">
                                      {JSON.stringify(api.requestBody.example, null, 2)}
                                    </pre>
                                  </div>
                                </div>
                                {api.requestBody.schema && (
                                  <div>
                                    <h4 className="text-sm font-semibold text-slate-300 mb-2">Schema</h4>
                                    <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                                      {Object.entries(api.requestBody.schema).map(([key, value]) => (
                                        <div key={key} className="flex items-center gap-2 py-1">
                                          <code className="text-sm font-mono text-purple-400">{key}</code>
                                          <span className="text-xs text-slate-400">{value}</span>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        )}

                        {activeTab === 'responses' && (
                          <div className="space-y-4">
                            {api.responses.map((response, idx) => (
                              <div key={idx} className="border border-slate-800 rounded-lg overflow-hidden">
                                <div className={`px-4 py-2 flex items-center gap-3 ${getStatusColor(response.statusCode)}`}>
                                  <span className="font-bold text-sm">{response.statusCode}</span>
                                  <span className="text-sm">{response.description}</span>
                                </div>
                                <div className="bg-slate-950 p-4 border-t border-slate-800">
                                  <pre className="text-xs text-green-400 overflow-x-auto">
                                    {JSON.stringify(response.example, null, 2)}
                                  </pre>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filteredApis.length === 0 && (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-300 mb-2">No APIs found</h3>
                <p className="text-slate-500">Try adjusting your search or filters</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ApiDocsApp;