import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "@/components/star-rating";
import { Database } from "@/types/database";

type Destaque = Database["public"]["Views"]["v_servicos_destaque"]["Row"];

export function ServiceCard({ servico }: { servico: Destaque }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-video">
        <Image src={servico.imagem_url ?? "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1200"} alt={servico.titulo} fill className="object-cover" />
      </div>
      <CardContent className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <Badge>{servico.categoria}</Badge>
          <StarRating rating={servico.media_estrelas} />
        </div>
        <Link href={`/servico/${servico.id}`} className="block text-lg font-semibold hover:text-primary">
          {servico.titulo}
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="h-7 w-7">
              <AvatarImage src={servico.prestador_avatar ?? undefined} />
              <AvatarFallback>{servico.prestador_nome.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <p className="text-sm text-mutedForeground">{servico.prestador_nome}</p>
          </div>
          <p className="font-semibold text-primary">R$ {servico.preco_estimado}</p>
        </div>
      </CardContent>
    </Card>
  );
}
