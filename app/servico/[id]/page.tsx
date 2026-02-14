import Image from "next/image";
import { notFound } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating } from "@/components/star-rating";
import { ServicoActions } from "@/components/servico-actions";
import { getAvaliacoesByServicoId, getServicoById } from "@/lib/queries";

export default async function ServicoDetalhes({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const servicoId = Number(id);

  if (!Number.isInteger(servicoId)) notFound();

  const servico = await getServicoById(servicoId);
  if (!servico) notFound();
  const avaliacoes = await getAvaliacoesByServicoId(servicoId);
  const media = avaliacoes.length ? avaliacoes.reduce((acc, item) => acc + item.nota, 0) / avaliacoes.length : 0;

  return (
    <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-[1fr_340px] md:px-6">
      <section className="space-y-6">
        <div className="relative aspect-video overflow-hidden rounded-xl shadow-sm">
          <Image src={servico.imagem_url ?? "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200"} alt={servico.titulo} fill className="object-cover" />
        </div>
        <article className="space-y-4 rounded-xl bg-white p-6 shadow-sm">
          <h1 className="text-3xl font-bold">{servico.titulo}</h1>
          <p className="text-mutedForeground">{servico.descricao}</p>
          <div className="flex items-center gap-3">
            <StarRating rating={media || 0} size="md" />
            <span className="text-sm text-mutedForeground">{avaliacoes.length} avaliações</span>
          </div>
        </article>

        <Card>
          <CardHeader>
            <CardTitle>O que os vizinhos estão dizendo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {avaliacoes.map((avaliacao) => (
              <div key={avaliacao.id} className="rounded-lg border border-slate-100 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-semibold">{avaliacao.avaliador_nome}</p>
                  <StarRating rating={avaliacao.nota} />
                </div>
                <p className="text-sm text-mutedForeground">{avaliacao.comentario}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <aside className="md:sticky md:top-6 md:h-fit">
        <Card>
          <CardHeader>
            <CardTitle>Prestador do serviço</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://i.pravatar.cc/100?img=12" />
                <AvatarFallback>P</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">Profissional local</p>
                <p className="text-sm text-mutedForeground">Perfil via tabela profiles</p>
              </div>
            </div>
            <ServicoActions />
          </CardContent>
        </Card>
      </aside>
    </main>
  );
}
