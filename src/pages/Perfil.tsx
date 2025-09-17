import StackNavigator from "@/components/navigation/StackNavigator";
import BottomTabNavigator from "@/components/navigation/BottomTabNavigator";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  HelpCircle, 
  LogOut,
  Calendar,
  Github,
  Mail,
  Phone
} from "lucide-react";

const Perfil = () => {
  const userProfile = {
    name: "marikeiske",
    email: "marikeiske@email.com",
    phone: "+55 11 99999-9999",
    avatar: "https://github.com/marikeiske.png",
    role: "Desenvolvedor Mobile",
    joinDate: "Janeiro 2024",
    githubUrl: "https://github.com/marikeiske",
    stats: {
      eventos: 12,
      repos: 25,
      seguidores: 150
    }
  };

  const menuItems = [
    {
      icon: <User className="w-5 h-5" />,
      title: "Editar Perfil",
      description: "Atualize suas informações pessoais",
      action: () => {
        const nome = prompt("Digite seu nome:", userProfile.name);
        const email = prompt("Digite seu email:", userProfile.email);
        if (nome && email) {
          alert(`Perfil atualizado!\nNome: ${nome}\nEmail: ${email}`);
        }
      }
    },
    {
      icon: <Bell className="w-5 h-5" />,
      title: "Notificações",
      description: "Gerencie suas preferências de notificação",
      action: () => {
        const opcoes = ["Todas as notificações", "Apenas eventos", "Apenas GitHub", "Desativar todas"];
        const escolha = prompt(`Escolha uma opção:\n${opcoes.map((opt, i) => `${i+1}. ${opt}`).join('\n')}`);
        if (escolha) {
          const indice = parseInt(escolha) - 1;
          if (indice >= 0 && indice < opcoes.length) {
            alert(`Notificações configuradas para: ${opcoes[indice]}`);
          }
        }
      }
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Privacidade",
      description: "Configurações de segurança e privacidade",
      action: () => {
        const configuracoes = {
          perfil: confirm("Perfil público?"),
          github: confirm("Mostrar repositórios?"),  
          eventos: confirm("Mostrar eventos participados?")
        };
        alert(`Configurações salvas:\nPerfil público: ${configuracoes.perfil ? 'Sim' : 'Não'}\nMostrar GitHub: ${configuracoes.github ? 'Sim' : 'Não'}\nMostrar eventos: ${configuracoes.eventos ? 'Sim' : 'Não'}`);
      }
    },
    {
      icon: <Palette className="w-5 h-5" />,
      title: "Aparência",
      description: "Personalize o tema do aplicativo",
      action: () => {
        const temas = ["Escuro", "Claro", "Automático"];
        const escolha = prompt(`Escolha um tema:\n${temas.map((tema, i) => `${i+1}. ${tema}`).join('\n')}`);
        if (escolha) {
          const indice = parseInt(escolha) - 1;
          if (indice >= 0 && indice < temas.length) {
            alert(`Tema alterado para: ${temas[indice]}`);
          }
        }
      }
    },
    {
      icon: <HelpCircle className="w-5 h-5" />,
      title: "Ajuda & Suporte",
      description: "Central de ajuda e contato",
      action: () => {
        const opcoes = ["FAQ", "Contatar Suporte", "Reportar Bug", "Sugerir Melhoria"];
        const escolha = prompt(`Como podemos ajudar?\n${opcoes.map((opt, i) => `${i+1}. ${opt}`).join('\n')}`);
        if (escolha) {
          const indice = parseInt(escolha) - 1;
          if (indice >= 0 && indice < opcoes.length) {
            alert(`Redirecionando para: ${opcoes[indice]}`);
          }
        }
      }
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <StackNavigator 
        title="Perfil" 
        showBackButton={false}
        rightAction={
          <Button size="sm" variant="ghost" className="p-2 text-primary">
            <Settings className="w-5 h-5" />
          </Button>
        }
      />
      
      <div className="p-4 space-y-4">
        {/* Informações do usuário */}
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50">
          <div className="flex flex-col items-center text-center space-y-4">
            <Avatar className="w-20 h-20 ring-2 ring-primary/20">
              <AvatarImage src={userProfile.avatar} alt={userProfile.name} />
              <AvatarFallback className="text-lg bg-primary/10 text-primary">
                {userProfile.name.charAt(0)}
              </AvatarFallback>
            </Avatar>

            <div>
              <h2 className="text-xl font-bold text-foreground">
                {userProfile.name}
              </h2>
              <Badge variant="secondary" className="mt-1 bg-primary/10 text-primary border-primary/20">
                {userProfile.role}
              </Badge>
              <p className="text-muted-foreground text-sm mt-2">
                Membro desde {userProfile.joinDate}
              </p>
            </div>

            {/* Estatísticas */}
            <div className="grid grid-cols-3 gap-4 w-full pt-4">
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Calendar className="w-4 h-4 text-primary mr-1" />
                </div>
                <div className="text-lg font-bold text-foreground">{userProfile.stats.eventos}</div>
                <div className="text-xs text-muted-foreground">Eventos</div>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center mb-1">
                  <Github className="w-4 h-4 text-primary mr-1" />
                </div>
                <div className="text-lg font-bold text-foreground">{userProfile.stats.repos}</div>
                <div className="text-xs text-muted-foreground">Repositórios</div>
              </div>
              
              <div className="text-center">
                <div className="text-lg font-bold text-foreground">{userProfile.stats.seguidores}</div>
                <div className="text-xs text-muted-foreground">Seguidores</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Informações de contato */}
        <Card className="p-4 bg-[var(--gradient-card)] border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-3">
            Informações de Contato
          </h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              <span className="text-foreground">{userProfile.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <span className="text-foreground">{userProfile.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Github className="w-4 h-4 text-primary" />
              <a 
                href={userProfile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {userProfile.githubUrl}
              </a>
            </div>
          </div>
        </Card>

        {/* Menu de configurações */}
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Card key={index} className="bg-[var(--gradient-card)] border-border/50">
              <Button
                variant="ghost"
                className="w-full p-4 h-auto justify-start hover:bg-primary/5"
                onClick={item.action}
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="text-primary">
                    {item.icon}
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-medium text-foreground">
                      {item.title}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {item.description}
                    </div>
                  </div>
                </div>
              </Button>
            </Card>
          ))}
        </div>

        {/* Botão de logout */}
        <Card className="p-4 bg-[var(--gradient-card)] border-border/50">
          <Button
            variant="ghost"
            className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <LogOut className="w-5 h-5 mr-4" />
            Sair da Conta
          </Button>
        </Card>
      </div>

      <BottomTabNavigator />
    </div>
  );
};

export default Perfil;