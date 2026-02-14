
-- Fix lojas: replace FOR ALL with specific operations
DROP POLICY "Admins can manage lojas" ON public.lojas;
CREATE POLICY "Admins can insert lojas" ON public.lojas FOR INSERT TO authenticated WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can update lojas" ON public.lojas FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can delete lojas" ON public.lojas FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));
