import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-3 text-xl font-extrabold">
              REDE<span className="font-light">MODA</span>
            </h3>
            <p className="text-sm text-background/70">
              A maior rede de moda do Brasil. Estilo, qualidade e preço justo para toda a família.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-semibold uppercase">Navegação</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/" className="hover:text-background">Home</Link></li>
              <li><Link to="/produtos" className="hover:text-background">Produtos</Link></li>
              <li><Link to="/lojas" className="hover:text-background">Lojas</Link></li>
              <li><Link to="/sobre" className="hover:text-background">Sobre</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold uppercase">Atendimento</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li><Link to="/contato" className="hover:text-background">Contato</Link></li>
              <li>SAC: 0800 123 4567</li>
              <li>contato@redemoda.com.br</li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-semibold uppercase">Redes Sociais</h4>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Instagram: @redemoda</li>
              <li>Facebook: /redemoda</li>
              <li>TikTok: @redemoda</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-background/20 pt-6 text-center text-sm text-background/50">
          © {new Date().getFullYear()} RedeModa. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
