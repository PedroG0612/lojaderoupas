import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/layout/Layout";
import ProductCard from "@/components/ProductCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

export default function Produtos() {
  const [searchParams] = useSearchParams();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState(searchParams.get("categoria") ?? "all");
  const [filtro, setFiltro] = useState("todos");
  const [ordenar, setOrdenar] = useState("recentes");

  const { data: categorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: async () => {
      const { data } = await supabase.from("categorias").select("*");
      return data ?? [];
    },
  });

  const { data: produtos, isLoading } = useQuery({
    queryKey: ["produtos", categoria, filtro, ordenar, busca],
    queryFn: async () => {
      let query = supabase.from("produtos").select("*");

      if (categoria !== "all") query = query.eq("categoria_id", categoria);
      if (filtro === "oferta") query = query.eq("oferta", true);
      if (filtro === "novo") query = query.eq("novo", true);
      if (filtro === "destaque") query = query.eq("destaque", true);
      if (busca) query = query.ilike("nome", `%${busca}%`);

      if (ordenar === "menor") query = query.order("preco", { ascending: true });
      else if (ordenar === "maior") query = query.order("preco", { ascending: false });
      else query = query.order("created_at", { ascending: false });

      const { data } = await query;
      return data ?? [];
    },
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Produtos</h1>

        {/* Filtros */}
        <div className="mb-6 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={categoria} onValueChange={setCategoria}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Categoria" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas</SelectItem>
              {categorias?.map((c) => (
                <SelectItem key={c.id} value={c.id}>{c.nome}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filtro} onValueChange={setFiltro}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Filtro" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="oferta">Ofertas</SelectItem>
              <SelectItem value="novo">Novos</SelectItem>
              <SelectItem value="destaque">Destaques</SelectItem>
            </SelectContent>
          </Select>
          <Select value={ordenar} onValueChange={setOrdenar}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Ordenar" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recentes">Mais recentes</SelectItem>
              <SelectItem value="menor">Menor preço</SelectItem>
              <SelectItem value="maior">Maior preço</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="py-20 text-center text-muted-foreground">Carregando...</div>
        ) : produtos && produtos.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {produtos.map((p) => (
              <ProductCard key={p.id} produto={p} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center text-muted-foreground">
            Nenhum produto encontrado.
          </div>
        )}
      </div>
    </Layout>
  );
}
