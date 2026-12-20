/* ============================================================
   DILECA ENCANTOS — CONFIGURAÇÃO DO SITE
   Tudo o que muda (textos, fotos, vídeos, preços, contactos)
   fica neste ficheiro. Não é preciso mexer nas páginas HTML.

   MODO PROTÓTIPO
   prototype: true   -> onde faltar conteúdo, o site mostra espaços
                       em branco marcados (para ver o desenho).
   prototype: false -> o que estiver vazio fica escondido.
   Muda para false quando o conteúdo real estiver preenchido.
   ============================================================ */
window.SITE = {
  prototype: false,

  name: 'Dileca Encantos',

  /* Assinatura no rodapé. Quando houver o endereço do site da Apex Digital,
     colocar em url (ex.: 'https://...') e o nome passa a ser um link. */
  credit: { name: 'Apex Digital', url: 'https://wrungo74-creator.github.io/ApexDigitalMZN/' },
  tagline: 'Hair Style e Make Up',

  /* ---------- CONTACTOS ----------
     whatsapp / phone: só números, com indicativo do país (258 = Moçambique). */
  whatsapp: '258845569583',
  whatsappDisplay: '845 569 583',
  phone: '258867747311',
  phoneDisplay: '867 747 311',
  instagram: 'https://www.instagram.com/dilecaencantos123/',
  instagramUser: '@dilecaencantos123',

  /* A preencher pela Dileca (deixar '' enquanto não houver) */
  address: 'Malanga, paragem Tendinha / Rua Major Couto, cidade de Maputo',
  hours: 'Segunda a sábado, das 8h às 19h. Domingo, das 8h às 16h.',
  mapEmbed: 'https://maps.google.com/maps?q=Rua+Major+Couto+Malanga+Maputo+Mocambique&z=16&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Rua+Major+Couto+Malanga+Maputo+Mocambique',

  /* ---------- SECÇÕES ----------
     false = esconder sempre. Sem false, a secção aparece quando tiver
     conteúdo (ou em modo protótipo). */
  sections: {
    noivas: false,          // página Noivas (volta a true quando houver fotos de outros serviços)
    videos: false,
    transformacoes: false,
    testemunhos: false,
    faq: true,
    mapa: true
  },

  /* ---------- TEXTOS DA PÁGINA INICIAL (provisórios) ---------- */
  hero: {
    eyebrow: 'Penteados & Make Up',
    title: 'Beleza que realça o teu <em>grande dia</em>',
    text: 'Maquilhagem e penteados para noivas, madrinhas e convidadas, no nosso espaço ou ao domicílio.',
    image: 'hero.jpg'
  },
  strip: ['Maquilhagem', 'Penteados', 'No espaço ou ao domicílio'],
  about: 'A Dileca Encantos é uma marca do ramo da beleza, focada em serviços de maquilhagem e penteados, com especial atenção aos detalhes, à qualidade e à satisfação de cada cliente.\n\nTrabalhamos com noivas, madrinhas e convidadas, oferecendo também aplicações, simulações e atendimento ao domicílio.',

  /* ---------- SERVIÇOS ----------
     name, desc, price (ex.: 'a partir de 1500 MT'), img.
     As 4 categorias abaixo são as previstas; a Dileca confirma os serviços. */
  services: [
    { name: 'Maquilhagem', icon: 'lip',   desc: 'Maquilhagem com atenção ao detalhe e à qualidade.', price: '', img: '' },
    { name: 'Penteados',   icon: 'scis',  desc: 'Penteados feitos com cuidado, para cada ocasião.', price: '', img: '' },
    { name: 'Noivas',      icon: 'crown', desc: 'Maquilhagem e penteado para o dia do casamento.', price: '', img: '' },
    { name: 'Madrinhas e convidadas', icon: 'crown', desc: 'Maquilhagem e penteado para madrinhas e convidadas.', price: '', img: '' },
    { name: 'Aplicações',  icon: 'scis',  desc: '', price: '', img: '' },
    { name: 'Simulações',  icon: 'lip',   desc: '', price: '', img: '' }
  ],
  /* Linha mostrada nos cartões enquanto não houver preço. Deixar '' para não mostrar. */
  priceNote: 'Preço combinado pelo WhatsApp',


  /* ---------- GALERIA DE FOTOS ----------
     cat: 'penteados' | 'maquilhagem' | 'noivas'
     { src: 'galeria/noiva-01.jpg', cat: 'noivas', alt: 'Penteado apanhado' }
     w e h (largura e altura em px) são opcionais e evitam saltos ao carregar. */
  gallery: [
    { src: 'galeria-01.jpg', cat: 'noivas', alt: 'Noiva sorridente com véu, colar de cristais e ramo de flores brancas', w: 1085, h: 1280 },
    { src: 'galeria-02.jpg', cat: 'noivas', alt: 'Noiva com penteado apanhado, cachos laterais e tiara de cristais', w: 1280, h: 1249 },
    { src: 'galeria-03.jpg', cat: 'noivas', alt: 'Noiva de roupão branco com penteado apanhado e acessório de cabelo', w: 1139, h: 1060 },
    { src: 'galeria-04.jpg', cat: 'noivas', alt: 'Penteado alto com tiara, visto de perfil', w: 1024, h: 1280 },
    { src: 'galeria-05.jpg', cat: 'noivas', alt: 'Maquilhagem a ser aplicada, com penteado alto e acessório de cristais', w: 960, h: 1280 },
    { src: 'galeria-06.jpg', cat: 'noivas', alt: 'Penteado baixo liso com acessório de cristais, visto de trás', w: 1179, h: 1076 },
    { src: 'galeria-07.jpg', cat: 'noivas', alt: 'Penteado baixo em laço, visto de trás', w: 874, h: 1280 },
    { src: 'galeria-08.jpg', cat: 'noivas', alt: 'Penteado baixo liso e polido, visto de trás', w: 1094, h: 1102 }
  ],

  /* ---------- VÍDEOS (curtos, formato vertical) ----------
     { src: 'noiva-01.mp4', poster: 'video-01.jpg', title: 'Penteado de noiva' } */
  videos: [],

  /* ---------- ANTES E DEPOIS (só com autorização da cliente) ----------
     { before: 'antes-01.jpg', after: 'depois-01.jpg', title: 'Make up social' } */
  transformations: [],

  /* ---------- TESTEMUNHOS (reais e autorizados) ----------
     { text: 'Mensagem da cliente', name: 'Nome da cliente' } */
  testimonials: [],

  /* ---------- PERGUNTAS FREQUENTES ----------
     As respostas (a) vêm da Dileca. Perguntas sem resposta ficam escondidas
     quando prototype for false. */
  faq: [
    { q: 'Como faço uma marcação?', a: 'Preenche o pedido no site e envia pelo WhatsApp. A marcação só fica confirmada depois de a Dileca responder.' },
    { q: 'Como funcionam os preços?', a: 'Depende do serviço que desejas. Por isso os valores são combinados pelo WhatsApp, depois de a Dileca perceber o que pretendes.' },
    { q: 'Preciso de reservar a data?', a: 'Sim. A data e a hora são reservadas com a Dileca pelo WhatsApp, para não haver dois atendimentos marcados ao mesmo tempo.' },
    { q: 'Onde é feito o atendimento?', a: 'No estabelecimento, na Malanga (paragem Tendinha / Rua Major Couto), ou ao domicílio.' },
    { q: 'Qual é o horário de atendimento?', a: 'De segunda a sábado, das 8h às 19h. Ao domingo, das 8h às 16h.' }
  ]
};
