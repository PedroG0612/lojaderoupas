import Layout from "@/components/layout/Layout";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";

export default function Carrinho() {
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto flex flex-col items-center px-4 py-20 text-center">
          <ShoppingBag className="mb-4 h-16 w-16 text-muted-foreground" />
          <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
          <p className="mt-2 text-muted-foreground">Adicione produtos para continuar comprando.</p>
          <Link to="/produtos">
            <Button className="mt-6">Ver Produtos</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Carrinho</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => {
              const key = `${item.id}-${item.tamanho}-${item.cor}`;
              const price = item.preco_promocional ?? item.preco;
              return (
                <div key={key} className="flex gap-4 rounded-lg border p-4">
                  <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded bg-muted">
                    {item.imagem_url ? (
                      <img src={item.imagem_url} alt={item.nome} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-muted-foreground">Sem img</div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-semibold">{item.nome}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.tamanho} · {item.cor}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.tamanho, item.cor, item.quantidade - 1)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-6 text-center text-sm">{item.quantidade}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, item.tamanho, item.cor, item.quantidade + 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold">R$ {(price * item.quantidade).toFixed(2)}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => removeItem(item.id, item.tamanho, item.cor)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Resumo */}
          <div className="rounded-lg border bg-card p-6">
            <h2 className="mb-4 text-xl font-bold">Resumo</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Itens</span>
                <span>{items.reduce((s, i) => s + i.quantidade, 0)}</span>
              </div>
              <div className="flex justify-between border-t pt-2 text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">R$ {total.toFixed(2)}</span>
              </div>
            </div>
            <Button className="mt-6 w-full" size="lg">
              Finalizar Compra
            </Button>
            <Button variant="outline" className="mt-2 w-full" onClick={clearCart}>
              Limpar Carrinho
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
