import { ensureSupabase, supabase } from "@/lib/supabase";
import { mockAvaliacoes, mockDestaques, mockServicos } from "@/lib/mock-data";

export async function getServicosDestaque() {
  if (!supabase) return mockDestaques;
  const client = ensureSupabase();
  const { data } = await client.from("v_servicos_destaque").select("*").order("media_estrelas", { ascending: false }).limit(12);
  return data ?? [];
}

export async function getServicoById(id: number) {
  if (!supabase) return mockServicos.find((item) => item.id === id) ?? null;
  const client = ensureSupabase();
  const { data } = await client.from("servicos").select("*").eq("id", id).single();
  return data;
}

export async function getAvaliacoesByServicoId(servicoId: number) {
  if (!supabase) return mockAvaliacoes.filter((item) => item.servico_id === servicoId);
  const client = ensureSupabase();
  const { data } = await client.from("avaliacoes").select("*").eq("servico_id", servicoId).order("created_at", { ascending: false });
  return data ?? [];
}

export async function getMeusAnuncios(userId: string) {
  if (!supabase) return mockServicos;
  const client = ensureSupabase();
  const { data } = await client.from("servicos").select("*").eq("user_id", userId);
  return data ?? [];
}

export async function getFavoritos(userId: string) {
  if (!supabase) return [];
  const client = ensureSupabase();
  const { data } = await client
    .from("favoritos")
    .select("servicos(*)")
    .eq("user_id", userId);
  return data ?? [];
}

export async function getMensagens(conversaId: number) {
  if (!supabase) return [];
  const client = ensureSupabase();
  const { data } = await client.from("mensagens").select("*").eq("conversa_id", conversaId).order("created_at", { ascending: true });
  return data ?? [];
}
