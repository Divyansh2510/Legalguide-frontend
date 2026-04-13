import { Home, FileSearch, MessageCircle, Users, User, Scale, Map } from "lucide-react";

interface NavigationProps {
  currentView: 'home' | 'roadmaps' | 'scanner' | 'chatbot' | 'community' | 'profile'| 'login'| 'signup';
  onViewChange: (view: 'home' | 'roadmaps' | 'scanner' | 'chatbot' | 'community' | 'profile') => void;
}



export function Navigation({ currentView, onViewChange }: NavigationProps) {
  const navItems = [
    { id: 'home' as const, icon: Home, label: 'Home' },
    { id: 'roadmaps' as const, icon: Map, label: 'Roadmaps' },
    { id: 'scanner' as const, icon: FileSearch, label: 'Scanner' },
    { id: 'chatbot' as const, icon: MessageCircle, label: 'AI Lawyer' },
    { id: 'community' as const, icon: Users, label: 'Community' },
    { id: 'profile' as const, icon: User, label: 'Profile' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-border z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Brand */}
          <button 
            onClick={() => onViewChange('home')}
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          >
            <Scale size={28} className="text-blue-600" />
            <span className="text-xl font-bold text-foreground">LegalGuide AI</span>
          </button>

          {/* Navigation + Auth */}
          <div className="flex items-center space-x-4">
            
            {/* Navigation Items */}
            <nav className="flex items-center space-x-1">
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => onViewChange(id)}
                  className={`px-4 py-2 rounded-md flex items-center space-x-2 transition-colors ${
                    currentView === id
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                  }`}
                >
                  <Icon size={18} />
                  <span className="text-sm">{label}</span>
                </button>
              ))}
            </nav>

            {/* Login / Sign Up Button */}
            <button
              onClick={() => onViewChange('login')}
              className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 transition-colors"
            >
              Login
            </button>

          </div>
        </div>
      </div>
    </header>
  );
}