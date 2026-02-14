import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Lojas() {
  const { data: lojas } = useQuery({
    queryKey: ["lojas"],
    queryFn: async () => {
      const { data } = await supabase.from("lojas").select("*");
      return data ?? [];
    },
  });

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-6 text-3xl font-bold">Nossas Lojas</h1>
        {lojas && lojas.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {lojas.map((loja) => (
              <Card key={loja.id}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold">{loja.nome}</h3>
                  <div className="mt-3 space-y-2 text-sm text-muted-foreground">
                    <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {loja.endereco}</p>
                    <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> {loja.telefone}</p>
                    <p className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {loja.horario}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="py-20 text-center text-muted-foreground">Nenhuma loja cadastrada ainda.</p>
        )}
      </div>
    </Layout>
  );
}
