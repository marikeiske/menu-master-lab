import { Calendar, Github, Home, Settings } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
}

const tabs: TabItem[] = [
  {
    id: 'home',
    label: 'Home',
    icon: <Home className="w-5 h-5" />,
    path: '/'
  },
  {
    id: 'eventos',
    label: 'Eventos',
    icon: <Calendar className="w-5 h-5" />,
    path: '/eventos'
  },
  {
    id: 'github',
    label: 'GitHub',
    icon: <Github className="w-5 h-5" />,
    path: '/github'
  },
  {
    id: 'perfil',
    label: 'Perfil',
    icon: <Settings className="w-5 h-5" />,
    path: '/perfil'
  }
];

const BottomTabNavigator = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleTabPress = (path: string) => {
    navigate(path);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-mobile-tab-bar border-t border-border/20 backdrop-blur-lg">
      <div className="flex items-center justify-around py-2 px-4 max-w-md mx-auto">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          
          return (
            <button
              key={tab.id}
              onClick={() => handleTabPress(tab.path)}
              className={`flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'text-mobile-tab-active' 
                  : 'text-mobile-tab-inactive hover:text-mobile-tab-active/70'
              }`}
            >
              <div className={`${isActive ? 'scale-110' : 'scale-100'} transition-transform duration-200`}>
                {tab.icon}
              </div>
              <span className={`text-xs mt-1 font-medium ${
                isActive ? 'text-mobile-tab-active' : 'text-mobile-tab-inactive'
              }`}>
                {tab.label}
              </span>
              {isActive && (
                <div className="absolute -top-0.5 w-1 h-1 bg-mobile-tab-active rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomTabNavigator;