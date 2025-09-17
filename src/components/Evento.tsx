import { Calendar, MapPin, Users, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface EventoProps {
  id?: string;
  titulo?: string;
  descricao?: string;
  data?: string;
  local?: string;
  participantes?: number;
  categoria?: string;
}

const Evento = ({ 
  titulo = "Workshop React Native",
  descricao = "Aprenda a desenvolver aplicações mobile com React Native, incluindo navegação, componentes e integração com APIs.",
  data = "2024-10-15",
  local = "Laboratório de Informática - Sala 101",
  participantes = 25,
  categoria = "Workshop"
}: EventoProps) => {
  const formatarData = (data: string) => {
    return new Date(data).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="p-4">
      <Card className="overflow-hidden shadow-[var(--shadow-card)] bg-[var(--gradient-card)] border-border/50">
        <div className="p-6 space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Badge variant="secondary" className="mb-2 bg-primary/10 text-primary border-primary/20">
                {categoria}
              </Badge>
              <h3 className="text-xl font-bold text-foreground mb-2">{titulo}</h3>
            </div>
          </div>

          {/* Descrição */}
          <p className="text-muted-foreground leading-relaxed">
            {descricao}
          </p>

          {/* Informações do evento */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-primary" />
              <span className="text-foreground">{formatarData(data)}</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-foreground">{local}</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-foreground">{participantes} participantes</span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-foreground">14:00 - 17:00</span>
            </div>
          </div>

          {/* Ações */}
          <div className="flex gap-3 pt-4">
            <Button className="flex-1 bg-[var(--gradient-primary)] hover:opacity-90 text-primary-foreground shadow-[var(--shadow-button)]">
              Participar
            </Button>
            <Button variant="outline" className="border-primary/20 text-primary hover:bg-primary/10">
              Detalhes
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Evento;