import { Search } from "lucide-react";
import { ServiceCard } from "@/components/service-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getServicosDestaque } from "@/lib/queries";

const categorias = ["Reformas", "Aulas", "Culinária"];

export default async function HomePage() {
  const destaques = await getServicosDestaque();

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 md:px-6">
      <section className="rounded-3xl bg-gradient-to-br from-[#059669] to-[#34D399] p-8 text-white md:p-12">
        <h1 className="text-3xl font-bold md:text-5xl">Encontre profissionais de confiança no seu condomínio</h1>
        <div className="mt-8 rounded-2xl bg-white p-4 shadow-sm">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <Input className="h-12 border-0 bg-slate-50 pl-11" placeholder="Busque por eletricista, professor, confeiteira..." />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {categorias.map((categoria) => (
              <Badge key={categoria}>{categoria}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Serviços em destaque</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {destaques.map((servico) => (
            <ServiceCard key={servico.id} servico={servico} />
          ))}
        </div>
      </section>

      <Button className="fixed bottom-5 right-5 z-50 rounded-full px-6 py-6 text-base shadow-lg md:hidden">Anunciar</Button>
    </main>
  );
}
