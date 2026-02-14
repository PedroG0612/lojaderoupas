import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Shirt, ShoppingBag, Sparkles, Tag } from "lucide-react";

export default function Index() {
  const { data: destaques } = useQuery({
    queryKey: ["produtos-destaque"],
    queryFn: async () => {
      const { data } = await supabase
        .from("produtos")
        .select("*")
        .eq("destaque", true)
        .limit(8);
      return data ?? [];
    },
  });

  const { data: novos } = useQuery({
    queryKey: ["produtos-novos"],
    queryFn: async () => {
      const { data } = await supabase
        .from("produtos")
        .select("*")
        .eq("novo", true)
        .limit(4);
      return data ?? [];
    },
  });

  const { data: ofertas } = useQuery({
    queryKey: ["produtos-oferta"],
    queryFn: async () => {
      const { data } = await supabase
        .from("produtos")
        .select("*")
        .eq("oferta", true)
        .limit(4);
      return data ?? [];
    },
  });

  const { data: categorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: async () => {
      const { data } = await supabase.from("categorias").select("*");
      return data ?? [];
    },
  });

  return (
    <Layout>
      {/* Hero */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto flex flex-col items-center px-4 py-16 text-center md:py-24">
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
            Vista-se com <span className="underline decoration-4 underline-offset-4">estilo</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-primary-foreground/80">
            As melhores marcas, os melhores preços. Confira as novidades e ofertas exclusivas da RedeModa.
          </p>
          <Link to="/produtos">
            <Button
              size="lg"
              className="mt-8 bg-background text-foreground hover:bg-background/90"
            >
              Ver Produtos <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Categorias */}
      {categorias && categorias.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="mb-6 text-2xl font-bold">Categorias</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {categorias.map((cat) => (
              <Link
                key={cat.id}
                to={`/produtos?categoria=${cat.id}`}
                className="flex flex-col items-center gap-2 rounded-lg border bg-card p-4 transition-shadow hover:shadow-md"
              >
                <Shirt className="h-8 w-8 text-primary" />
                <span className="text-sm font-medium">{cat.nome}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Destaques */}
      {destaques && destaques.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-2xl font-bold">
              <Sparkles className="h-6 w-6 text-primary" /> Destaques
            </h2>
            <Link to="/produtos" className="text-sm font-medium text-primary hover:underline">
              Ver todos <ArrowRight className="inline h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {destaques.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        </section>
      )}

      {/* Novidades */}
      {novos && novos.length > 0 && (
        <section className="bg-muted">
          <div className="container mx-auto px-4 py-12">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
              <ShoppingBag className="h-6 w-6 text-primary" /> Novidades
            </h2>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {novos.map((p) => (
                <ProductCard key={p.id} produto={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Ofertas */}
      {ofertas && ofertas.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
            <Tag className="h-6 w-6 text-primary" /> Ofertas
          </h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {ofertas.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-3xl font-bold">Não perca nossas promoções!</h2>
          <p className="mt-2 text-primary-foreground/80">
            Visite uma de nossas lojas ou compre online agora mesmo.
          </p>
          <Link to="/lojas">
            <Button size="lg" className="mt-6 bg-background text-foreground hover:bg-background/90">
              Encontre uma loja
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
