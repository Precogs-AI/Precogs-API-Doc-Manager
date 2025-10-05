import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, User, LogOut, Settings } from 'lucide-react';

const Navbar = () => {
  // Dummy auth state - replace with your actual auth logic
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Dummy user data
  const dummyUser = {
    name: 'Abhishek Sahni',
    email: 'abhishek.sahni@precogs.ai',
    avatar: 'https://ui-avatars.com/api/?name=Abhishek+Sahni&background=8B5CF6&color=fff'
  };

  const handleSignIn = () => {
    // Simulate sign in
    setIsAuthenticated(true);
    setUser(dummyUser);
  };

  const handleSignOut = () => {
    // Simulate sign out
    setIsAuthenticated(false);
    setUser(null);
    setShowUserMenu(false);
  };

  return (
    <nav className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-white font-bold text-lg">Precogs AI</h1>
                <p className="text-slate-400 text-xs">API Documentation</p>
              </div>
            </Link>

            {/* Navigation Links - Only show when authenticated */}
            {isAuthenticated && (
              <div className="hidden md:flex items-center gap-1">
                <Link to="/overview" className="px-4 py-2 text-white bg-slate-800/50 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                  Overview
                </Link>
                <Link to="/api-reference" className="px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg text-sm font-medium transition-colors">
                  API Reference
                </Link>
                <Link to="/add-vertical" className="px-4 py-2 text-slate-400 hover:text-white hover:bg-slate-800/50 rounded-lg text-sm font-medium transition-colors">
                  Add Vertical
                </Link>
          
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {!isAuthenticated ? (
              // Show Sign In button when not authenticated
              <button 
                onClick={handleSignIn}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all"
              >
                Sign In
              </button>
            ) : (
              // Show user menu when authenticated
              <>
                <Link 
                  to="/add-api"
                  className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all hidden md:block"
                >
                  Add API
                </Link>
                
                {/* User Menu */}
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <img 
                      src={user?.avatar} 
                      alt={user?.name}
                      className="w-8 h-8 rounded-full border-2 border-purple-500/30"
                    />
                    <span className="text-white text-sm font-medium hidden md:block">
                      {user?.name}
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-slate-900 backdrop-blur-xl border border-slate-800 rounded-lg shadow-xl overflow-hidden">
                      <div className="px-4 py-3 border-b border-slate-800">
                        <p className="text-white text-sm font-medium">{user?.name}</p>
                        <p className="text-slate-400 text-xs">{user?.email}</p>
                      </div>
                      
                      <div className="py-2">
                        <Link
                          to="/profile"
                          className="flex items-center gap-3 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <User className="w-4 h-4" />
                          <span className="text-sm">Profile</span>
                        </Link>
                        
                        <Link
                          to="/settings"
                          className="flex items-center gap-3 px-4 py-2 text-slate-300 hover:text-white hover:bg-slate-800/50 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Settings className="w-4 h-4" />
                          <span className="text-sm">Settings</span>
                        </Link>
                      </div>
                      
                      <div className="border-t border-slate-800 py-2">
                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-3 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-slate-800/50 transition-colors w-full"
                        >
                          <LogOut className="w-4 h-4" />
                          <span className="text-sm">Sign Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </nav>
  );
};

export default Navbar;