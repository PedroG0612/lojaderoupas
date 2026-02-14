import Layout from "@/components/layout/Layout";

export default function Sobre() {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold">Sobre a RedeModa</h1>
        <div className="mx-auto max-w-3xl space-y-6 text-muted-foreground">
          <p className="text-lg">
            A <strong className="text-foreground">RedeModa</strong> é uma das maiores redes de lojas de roupas do Brasil,
            presente em mais de 200 cidades com mais de 500 lojas físicas.
          </p>
          <h2 className="text-2xl font-bold text-foreground">Nossa História</h2>
          <p>
            Fundada em 1995, a RedeModa nasceu com o objetivo de democratizar a moda no Brasil.
            Começamos com uma pequena loja no centro de São Paulo e hoje somos referência
            nacional em moda acessível e de qualidade.
          </p>
          <h2 className="text-2xl font-bold text-foreground">Missão</h2>
          <p>
            Levar moda, estilo e autoestima para todas as pessoas, com preços justos
            e qualidade que você pode confiar.
          </p>
          <h2 className="text-2xl font-bold text-foreground">Valores</h2>
          <ul className="list-inside list-disc space-y-1">
            <li>Acessibilidade — moda para todos</li>
            <li>Qualidade — materiais e acabamento de confiança</li>
            <li>Inovação — sempre acompanhando as tendências</li>
            <li>Respeito — pelo cliente, pelo colaborador, pelo planeta</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
