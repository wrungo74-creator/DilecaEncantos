/* ============================================================
   DILECA ENCANTOS — CONFIGURAÇÃO DO SITE
   Tudo o que muda (textos, fotos, vídeos, preços, contactos)
   fica neste ficheiro. Não é preciso mexer nas páginas HTML.

   MODO PROTÓTIPO
   prototype: true  -> onde faltar conteúdo, o site mostra espaços
                       em branco marcados (para ver o desenho).
   prototype: false -> o que estiver vazio fica escondido.
   Muda para false quando o conteúdo real estiver preenchido.
   ============================================================ */
window.SITE = {
  prototype: true,

  name: 'Dileca Encantos',
  tagline: 'Hair Style e Make Up',

  /* ---------- CONTACTOS ----------
     whatsapp: só números, com indicativo do país (258 = Moçambique).
     Número tirado da bio do Instagram. CONFIRMAR se é o WhatsApp comercial. */
  whatsapp: '258845569583',
  phoneDisplay: '845 569 583',
  instagram: 'https://www.instagram.com/dilecaencantos123/',
  instagramUser: '@dilecaencantos123',

  /* A preencher pela Dileca (deixar '' enquanto não houver) */
  address: '',      // ex.: 'Bairro X, Rua Y, nº 10, Maputo'
  hours: '',        // ex.: 'Segunda a sábado, 8h às 18h'
  mapEmbed: '',     // endereço de incorporação do Google Maps (ver README)
  mapLink: '',      // link normal do Google Maps

  /* ---------- SECÇÕES ----------
     false = esconder sempre. Sem false, a secção aparece quando tiver
     conteúdo (ou em modo protótipo). */
  sections: {
    noivas: true,
    videos: true,
    transformacoes: true,
    testemunhos: true,
    faq: true,
    mapa: true
  },

  /* ---------- TEXTOS DA PÁGINA INICIAL (provisórios) ---------- */
  hero: {
    eyebrow: 'Penteados & Make Up',
    title: 'Beleza que realça o teu <em>grande dia</em>',
    text: 'Penteados e maquilhagem com pronto atendimento. Marca a tua data pelo WhatsApp.',
    image: ''       // ex.: 'img/hero.jpg'
  },
  strip: ['Penteados', 'Make Up', 'Pronto atendimento'],
  about: '',        // texto "Sobre a Dileca" (história, formação, o que a distingue)

  /* ---------- SERVIÇOS ----------
     name, desc, price (ex.: 'a partir de 1500 MT'), img.
     As 4 categorias abaixo são as previstas; a Dileca confirma os serviços. */
  services: [
    { name: 'Penteados',   desc: '', price: '', img: '' },
    { name: 'Maquilhagem', desc: '', price: '', img: '' },
    { name: 'Noivas',      desc: '', price: '', img: '' },
    { name: 'Eventos',     desc: '', price: '', img: '' }
  ],

  /* ---------- GALERIA DE FOTOS ----------
     cat: 'penteados' | 'maquilhagem' | 'noivas'
     { src: 'img/galeria/noiva-01.jpg', cat: 'noivas', alt: 'Penteado apanhado' }
     w e h (largura e altura em px) são opcionais e evitam saltos ao carregar. */
  gallery: [],

  /* ---------- VÍDEOS (curtos, formato vertical) ----------
     { src: 'video/noiva-01.mp4', poster: 'img/video-01.jpg', title: 'Penteado de noiva' } */
  videos: [],

  /* ---------- ANTES E DEPOIS (só com autorização da cliente) ----------
     { before: 'img/antes-01.jpg', after: 'img/depois-01.jpg', title: 'Make up social' } */
  transformations: [],

  /* ---------- TESTEMUNHOS (reais e autorizados) ----------
     { text: 'Mensagem da cliente', name: 'Nome da cliente' } */
  testimonials: [],

  /* ---------- PERGUNTAS FREQUENTES ----------
     As respostas (a) vêm da Dileca. Perguntas sem resposta ficam escondidas
     quando prototype for false. */
  faq: [
    { q: 'Como faço uma marcação?',            a: '' },
    { q: 'Que serviços estão disponíveis?',     a: '' },
    { q: 'Onde é feito o atendimento?',         a: '' },
    { q: 'Qual é o horário de atendimento?',    a: '' },
    { q: 'Quais são as condições de atendimento?', a: '' }
  ]
};
