import { useState, useEffect } from "react";
import { Github, MapPin, Building, Link as LinkIcon, Users, BookOpen } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  location: string;
  company: string;
  blog: string;
  html_url: string;
}

interface UsuarioGithubProps {
  username?: string;
}

const UsuarioGithub = ({ username = "marikeiske" }: UsuarioGithubProps) => {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (!response.ok) {
          throw new Error('Usuário não encontrado');
        }
        
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao carregar usuário');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [username]);

  if (loading) {
    return (
      <div className="p-4">
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50">
          <div className="animate-pulse space-y-4">
            <div className="w-20 h-20 bg-muted rounded-full mx-auto"></div>
            <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
            <div className="h-3 bg-muted rounded w-1/2 mx-auto"></div>
          </div>
        </Card>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="p-4">
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50">
          <div className="text-center">
            <Github className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-destructive">{error || 'Erro ao carregar usuário'}</p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4">
      <Card className="overflow-hidden shadow-[var(--shadow-card)] bg-[var(--gradient-card)] border-border/50">
        <div className="p-6 space-y-6">
          {/* Avatar e Nome */}
          <div className="text-center space-y-4">
            <Avatar className="w-20 h-20 mx-auto ring-2 ring-primary/20">
              <AvatarImage src={user.avatar_url} alt={user.name || user.login} />
              <AvatarFallback className="text-lg bg-primary/10 text-primary">
                {(user.name || user.login).charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div>
              <h3 className="text-xl font-bold text-foreground">
                {user.name || user.login}
              </h3>
              <p className="text-primary">@{user.login}</p>
            </div>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-center text-muted-foreground leading-relaxed">
              {user.bio}
            </p>
          )}

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4 py-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <BookOpen className="w-4 h-4 text-primary mr-1" />
              </div>
              <div className="text-lg font-bold text-foreground">{user.public_repos}</div>
              <div className="text-xs text-muted-foreground">Repos</div>
            </div>
            
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 text-primary mr-1" />
              </div>
              <div className="text-lg font-bold text-foreground">{user.followers}</div>
              <div className="text-xs text-muted-foreground">Seguidores</div>
            </div>
            
            <div className="text-center">
              <div className="text-lg font-bold text-foreground">{user.following}</div>
              <div className="text-xs text-muted-foreground">Seguindo</div>
            </div>
          </div>

          {/* Informações adicionais */}
          <div className="space-y-3">
            {user.location && (
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground">{user.location}</span>
              </div>
            )}
            
            {user.company && (
              <div className="flex items-center gap-3 text-sm">
                <Building className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground">{user.company}</span>
              </div>
            )}
            
            {user.blog && (
              <div className="flex items-center gap-3 text-sm">
                <LinkIcon className="w-4 h-4 text-primary flex-shrink-0" />
                <a 
                  href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline truncate"
                >
                  {user.blog}
                </a>
              </div>
            )}
          </div>

          {/* Botão GitHub */}
          <Button 
            className="w-full bg-[var(--gradient-primary)] hover:opacity-90 text-primary-foreground shadow-[var(--shadow-button)]"
            onClick={() => window.open(user.html_url, '_blank')}
          >
            <Github className="w-4 h-4 mr-2" />
            Ver no GitHub
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default UsuarioGithub;