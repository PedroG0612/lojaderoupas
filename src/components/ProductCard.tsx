import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import type { Tables } from "@/integrations/supabase/types";

interface Props {
  produto: Tables<"produtos">;
}

export default function ProductCard({ produto }: Props) {
  const hasPromo = produto.oferta && produto.preco_promocional != null && produto.preco_promocional < produto.preco;

  return (
    <Link
      to={`/produtos/${produto.id}`}
      className="group overflow-hidden rounded-lg border bg-card shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-muted">
        {produto.imagem_url ? (
          <img
            src={produto.imagem_url}
            alt={produto.nome}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            Sem imagem
          </div>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {produto.novo && <Badge className="bg-foreground text-background">Novo</Badge>}
          {produto.oferta && <Badge className="bg-primary text-primary-foreground">Oferta</Badge>}
        </div>
      </div>
      <div className="p-3">
        <h3 className="truncate text-sm font-semibold">{produto.nome}</h3>
        <div className="mt-1 flex items-center gap-2">
          {hasPromo ? (
            <>
              <span className="text-sm text-muted-foreground line-through">
                R$ {produto.preco.toFixed(2)}
              </span>
              <span className="text-lg font-bold text-primary">
                R$ {produto.preco_promocional!.toFixed(2)}
              </span>
            </>
          ) : (
            <span className="text-lg font-bold">R$ {produto.preco.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
