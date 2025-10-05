import React from 'react';
import { Shield, Terminal, BookOpen } from 'lucide-react';

const Home = () => {
  const handleGoogleSignIn = () => {
    console.log('Google Sign In initiated');
    // Google OAuth login logic would go here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-4xl mx-auto px-6 py-16">
        
        {/* Header Section */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-full border border-white/10 mb-6">
            <BookOpen className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Team Documentation</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Security API
            </span>
            <br />
            <span className="text-white">Documentation Hub</span>
          </h1>
          
          <p className="text-lg text-slate-400 mb-8 max-w-2xl">
            Access comprehensive API documentation, integration guides, and security scanning tools for internal team members.
          </p>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="flex items-start gap-3 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-5">
            <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1 text-sm">Complete API Reference</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Full documentation for all security scanning endpoints, webhooks, and integration patterns.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-5">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <Terminal className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1 text-sm">Interactive Examples</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Try API calls directly from the browser with real-time responses and code snippets.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-5">
            <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-violet-400" />
            </div>
            <div>
              <h3 className="text-white font-semibold mb-1 text-sm">Security Best Practices</h3>
              <p className="text-slate-400 text-xs leading-relaxed">Guidelines for secure implementation, authentication, and data handling in your applications.</p>
            </div>
          </div>
        </div>

        {/* Terminal Preview */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-2xl blur-2xl"></div>
          <div className="relative bg-slate-900/90 backdrop-blur-sm rounded-2xl border border-slate-800 overflow-hidden">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-6 py-3 bg-slate-800/50 border-b border-slate-700">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                <span className="text-sm text-slate-400 font-mono">precogs-cli</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              </div>
            </div>
            
            {/* Terminal Content */}
            <div className="p-6 text-left font-mono text-sm">
              <div className="text-slate-500">$ precogs scan --all</div>
              <div className="mt-2 text-emerald-400">✓ Scanning source code...</div>
              <div className="mt-1 text-emerald-400">✓ Checking containers...</div>
              <div className="mt-1 text-emerald-400">✓ Analyzing infrastructure...</div>
              <div className="mt-1 text-yellow-400">⚠ 2 vulnerabilities found</div>
              <div className="mt-1 text-purple-400">→ Generating report...</div>
              <div className="mt-3 text-slate-400">
                <span className="text-white">Scan complete</span> - 6 categories checked in 2.3s
              </div>
            </div>
          </div>
        </div>

        {/* Sign In Section */}
        <div className="max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-2xl blur-xl"></div>
            <div className="relative bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-800 p-8 text-center">
              <h2 className="text-xl font-bold text-white mb-2">Team Member Access</h2>
              <p className="text-slate-400 text-sm mb-6">
                Use your Precogs Google Workspace account to access the documentation portal
              </p>

              {/* Google Sign In Button */}
              <button
                onClick={handleGoogleSignIn}
                className="w-full py-3 bg-white hover:bg-gray-50 text-gray-800 rounded-lg font-semibold transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </button>

              <p className="text-xs text-slate-500 mt-6">
                Restricted to authorized team members only
              </p>

              <div className="mt-4">
                <p className="text-sm text-slate-500">
                  Need access?{' '}
                  <button className="text-purple-400 hover:text-purple-300 transition-colors">
                    Contact IT Support
                  </button>
                </p>
              </div>
            </div>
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

export default Home;