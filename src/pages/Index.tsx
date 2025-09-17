import StackNavigator from "@/components/navigation/StackNavigator";
import BottomTabNavigator from "@/components/navigation/BottomTabNavigator";
import Evento from "@/components/Evento";
import UsuarioGithub from "@/components/UsuarioGithub";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Smartphone, 
  Calendar, 
  Github, 
  User, 
  ArrowRight,
  Zap,
  Code,
  Layers
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Stack Navigator",
      description: "Navegação em pilha com transições suaves"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Bottom Tabs",
      description: "Navegação por abas na parte inferior"
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Componentes",
      description: "Evento.js e UsuarioGithub.js implementados"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <StackNavigator 
        title="App Mobile" 
        showBackButton={false}
      />
      
      <div className="p-4 space-y-6">
        {/* Hero Section */}
        <Card className="p-6 bg-[var(--gradient-primary)] border-0 text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary-foreground/10 rounded-full">
              <Smartphone className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground mb-2">
            Aplicativo Mobile
          </h1>
          <p className="text-primary-foreground/80">
            Demonstração de navegação Stack e Bottom Tabs
          </p>
        </Card>

        {/* Features */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-foreground px-2">
            Recursos Implementados
          </h2>
          {features.map((feature, index) => (
            <Card key={index} className="p-4 bg-[var(--gradient-card)] border-border/50 hover:bg-[var(--gradient-card)]/80 transition-all duration-200 cursor-pointer" onClick={() => {
              if (index === 0) window.alert('Stack Navigator: Navegação hierárquica entre telas');
              if (index === 1) window.alert('Bottom Tabs: Navegação principal do app');
              if (index === 2) window.alert('Componentes customizados para eventos e perfis GitHub');
            }}>
              <div className="flex items-center gap-4">
                <div className="text-primary">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
              </div>
            </Card>
          ))}
        </div>

        {/* Preview dos componentes */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground px-2">
            Componentes em Ação
          </h2>
          
          {/* Preview do Evento */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground px-2">
              Componente Evento
            </h3>
            <Evento />
          </div>

          {/* Preview do GitHub User */}
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground px-2">
              Componente UsuarioGithub
            </h3>
            <UsuarioGithub username="marikeiske" />
          </div>
        </div>

        {/* Call to Action */}
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50 text-center">
          <User className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Explore o App
          </h3>
          <p className="text-muted-foreground mb-4">
            Use a navegação inferior para explorar todas as funcionalidades
          </p>
          <div className="flex gap-2 justify-center">
            <Button size="sm" className="bg-[var(--gradient-primary)] hover:opacity-90 text-primary-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              Ver Eventos
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 text-primary hover:bg-primary/10">
              <Github className="w-4 h-4 mr-2" />
              GitHub
            </Button>
          </div>
        </Card>
      </div>

      <BottomTabNavigator />
    </div>
  );
};

export default Index;
