import StackNavigator from "@/components/navigation/StackNavigator";
import BottomTabNavigator from "@/components/navigation/BottomTabNavigator";
import Evento from "@/components/Evento";
import { Card } from "@/components/ui/card";
import { Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

const Eventos = () => {
  const eventos = [
    {
      id: "1",
      titulo: "Workshop React Native",
      descricao: "Aprenda a desenvolver aplicações mobile com React Native, incluindo navegação, componentes e integração com APIs.",
      data: "2024-10-15",
      local: "Laboratório de Informática - Sala 101",
      participantes: 25,
      categoria: "Workshop"
    },
    {
      id: "2",
      titulo: "Hackathon Mobile Dev",
      descricao: "Competição de desenvolvimento mobile com foco em soluções inovadoras para problemas do cotidiano.",
      data: "2024-10-22",
      local: "Auditório Principal",
      participantes: 50,
      categoria: "Competição"
    },
    {
      id: "3",
      titulo: "Palestra: UI/UX Mobile",
      descricao: "Princípios de design para interfaces mobile e experiência do usuário em dispositivos móveis.",
      data: "2024-10-28",
      local: "Sala de Conferências",
      participantes: 35,
      categoria: "Palestra"
    }
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <StackNavigator 
        title="Eventos" 
        showBackButton={false}
        rightAction={
          <Button 
            size="sm" 
            variant="ghost" 
            className="p-2 text-primary"
            onClick={() => {
              const titulo = prompt("Título do evento:");
              const data = prompt("Data (DD/MM/AAAA):");
              const local = prompt("Local:");
              if (titulo && data && local) {
                alert(`Evento criado!\nTítulo: ${titulo}\nData: ${data}\nLocal: ${local}`);
              }
            }}
          >
            <Plus className="w-5 h-5" />
          </Button>
        }
      />
      
      <div className="p-4 space-y-4">
        {/* Header da seção */}
        <Card className="p-4 bg-[var(--gradient-primary)] border-0">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-primary-foreground" />
            <div>
              <h2 className="text-lg font-semibold text-primary-foreground">
                Próximos Eventos
              </h2>
              <p className="text-primary-foreground/80 text-sm">
                {eventos.length} eventos disponíveis
              </p>
            </div>
          </div>
        </Card>

        {/* Lista de eventos */}
        <div className="space-y-4">
          {eventos.map((evento) => (
            <Evento key={evento.id} {...evento} />
          ))}
        </div>

        {/* Card de convite */}
        <Card className="p-6 bg-[var(--gradient-card)] border-border/50 text-center">
          <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">
            Organize seu evento
          </h3>
          <p className="text-muted-foreground mb-4">
            Tem uma ideia para um workshop ou palestra? Compartilhe com a comunidade!
          </p>
          <Button 
            className="bg-[var(--gradient-accent)] hover:opacity-90 text-primary-foreground"
            onClick={() => {
              const titulo = prompt("Título do evento:");
              const descricao = prompt("Descrição:");
              const data = prompt("Data (DD/MM/AAAA):");
              const local = prompt("Local:");
              const categoria = prompt("Categoria (Workshop, Palestra, Competição):");
              
              if (titulo && descricao && data && local && categoria) {
                alert(`Evento "${titulo}" criado com sucesso!\n\nDescrição: ${descricao}\nData: ${data}\nLocal: ${local}\nCategoria: ${categoria}`);
              }
            }}
          >
            Criar Evento
          </Button>
        </Card>
      </div>

      <BottomTabNavigator />
    </div>
  );
};

export default Eventos;