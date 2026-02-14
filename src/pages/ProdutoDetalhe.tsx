import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { ShoppingCart, Minus, Plus } from "lucide-react";
import { toast } from "sonner";

export default function ProdutoDetalhe() {
  const { id } = useParams();
  const { addItem } = useCart();
  const [tamanho, setTamanho] = useState("");
  const [cor, setCor] = useState("");
  const [qty, setQty] = useState(1);

  const { data: produto, isLoading } = useQuery({
    queryKey: ["produto", id],
    queryFn: async () => {
      const { data } = await supabase
        .from("produtos")
        .select("*, categorias(nome)")
        .eq("id", id!)
        .maybeSingle();
      return data;
    },
    enabled: !!id,
  });

  if (isLoading) return <Layout><div className="py-20 text-center">Carregando...</div></Layout>;
  if (!produto) return <Layout><div className="py-20 text-center">Produto não encontrado.</div></Layout>;

  const hasPromo = produto.oferta && produto.preco_promocional != null && produto.preco_promocional < produto.preco;

  const handleAdd = () => {
    if (produto.tamanhos && produto.tamanhos.length > 0 && !tamanho) {
      toast.error("Selecione um tamanho");
      return;
    }
    if (produto.cores && produto.cores.length > 0 && !cor) {
      toast.error("Selecione uma cor");
      return;
    }
    addItem({
      id: produto.id,
      nome: produto.nome,
      preco: produto.preco,
      preco_promocional: produto.preco_promocional,
      imagem_url: produto.imagem_url,
      tamanho: tamanho || "Único",
      cor: cor || "Padrão",
      quantidade: qty,
    });
    toast.success("Adicionado ao carrinho!");
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Image */}
          <div className="aspect-square overflow-hidden rounded-lg bg-muted">
            {produto.imagem_url ? (
              <img src={produto.imagem_url} alt={produto.nome} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-muted-foreground">Sem imagem</div>
            )}
          </div>

          {/* Info */}
          <div>
            <div className="flex gap-2">
              {produto.novo && <Badge className="bg-foreground text-background">Novo</Badge>}
              {produto.oferta && <Badge className="bg-primary text-primary-foreground">Oferta</Badge>}
            </div>
            {produto.categorias && (
              <p className="mt-2 text-sm text-muted-foreground">{(produto.categorias as any).nome}</p>
            )}
            <h1 className="mt-2 text-3xl font-bold">{produto.nome}</h1>

            <div className="mt-4 flex items-baseline gap-3">
              {hasPromo ? (
                <>
                  <span className="text-xl text-muted-foreground line-through">R$ {produto.preco.toFixed(2)}</span>
                  <span className="text-3xl font-bold text-primary">R$ {produto.preco_promocional!.toFixed(2)}</span>
                </>
              ) : (
                <span className="text-3xl font-bold">R$ {produto.preco.toFixed(2)}</span>
              )}
            </div>

            <p className="mt-4 text-muted-foreground">{produto.descricao || "Sem descrição disponível."}</p>

            {/* Tamanhos */}
            {produto.tamanhos && produto.tamanhos.length > 0 && (
              <div className="mt-6">
                <p className="mb-2 text-sm font-medium">Tamanho</p>
                <div className="flex flex-wrap gap-2">
                  {produto.tamanhos.map((t) => (
                    <Button
                      key={t}
                      variant={tamanho === t ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTamanho(t)}
                    >
                      {t}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Cores */}
            {produto.cores && produto.cores.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-sm font-medium">Cor</p>
                <div className="flex flex-wrap gap-2">
                  {produto.cores.map((c) => (
                    <Button
                      key={c}
                      variant={cor === c ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCor(c)}
                    >
                      {c}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantidade */}
            <div className="mt-6 flex items-center gap-3">
              <Button variant="outline" size="icon" onClick={() => setQty(Math.max(1, qty - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <Button variant="outline" size="icon" onClick={() => setQty(qty + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            <Button size="lg" className="mt-6 w-full" onClick={handleAdd}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Adicionar ao Carrinho
            </Button>

            <p className="mt-3 text-sm text-muted-foreground">
              Estoque: {produto.estoque} unidades
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
