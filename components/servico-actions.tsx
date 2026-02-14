"use client";

import { useState } from "react";
import { Heart, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export function ServicoActions() {
  const [favorito, setFavorito] = useState(false);

  return (
    <div className="space-y-3">
      <Dialog>
        <DialogTrigger asChild>
          <Button className="w-full gap-2">
            <MessageCircle className="h-4 w-4" /> Chamar no Chat
          </Button>
        </DialogTrigger>
        <DialogContent>
          <h3 className="text-lg font-semibold">Chat interno</h3>
          <p className="text-sm text-mutedForeground">Abra a área de mensagens no Dashboard para conversar com o prestador em tempo real.</p>
        </DialogContent>
      </Dialog>
      <Button variant="secondary" className="w-full gap-2" onClick={() => setFavorito((prev) => !prev)}>
        <Heart className={favorito ? "h-4 w-4 fill-rose-500 text-rose-500" : "h-4 w-4"} />
        {favorito ? "Favoritado" : "Favoritar"}
      </Button>
    </div>
  );
}
