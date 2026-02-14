import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Plus, Trash2, Pencil, Check, X } from "lucide-react";

export default function AdminCategorias() {
  const queryClient = useQueryClient();
  const [novaCategoria, setNovaCategoria] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingNome, setEditingNome] = useState("");

  const { data: categorias } = useQuery({
    queryKey: ["categorias"],
    queryFn: async () => {
      const { data } = await supabase.from("categorias").select("*").order("nome");
      return data ?? [];
    },
  });

  const addMutation = useMutation({
    mutationFn: async (nome: string) => {
      const { error } = await supabase.from("categorias").insert({ nome });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      setNovaCategoria("");
      toast.success("Categoria criada!");
    },
    onError: () => toast.error("Erro ao criar categoria"),
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, nome }: { id: string; nome: string }) => {
      const { error } = await supabase.from("categorias").update({ nome }).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      setEditingId(null);
      toast.success("Categoria atualizada!");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("categorias").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categorias"] });
      toast.success("Categoria removida!");
    },
  });

  return (
    <AdminLayout>
      <h1 className="mb-6 text-2xl font-bold">Categorias</h1>

      <div className="mb-6 flex gap-2">
        <Input
          placeholder="Nova categoria..."
          value={novaCategoria}
          onChange={(e) => setNovaCategoria(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && novaCategoria && addMutation.mutate(novaCategoria)}
        />
        <Button onClick={() => novaCategoria && addMutation.mutate(novaCategoria)}>
          <Plus className="mr-2 h-4 w-4" /> Adicionar
        </Button>
      </div>

      <div className="space-y-2">
        {categorias?.map((cat) => (
          <div key={cat.id} className="flex items-center gap-2 rounded-lg border bg-card p-3">
            {editingId === cat.id ? (
              <>
                <Input
                  value={editingNome}
                  onChange={(e) => setEditingNome(e.target.value)}
                  className="flex-1"
                  autoFocus
                />
                <Button size="icon" variant="ghost" onClick={() => updateMutation.mutate({ id: cat.id, nome: editingNome })}>
                  <Check className="h-4 w-4 text-green-600" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => setEditingId(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <span className="flex-1 font-medium">{cat.nome}</span>
                <Button size="icon" variant="ghost" onClick={() => { setEditingId(cat.id); setEditingNome(cat.nome); }}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" className="text-destructive" onClick={() => deleteMutation.mutate(cat.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </>
            )}
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
