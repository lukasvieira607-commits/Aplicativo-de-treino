import { Pencil, Trash2 } from "lucide-react";
import { ChatLayout } from "@/components/dashboard/chat-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getMeusAnuncios } from "@/lib/queries";

export default async function DashboardPage() {
  const meusAnuncios = await getMeusAnuncios("demo-user");

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 md:px-6">
      <nav className="flex flex-wrap gap-2 rounded-xl bg-white p-3 shadow-sm">
        <Button>Meus Anúncios</Button>
        <Button variant="secondary">Favoritos</Button>
        <Button variant="secondary">Mensagens</Button>
      </nav>

      <section>
        <h1 className="mb-4 text-2xl font-bold">Meus Anúncios</h1>
        <div className="grid gap-4 md:grid-cols-2">
          {meusAnuncios.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle>{item.titulo}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-mutedForeground">{item.descricao}</p>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm"><Pencil className="mr-1 h-4 w-4" />Editar</Button>
                  <Button variant="secondary" size="sm"><Trash2 className="mr-1 h-4 w-4" />Excluir</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Chat Interno</h2>
        <ChatLayout />
      </section>
    </main>
  );
}
