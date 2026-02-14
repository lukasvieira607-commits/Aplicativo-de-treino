import { Card } from "@/components/ui/card";

const conversas = [
  { id: 1, nome: "Marcos Silva", ultima: "Posso começar amanhã às 9h." },
  { id: 2, nome: "Carla Souza", ultima: "Tenho horário disponível no sábado." }
];

const mensagens = [
  { id: 1, lado: "left", texto: "Olá, consegue vir hoje?" },
  { id: 2, lado: "right", texto: "Consigo sim, às 18h." },
  { id: 3, lado: "left", texto: "Perfeito, combinado!" }
];

export function ChatLayout() {
  return (
    <div className="grid min-h-[420px] overflow-hidden rounded-xl border border-slate-200 md:grid-cols-[280px_1fr]">
      <aside className="border-r border-slate-200 bg-white">
        {conversas.map((conversa) => (
          <button key={conversa.id} className="w-full border-b border-slate-100 p-4 text-left hover:bg-slate-50">
            <p className="font-semibold">{conversa.nome}</p>
            <p className="text-sm text-mutedForeground">{conversa.ultima}</p>
          </button>
        ))}
      </aside>
      <Card className="rounded-none border-0 shadow-none">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="space-y-3">
            {mensagens.map((mensagem) => (
              <div key={mensagem.id} className={`max-w-[70%] rounded-lg p-3 text-sm ${mensagem.lado === "right" ? "ml-auto bg-primary text-white" : "bg-slate-100 text-foreground"}`}>
                {mensagem.texto}
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-slate-200 p-3 text-sm text-mutedForeground">Campo de mensagem conectado à tabela mensagens</div>
        </div>
      </Card>
    </div>
  );
}
