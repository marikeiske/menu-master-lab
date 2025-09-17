import { ArrowLeft } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface StackNavigatorProps {
  title?: string;
  showBackButton?: boolean;
  rightAction?: React.ReactNode;
}

const StackNavigator = ({ 
  title, 
  showBackButton = true, 
  rightAction 
}: StackNavigatorProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getPageTitle = () => {
    if (title) return title;
    
    switch (location.pathname) {
      case '/':
        return 'Início';
      case '/eventos':
        return 'Eventos';
      case '/github':
        return 'GitHub';
      case '/perfil':
        return 'Perfil';
      default:
        return 'App Mobile';
    }
  };

  const handleBackPress = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const shouldShowBackButton = showBackButton && location.pathname !== '/';

  return (
    <div className="sticky top-0 z-50 bg-mobile-header/95 backdrop-blur-lg border-b border-border/20">
      <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto">
        {/* Botão de voltar */}
        <div className="flex items-center">
          {shouldShowBackButton ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBackPress}
              className="p-1 text-mobile-header-foreground hover:bg-primary/10 mr-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
          ) : (
            <div className="w-9" /> // Espaçamento quando não há botão
          )}
        </div>

        {/* Título */}
        <h1 className="text-lg font-semibold text-mobile-header-foreground text-center flex-1">
          {getPageTitle()}
        </h1>

        {/* Ação do lado direito */}
        <div className="flex items-center">
          {rightAction || <div className="w-9" />}
        </div>
      </div>
    </div>
  );
};

export default StackNavigator;