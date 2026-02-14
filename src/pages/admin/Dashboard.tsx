import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "./AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Tag, Sparkles, ShoppingBag } from "lucide-react";

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [produtos, ofertas, novos, pedidos] = await Promise.all([
        supabase.from("produtos").select("id", { count: "exact", head: true }),
        supabase.from("produtos").select("id", { count: "exact", head: true }).eq("oferta", true),
        supabase.from("produtos").select("id", { count: "exact", head: true }).eq("novo", true),
        supabase.from("pedidos").select("id", { count: "exact", head: true }),
      ]);
      return {
        totalProdutos: produtos.count ?? 0,
        totalOfertas: ofertas.count ?? 0,
        totalNovos: novos.count ?? 0,
        totalPedidos: pedidos.count ?? 0,
      };
    },
  });

  const cards = [
    { label: "Total Produtos", value: stats?.totalProdutos ?? 0, icon: Package, color: "text-primary" },
    { label: "Em Oferta", value: stats?.totalOfertas ?? 0, icon: Tag, color: "text-primary" },
    { label: "Novos", value: stats?.totalNovos ?? 0, icon: Sparkles, color: "text-primary" },
    { label: "Pedidos", value: stats?.totalPedidos ?? 0, icon: ShoppingBag, color: "text-primary" },
  ];

  return (
    <AdminLayout>
      <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Card key={card.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{card.label}</CardTitle>
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminLayout>
  );
}
