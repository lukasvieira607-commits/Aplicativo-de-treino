import { Database } from "@/types/database";

type Destaque = Database["public"]["Views"]["v_servicos_destaque"]["Row"];
type Avaliacao = Database["public"]["Tables"]["avaliacoes"]["Row"];
type Servico = Database["public"]["Tables"]["servicos"]["Row"];

export const mockDestaques: Destaque[] = [
  {
    id: 42,
    titulo: "Pintura residencial completa",
    categoria: "Reformas",
    preco_estimado: 850,
    imagem_url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200",
    prestador_nome: "Marcos Silva",
    prestador_avatar: "https://i.pravatar.cc/100?img=12",
    media_estrelas: 4.8
  },
  {
    id: 43,
    titulo: "Aulas de reforço escolar",
    categoria: "Aulas",
    preco_estimado: 70,
    imagem_url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200",
    prestador_nome: "Carla Souza",
    prestador_avatar: "https://i.pravatar.cc/100?img=32",
    media_estrelas: 4.9
  },
  {
    id: 44,
    titulo: "Marmitas fitness da semana",
    categoria: "Culinária",
    preco_estimado: 35,
    imagem_url: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=1200",
    prestador_nome: "Rita Gomes",
    prestador_avatar: "https://i.pravatar.cc/100?img=45",
    media_estrelas: 4.7
  }
];

export const mockAvaliacoes: Avaliacao[] = [
  { id: 1, servico_id: 42, avaliador_nome: "João", nota: 5, comentario: "Pontual e caprichoso.", created_at: new Date().toISOString() },
  { id: 2, servico_id: 42, avaliador_nome: "Lívia", nota: 4, comentario: "Serviço ótimo e preço justo.", created_at: new Date().toISOString() }
];

export const mockServicos: Servico[] = [
  {
    id: 42,
    user_id: "demo-user",
    titulo: "Pintura residencial completa",
    descricao: "Serviço de pintura interna e externa com acabamento premium.",
    categoria: "Reformas",
    preco_estimado: 850,
    imagem_url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200",
    created_at: new Date().toISOString()
  }
];
