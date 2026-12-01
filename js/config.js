/* =========================================================================
   BARBEARIA EXEMPLO — CONFIGURAÇÃO DO SITE
   Tudo que você precisa editar está AQUI. Não precisa mexer no resto.
   Textos que começam com "EDITAR:" aparecem no site com uma borda
   tracejada, para você lembrar de trocar.
   ========================================================================= */

window.SITE = {
  nome: "Barbearia Exemplo",

  // WhatsApp só com números: 55 + DDD + número. Ex.: "5511987654321"
  whatsapp: "5500000000000",

  // Link do sistema de agendamento online (Trinks, AppBarber, Booksy etc.).
  // Quando preenchido:
  //  • o botão "Agendar pelo site" (no final da página) abre esse link;
  //  • os demais botões "Agendar" também passam a abrir esse link.
  // O botão "Agendar pelo WhatsApp" continua sempre indo para o WhatsApp.
  // Deixe "" enquanto não tiver: aí "Agendar pelo site" leva até a lista
  // de serviços da própria página, onde a pessoa escolhe e agenda.
  agendamentoOnline: "",

  // Perfil do Instagram, sem o @
  instagram: "barbeariaexemplo",

  endereco: {
    rua: "EDITAR: Rua Exemplo, 123",
    bairro: "EDITAR: Bairro",
    cidade: "EDITAR: Cidade – UF",
  },

  horarios: [
    { dias: "Terça a sexta", horas: "EDITAR: 9h às 20h" },
    { dias: "Sábado", horas: "EDITAR: 8h às 18h" },
    { dias: "Domingo e segunda", horas: "EDITAR: Fechado" },
  ],

  // Frase de efeito que aparece logo no começo do site, embaixo do nome.
  fraseDeEfeito: "Corte na régua. Barba no capricho.",

  // Formas de pagamento aceitas. Apague a linha da que não aceitar.
  // icone: "pix" | "cartao" | "dinheiro"
  pagamentos: [
    { icone: "pix",      nome: "Pix" },
    { icone: "cartao",   nome: "Cartão" },
    { icone: "dinheiro", nome: "Dinheiro" },
  ],

  sobre: [
    "EDITAR: Conte aqui, em 2 ou 3 frases, a história da Barbearia Exemplo — desde quando atende, como é o espaço, o que a casa valoriza.",
    "EDITAR: Uma segunda frase opcional (ex.: estacionamento, ar-condicionado, café, área kids).",
  ],
};

/* -------------------------------------------------------------------------
   FOTOS DO AMBIENTE
   ATENÇÃO: as fotos abaixo são PROVISÓRIAS, de banco de imagem gratuito
   (Unsplash). Troque pelas fotos reais da Barbearia Exemplo assim que tiver:
   coloque os arquivos em img/ e use o caminho, ex.: "img/topo.jpg".
   Enquanto ilustrativas = true, aparece "Fotos ilustrativas" embaixo da faixa.
   ------------------------------------------------------------------------- */
window.FOTOS = {
  ilustrativas: true,

  // faixa de fotos que desliza logo abaixo do topo (horizontais, ~900px de largura)
  faixa: [
    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=70",
    "https://images.unsplash.com/photo-1635273051937-a0ddef9573b6?auto=format&fit=crop&w=900&q=70",
    "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=70",
    "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=70",
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=70",
  ],
};

/* -------------------------------------------------------------------------
   SERVIÇOS — mude preço ou duração aqui e o site inteiro se atualiza.
   grupo: "cabelo" | "barba" | "combos" | "extras"
   ------------------------------------------------------------------------- */
window.SERVICOS = [
  { id: "cabelo",          grupo: "cabelo", nome: "Cabelo",                     duracao: "40 min", preco: 60 },
  { id: "pezinho",         grupo: "cabelo", nome: "Acabamento e pezinho",       duracao: "10 min", preco: 20 },

  { id: "barba",           grupo: "barba",  nome: "Barba",                      duracao: "10 min", preco: 55 },
  { id: "barba-terapia",   grupo: "barba",  nome: "Barba com terapia",          duracao: "40 min", preco: 60 },

  { id: "cabelo-barba",    grupo: "combos", nome: "Cabelo e barba",             duracao: "1h",     preco: 80 },
  { id: "cabelo-barba-t",  grupo: "combos", nome: "Cabelo e barba com terapia", duracao: "1h10",   preco: 120 },

  { id: "cera",            grupo: "extras", nome: "Cera",                       duracao: "10 min", preco: 20 },
  { id: "nariz",           grupo: "extras", nome: "Depilação de nariz",         duracao: "20 min", preco: 20 },
  { id: "sobrancelha",     grupo: "extras", nome: "Sobrancelha",                duracao: "15 min", preco: 20 },
];

window.GRUPOS = [
  { id: "cabelo", nome: "Cabelo" },
  { id: "barba",  nome: "Barba" },
  { id: "combos", nome: "Combos", nota: "Cabelo e barba juntos, numa ida só." },
  { id: "extras", nome: "Extras" },
];

/* -------------------------------------------------------------------------
   GALERIA — para adicionar uma foto:
   1. Coloque a imagem em  img/galeria/  (de preferência .webp ou .jpg,
      quadrada, 1080×1080).
   2. Adicione uma linha abaixo com src: "img/galeria/nome-do-arquivo.jpg".
   Itens com src: null aparecem como espaço reservado ("Foto do corte").
   Apague os itens de exemplo quando tiver as fotos reais.
   ------------------------------------------------------------------------- */
window.CATEGORIAS = ["Degradê", "Social", "Barba", "Freestyle"];

window.GALERIA = [
  { src: null, titulo: "Degradê navalhado", categoria: "Degradê" },
  { src: null, titulo: "Social clássico",   categoria: "Social" },
  { src: null, titulo: "Barba desenhada",   categoria: "Barba" },
  { src: null, titulo: "Risquinho",         categoria: "Freestyle" },
  { src: null, titulo: "Low fade",          categoria: "Degradê" },
  { src: null, titulo: "Barba com terapia", categoria: "Barba" },
  { src: null, titulo: "Social na tesoura", categoria: "Social" },
  { src: null, titulo: "Mid fade",          categoria: "Degradê" },
  { src: null, titulo: "Desenho lateral",   categoria: "Freestyle" },
  { src: null, titulo: "Barba alinhada",    categoria: "Barba" },
  { src: null, titulo: "High fade",         categoria: "Degradê" },
  { src: null, titulo: "Social com risca",  categoria: "Social" },
];
