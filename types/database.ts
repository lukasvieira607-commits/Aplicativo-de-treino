export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  public: {
    Tables: {
      servicos: {
        Row: {
          id: number;
          user_id: string;
          titulo: string;
          descricao: string;
          categoria: string;
          preco_estimado: number;
          imagem_url: string | null;
          created_at: string;
        };
      };
      profiles: {
        Row: {
          id: string;
          nome: string;
          avatar_url: string | null;
          telefone: string | null;
        };
      };
      avaliacoes: {
        Row: {
          id: number;
          servico_id: number;
          avaliador_nome: string;
          nota: number;
          comentario: string;
          created_at: string;
        };
      };
      mensagens: {
        Row: {
          id: number;
          conversa_id: number;
          remetente_id: string;
          destinatario_id: string;
          conteudo: string;
          created_at: string;
        };
      };
      favoritos: {
        Row: {
          id: number;
          user_id: string;
          servico_id: number;
          created_at: string;
        };
      };
    };
    Views: {
      v_servicos_destaque: {
        Row: {
          id: number;
          titulo: string;
          categoria: string;
          preco_estimado: number;
          imagem_url: string | null;
          prestador_nome: string;
          prestador_avatar: string | null;
          media_estrelas: number;
        };
      };
    };
  };
}
