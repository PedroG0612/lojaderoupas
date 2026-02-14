import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import AdminLayout from "./AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

type Produto = Tables<"produtos">;

export default function AdminProdutos() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Produto | null>(null);

  const { data: produtos } = useQuery({
    queryKey: ["admin-produtos"],
    queryFn: async () => {
      const { data } = await supabase.from("produtos").select("*, categorias(nome)").order("created_at", { ascending: false });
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

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("produtos").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-produtos"] });
      toast.success("Produto removido!");
    },
  });

  const openEdit = (p: Produto) => {
    setEditing(p);
    setOpen(true);
  };

  const openNew = () => {
    setEditing(null);
    setOpen(true);
  };

  return (
    <AdminLayout>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Produtos</h1>
        <Button onClick={openNew}><Plus className="mr-2 h-4 w-4" /> Novo Produto</Button>
      </div>

      <div className="overflow-x-auto rounded-lg border bg-card">
        <table className="w-full text-sm">
          <thead className="border-b bg-muted/50">
            <tr>
              <th className="p-3 text-left">Nome</th>
              <th className="p-3 text-left">Categoria</th>
              <th className="p-3 text-right">Preço</th>
              <th className="p-3 text-center">Oferta</th>
              <th className="p-3 text-center">Novo</th>
              <th className="p-3 text-center">Destaque</th>
              <th className="p-3 text-right">Ações</th>
            </tr>
          </thead>
          <tbody>
            {produtos?.map((p) => (
              <tr key={p.id} className="border-b last:border-0">
                <td className="p-3 font-medium">{p.nome}</td>
                <td className="p-3 text-muted-foreground">{(p.categorias as any)?.nome ?? "-"}</td>
                <td className="p-3 text-right">R$ {p.preco.toFixed(2)}</td>
                <td className="p-3 text-center">{p.oferta ? "✅" : "-"}</td>
                <td className="p-3 text-center">{p.novo ? "✅" : "-"}</td>
                <td className="p-3 text-center">{p.destaque ? "✅" : "-"}</td>
                <td className="p-3 text-right">
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteMutation.mutate(p.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ProdutoDialog
        open={open}
        onOpenChange={setOpen}
        produto={editing}
        categorias={categorias ?? []}
      />
    </AdminLayout>
  );
}

function ProdutoDialog({
  open,
  onOpenChange,
  produto,
  categorias,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  produto: Produto | null;
  categorias: Tables<"categorias">[];
}) {
  const queryClient = useQueryClient();
  const isEdit = !!produto;
  const [form, setForm] = useState<any>({});
  const [imageFile, setImageFile] = useState<File | null>(null);

  const resetForm = () => {
    if (produto) {
      setForm({
        nome: produto.nome,
        descricao: produto.descricao ?? "",
        categoria_id: produto.categoria_id ?? "",
        preco: produto.preco,
        preco_promocional: produto.preco_promocional ?? "",
        estoque: produto.estoque,
        tamanhos: produto.tamanhos?.join(", ") ?? "",
        cores: produto.cores?.join(", ") ?? "",
        destaque: produto.destaque,
        novo: produto.novo,
        oferta: produto.oferta,
      });
    } else {
      setForm({
        nome: "", descricao: "", categoria_id: "", preco: 0, preco_promocional: "",
        estoque: 0, tamanhos: "", cores: "", destaque: false, novo: false, oferta: false,
      });
    }
    setImageFile(null);
  };

  // Reset when dialog opens
  useState(() => { resetForm(); });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let imagem_url = produto?.imagem_url ?? "";

    // Upload image if selected
    if (imageFile) {
      const ext = imageFile.name.split(".").pop();
      const path = `${Date.now()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from("produtos").upload(path, imageFile);
      if (uploadError) {
        toast.error("Erro ao enviar imagem");
        return;
      }
      const { data: urlData } = supabase.storage.from("produtos").getPublicUrl(path);
      imagem_url = urlData.publicUrl;
    }

    const payload = {
      nome: form.nome,
      descricao: form.descricao,
      categoria_id: form.categoria_id || null,
      preco: Number(form.preco),
      preco_promocional: form.preco_promocional ? Number(form.preco_promocional) : null,
      estoque: Number(form.estoque),
      tamanhos: form.tamanhos ? form.tamanhos.split(",").map((s: string) => s.trim()).filter(Boolean) : [],
      cores: form.cores ? form.cores.split(",").map((s: string) => s.trim()).filter(Boolean) : [],
      destaque: form.destaque,
      novo: form.novo,
      oferta: form.oferta,
      imagem_url,
    };

    if (isEdit) {
      const { error } = await supabase.from("produtos").update(payload).eq("id", produto!.id);
      if (error) { toast.error("Erro ao atualizar"); return; }
      toast.success("Produto atualizado!");
    } else {
      const { error } = await supabase.from("produtos").insert(payload as TablesInsert<"produtos">);
      if (error) { toast.error("Erro ao criar"); return; }
      toast.success("Produto criado!");
    }

    queryClient.invalidateQueries({ queryKey: ["admin-produtos"] });
    onOpenChange(false);
  };

  const set = (key: string, value: any) => setForm((prev: any) => ({ ...prev, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (v) resetForm(); }}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Editar Produto" : "Novo Produto"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label>Nome</Label>
            <Input value={form.nome ?? ""} onChange={(e) => set("nome", e.target.value)} required />
          </div>
          <div>
            <Label>Descrição</Label>
            <Textarea value={form.descricao ?? ""} onChange={(e) => set("descricao", e.target.value)} />
          </div>
          <div>
            <Label>Categoria</Label>
            <Select value={form.categoria_id ?? ""} onValueChange={(v) => set("categoria_id", v)}>
              <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
              <SelectContent>
                {categorias.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.nome}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Preço</Label>
              <Input type="number" step="0.01" value={form.preco ?? 0} onChange={(e) => set("preco", e.target.value)} required />
            </div>
            <div>
              <Label>Preço Promocional</Label>
              <Input type="number" step="0.01" value={form.preco_promocional ?? ""} onChange={(e) => set("preco_promocional", e.target.value)} />
            </div>
          </div>
          <div>
            <Label>Estoque</Label>
            <Input type="number" value={form.estoque ?? 0} onChange={(e) => set("estoque", e.target.value)} />
          </div>
          <div>
            <Label>Tamanhos (separados por vírgula)</Label>
            <Input value={form.tamanhos ?? ""} onChange={(e) => set("tamanhos", e.target.value)} placeholder="P, M, G, GG" />
          </div>
          <div>
            <Label>Cores (separadas por vírgula)</Label>
            <Input value={form.cores ?? ""} onChange={(e) => set("cores", e.target.value)} placeholder="Preto, Branco, Vermelho" />
          </div>
          <div>
            <Label>Imagem</Label>
            <Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={form.destaque ?? false} onCheckedChange={(v) => set("destaque", v)} /> Destaque
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={form.novo ?? false} onCheckedChange={(v) => set("novo", v)} /> Novo
            </label>
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={form.oferta ?? false} onCheckedChange={(v) => set("oferta", v)} /> Oferta
            </label>
          </div>
          <Button type="submit" className="w-full">{isEdit ? "Salvar" : "Criar"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
