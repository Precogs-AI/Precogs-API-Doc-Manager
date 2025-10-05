import React, { useState } from 'react';
import { Plus, Trash2, Save, AlertCircle, CheckCircle, X, Code, FileText, Shield, Database, Box, Cloud } from 'lucide-react';

const AddApiDocForm = () => {
  const [formData, setFormData] = useState({
    vertical: 'code',
    method: 'GET',
    path: '',
    title: '',
    description: '',
    requiresAuth: false,
    requiresPaidSubscription: false,
    queryParams: [],
    requestBody: {
      contentType: 'application/json',
      schema: '',
      example: ''
    },
    responses: [],
    tags: [],
    deprecated: false,
    version: 'v1',
    order: 0
  });

  const [tagInput, setTagInput] = useState('');
  const [notification, setNotification] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const verticals = [
    { value: 'code', label: 'Code Scanning', icon: Code, color: '#3B82F6' },
    { value: 'iac', label: 'Infrastructure as Code', icon: Database, color: '#8B5CF6' },
    { value: 'container', label: 'Container Security', icon: Box, color: '#10B981' },
    { value: 'secrets', label: 'Secrets Detection', icon: Shield, color: '#EF4444' },
    { value: 'cloud', label: 'Cloud Security', icon: Cloud, color: '#F59E0B' },
    { value: 'dependency', label: 'Dependency Analysis', icon: FileText, color: '#06B6D4' }
  ];

  const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleRequestBodyChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      requestBody: { ...prev.requestBody, [field]: value }
    }));
  };

  const addQueryParam = () => {
    setFormData(prev => ({
      ...prev,
      queryParams: [
        ...prev.queryParams,
        { name: '', type: 'string', required: false, description: '', example: '' }
      ]
    }));
  };

  const updateQueryParam = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      queryParams: prev.queryParams.map((param, i) =>
        i === index ? { ...param, [field]: value } : param
      )
    }));
  };

  const removeQueryParam = (index) => {
    setFormData(prev => ({
      ...prev,
      queryParams: prev.queryParams.filter((_, i) => i !== index)
    }));
  };

  const addResponse = () => {
    setFormData(prev => ({
      ...prev,
      responses: [
        ...prev.responses,
        { statusCode: 200, description: '', example: '' }
      ]
    }));
  };

  const updateResponse = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      responses: prev.responses.map((resp, i) =>
        i === index ? { ...resp, [field]: value } : resp
      )
    }));
  };

  const removeResponse = (index) => {
    setFormData(prev => ({
      ...prev,
      responses: prev.responses.filter((_, i) => i !== index)
    }));
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const removeTag = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(t => t !== tag)
    }));
  };

  const validateJSON = (jsonString) => {
    if (!jsonString.trim()) return null;
    try {
      return JSON.parse(jsonString);
    } catch (e) {
      return false;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    if (!formData.title || !formData.path || !formData.description) {
      showNotification('Please fill in all required fields', 'error');
      setIsSubmitting(false);
      return;
    }

    const requestBodySchema = validateJSON(formData.requestBody.schema);
    const requestBodyExample = validateJSON(formData.requestBody.example);

    if (formData.requestBody.schema && requestBodySchema === false) {
      showNotification('Invalid JSON in Request Body Schema', 'error');
      setIsSubmitting(false);
      return;
    }

    if (formData.requestBody.example && requestBodyExample === false) {
      showNotification('Invalid JSON in Request Body Example', 'error');
      setIsSubmitting(false);
      return;
    }

    const parsedResponses = formData.responses.map(resp => {
      const example = validateJSON(resp.example);
      if (resp.example && example === false) {
        showNotification(`Invalid JSON in response ${resp.statusCode}`, 'error');
        return null;
      }
      return {
        statusCode: parseInt(resp.statusCode),
        description: resp.description,
        example: example || resp.example
      };
    });

    if (parsedResponses.some(r => r === null)) {
      setIsSubmitting(false);
      return;
    }

    const payload = {
      ...formData,
      requestBody: {
        contentType: formData.requestBody.contentType,
        schema: requestBodySchema || undefined,
        example: requestBodyExample || undefined
      },
      responses: parsedResponses,
      order: parseInt(formData.order)
    };

    try {
      const response = await fetch('http://localhost:5000/api/v1/docs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        showNotification('API Documentation created successfully!', 'success');
        setFormData({
          vertical: 'code',
          method: 'GET',
          path: '',
          title: '',
          description: '',
          requiresAuth: false,
          requiresPaidSubscription: false,
          queryParams: [],
          requestBody: {
            contentType: 'application/json',
            schema: '',
            example: ''
          },
          responses: [],
          tags: [],
          deprecated: false,
          version: 'v1',
          order: 0
        });
      } else {
        const error = await response.json();
        showNotification(error.message || 'Failed to create API documentation', 'error');
      }
    } catch (error) {
      showNotification('Network error: ' + error.message, 'error');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {notification && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-6 py-4 rounded-lg shadow-lg backdrop-blur-xl border ${
          notification.type === 'success' 
            ? 'bg-emerald-500/90 border-emerald-400/50' 
            : 'bg-red-500/90 border-red-400/50'
        } text-white`}>
          {notification.type === 'success' ? (
            <CheckCircle className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <span className="font-medium">{notification.message}</span>
          <button onClick={() => setNotification(null)}>
            <X className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="relative max-w-5xl mx-auto">
        <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-8 mb-6">
          <h1 className="text-3xl font-bold text-white mb-2">Add API Documentation</h1>
          <p className="text-slate-400">Create comprehensive documentation for your API endpoints</p>
        </div>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Vertical <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.vertical}
                  onChange={(e) => handleInputChange('vertical', e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                >
                  {verticals.map(v => (
                    <option
                     key={v.value} value={v.value}>{v.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  HTTP Method <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.method}
                  onChange={(e) => handleInputChange('method', e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                >
                  {methods.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  API Path <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.path}
                  onChange={(e) => handleInputChange('path', e.target.value)}
                  placeholder="/api/v1/endpoint"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all font-mono text-sm"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Scan Infrastructure as Code"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Detailed description of what this endpoint does..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Version</label>
                <input
                  type="text"
                  value={formData.version}
                  onChange={(e) => handleInputChange('version', e.target.value)}
                  placeholder="v1"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Display Order</label>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(e) => handleInputChange('order', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.requiresAuth}
                    onChange={(e) => handleInputChange('requiresAuth', e.target.checked)}
                    className="w-4 h-4 text-purple-500 bg-slate-800 border-slate-700 rounded focus:ring-2 focus:ring-purple-500/50"
                  />
                  <span className="text-sm text-slate-300">Requires Authentication</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.requiresPaidSubscription}
                    onChange={(e) => handleInputChange('requiresPaidSubscription', e.target.checked)}
                    className="w-4 h-4 text-purple-500 bg-slate-800 border-slate-700 rounded focus:ring-2 focus:ring-purple-500/50"
                  />
                  <span className="text-sm text-slate-300">Requires Paid Subscription</span>
                </label>

                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.deprecated}
                    onChange={(e) => handleInputChange('deprecated', e.target.checked)}
                    className="w-4 h-4 text-purple-500 bg-slate-800 border-slate-700 rounded focus:ring-2 focus:ring-purple-500/50"
                  />
                  <span className="text-sm text-slate-300">Deprecated</span>
                </label>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Tags</h2>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
                placeholder="Enter tag and press Enter"
                className="flex-1 px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
              />
              <button
                onClick={addTag}
                className="px-4 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.tags.map(tag => (
                <span key={tag} className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-300 rounded-lg text-sm">
                  {tag}
                  <button onClick={() => removeTag(tag)}>
                    <X className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Query Parameters */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Query Parameters</h2>
              <button
                onClick={addQueryParam}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                <Plus className="w-4 h-4" />
                Add Parameter
              </button>
            </div>
            <div className="space-y-4">
              {formData.queryParams.map((param, index) => (
                <div key={index} className="p-4 border border-slate-800 bg-slate-800/30 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={param.name}
                      onChange={(e) => updateQueryParam(index, 'name', e.target.value)}
                      placeholder="Parameter name"
                      className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                    <input
                      type="text"
                      value={param.type}
                      onChange={(e) => updateQueryParam(index, 'type', e.target.value)}
                      placeholder="Type (e.g., string, number)"
                      className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                    <input
                      type="text"
                      value={param.description}
                      onChange={(e) => updateQueryParam(index, 'description', e.target.value)}
                      placeholder="Description"
                      className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                    <input
                      type="text"
                      value={param.example}
                      onChange={(e) => updateQueryParam(index, 'example', e.target.value)}
                      placeholder="Example value"
                      className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    />
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={param.required}
                          onChange={(e) => updateQueryParam(index, 'required', e.target.checked)}
                          className="w-4 h-4 text-purple-500 bg-slate-800 border-slate-700 rounded"
                        />
                        <span className="text-sm text-slate-300">Required</span>
                      </label>
                      <button
                        onClick={() => removeQueryParam(index)}
                        className="ml-auto text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Request Body */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Request Body</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Content Type</label>
                <input
                  type="text"
                  value={formData.requestBody.contentType}
                  onChange={(e) => handleRequestBodyChange('contentType', e.target.value)}
                  placeholder="application/json"
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Schema (JSON)</label>
                <textarea
                  value={formData.requestBody.schema}
                  onChange={(e) => handleRequestBodyChange('schema', e.target.value)}
                  placeholder='{"field": "string (required)", "field2": "number"}'
                  rows={4}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Example (JSON)</label>
                <textarea
                  value={formData.requestBody.example}
                  onChange={(e) => handleRequestBodyChange('example', e.target.value)}
                  placeholder='{"field": "value", "field2": 123}'
                  rows={6}
                  className="w-full px-4 py-2.5 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all font-mono text-sm"
                />
              </div>
            </div>
          </div>

          {/* Responses */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-white">Responses</h2>
              <button
                onClick={addResponse}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                <Plus className="w-4 h-4" />
                Add Response
              </button>
            </div>
            <div className="space-y-4">
              {formData.responses.map((response, index) => (
                <div key={index} className="p-4 border border-slate-800 bg-slate-800/30 rounded-lg">
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Status Code</label>
                        <input
                          type="number"
                          value={response.statusCode}
                          onChange={(e) => updateResponse(index, 'statusCode', e.target.value)}
                          placeholder="200"
                          className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                        />
                      </div>
                      <div className="flex items-end">
                        <button
                          onClick={() => removeResponse(index)}
                          className="px-4 py-2 text-red-400 hover:text-red-300 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                      <input
                        type="text"
                        value={response.description}
                        onChange={(e) => updateResponse(index, 'description', e.target.value)}
                        placeholder="Success response description"
                        className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Example Response (JSON)</label>
                      <textarea
                        value={response.example}
                        onChange={(e) => updateResponse(index, 'example', e.target.value)}
                        placeholder='{"success": true, "data": {...}}'
                        rows={6}
                        className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4">
            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save className="w-5 h-5" />
              {isSubmitting ? 'Creating...' : 'Create API Documentation'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
        
        .animate-pulse {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </div>
  );
};

export default AddApiDocForm;