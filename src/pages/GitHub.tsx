import { useState } from "react";
import StackNavigator from "@/components/navigation/StackNavigator";
import BottomTabNavigator from "@/components/navigation/BottomTabNavigator";
import UsuarioGithub from "@/components/UsuarioGithub";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Github, Search } from "lucide-react";

const GitHub = () => {
  const [username, setUsername] = useState("octocat");
  const [searchUsername, setSearchUsername] = useState("");

  const handleSearch = () => {
    if (searchUsername.trim()) {
      setUsername(searchUsername.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const popularUsers = [
    { username: "torvalds", name: "Linus Torvalds" },
    { username: "gaearon", name: "Dan Abramov" },
    { username: "addyosmani", name: "Addy Osmani" },
    { username: "sindresorhus", name: "Sindre Sorhus" }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <StackNavigator 
        title="GitHub" 
        showBackButton={false}
        rightAction={
          <Button size="sm" variant="ghost" className="p-2 text-primary">
            <Github className="w-5 h-5" />
          </Button>
        }
      />
      
      <div className="p-4 space-y-4">
        {/* Header da seção */}
        <Card className="p-4 bg-[var(--gradient-primary)] border-0">
          <div className="flex items-center gap-3">
            <Github className="w-6 h-6 text-primary-foreground" />
            <div>
              <h2 className="text-lg font-semibold text-primary-foreground">
                Perfis GitHub
              </h2>
              <p className="text-primary-foreground/80 text-sm">
                Explore perfis de desenvolvedores
              </p>
            </div>
          </div>
        </Card>

        {/* Busca de usuário */}
        <Card className="p-4 bg-[var(--gradient-card)] border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-3">
            Buscar usuário
          </h3>
          <div className="flex gap-2">
            <Input
              placeholder="Digite o username..."
              value={searchUsername}
              onChange={(e) => setSearchUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 bg-background/50 border-border/50"
            />
            <Button 
              onClick={handleSearch}
              size="sm"
              className="bg-primary hover:bg-primary/90"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        {/* Usuário atual */}
        <UsuarioGithub username={username} />

        {/* Sugestões de usuários populares */}
        <Card className="p-4 bg-[var(--gradient-card)] border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-3">
            Usuários populares
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {popularUsers.map((user) => (
              <Button
                key={user.username}
                variant="outline"
                size="sm"
                onClick={() => setUsername(user.username)}
                className="justify-start border-border/30 hover:bg-primary/10 hover:border-primary/30"
              >
                <Github className="w-4 h-4 mr-2" />
                <div className="text-left">
                  <div className="text-sm font-medium">{user.name}</div>
                  <div className="text-xs text-muted-foreground">@{user.username}</div>
                </div>
              </Button>
            ))}
          </div>
        </Card>

        {/* Card informativo */}
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50 text-center">
          <Github className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Explore o GitHub
          </h3>
          <p className="text-muted-foreground mb-4">
            Descubra perfis incríveis de desenvolvedores e suas contribuições para o open source.
          </p>
          <Button 
            variant="outline" 
            className="border-primary/20 text-primary hover:bg-primary/10"
            onClick={() => window.open('https://github.com', '_blank')}
          >
            Visitar GitHub
          </Button>
        </Card>
      </div>

      <BottomTabNavigator />
    </div>
  );
};

export default GitHub;