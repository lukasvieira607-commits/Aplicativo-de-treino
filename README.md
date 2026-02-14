# Vizinho Indica - Arquitetura Full-stack

Scaffolding full-stack em **Next.js + TypeScript + Tailwind + Shadcn/UI**, integrado ao **Supabase** para autenticação e dados.

## Stack
- **Frontend:** Next.js App Router, Tailwind CSS (Light Mode), Shadcn/UI.
- **Backend:** Supabase (tabelas `servicos`, `profiles`, `avaliacoes`, `mensagens`, `favoritos` e view `v_servicos_destaque`).
- **Roteamento com ID numérico (int8):** `/servico/:id`.

## Páginas
- `/` Home com Hero gradiente, busca central, filtros por categorias e grid usando `v_servicos_destaque`.
- `/servico/:id` detalhes com layout de 2 colunas, card sticky do prestador, ações de chat/favoritar e prova social de `avaliacoes`.
- `/dashboard` área protegida (scaffold): Meus anúncios (`servicos`), favoritos e chat estilo WhatsApp Web (`mensagens`).
- `/login` e `/registro` com `Auth` do Supabase.

## Variáveis de ambiente
Crie um `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Rodar localmente
```bash
npm install
npm run dev
```

