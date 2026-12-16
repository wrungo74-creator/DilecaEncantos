# Site Dileca Encantos

Site estático (HTML, CSS e JS, sem instalação). Funciona no GitHub Pages.
Páginas: `index.html`, `servicos.html`, `galeria.html`, `noivas.html`, `marcar.html`.

## O que mexer
**Quase tudo está em `js/config.js`**: contactos, textos, serviços, preços, fotos,
vídeos, antes e depois, testemunhos, FAQ, morada e mapa. As páginas HTML não precisam de edição.

- `prototype: true` mostra espaços em branco marcados onde falta conteúdo.
- `prototype: false` esconde o que estiver vazio. Põe `false` quando o conteúdo real estiver preenchido.
- `sections: { ... }` com `false` esconde uma secção (por exemplo `noivas: false` retira a página Noivas do menu).

## Fotos
1. Põe as originais em `originais/penteados`, `originais/maquilhagem` e `originais/noivas`.
2. Corre `python3 tools/optimizar.py` (precisa de Pillow).
3. Cola o conteúdo de `config-galeria.txt` em `gallery: [ ... ]` no `js/config.js`.

Foto principal: `hero.image: 'img/hero.jpg'`. Fotos dos serviços: campo `img` de cada serviço.

## Vídeos
Curtos (até 30 s), verticais, MP4 (H.264), comprimidos (idealmente abaixo de 8 MB cada).
Põe em `video/` e uma imagem de capa em `img/`. No config:
`{ src: 'video/noiva-01.mp4', poster: 'img/video-01.jpg', title: 'Penteado de noiva' }`.
Só carregam quando a cliente carrega em play.

## Antes e depois
Só com autorização da cliente:
`{ before: 'img/antes-01.jpg', after: 'img/depois-01.jpg', title: 'Make up social' }`.

## Mapa
No Google Maps: Partilhar > Incorporar um mapa > copiar o endereço `src="..."` para `mapEmbed`.
O link normal vai em `mapLink`. A morada vai em `address`.

## Antes de publicar
- Confirmar que `845 569 583` é o WhatsApp comercial (`whatsapp` e `phoneDisplay`).
- Pedir à Dileca o ficheiro original do logótipo (o actual foi recortado de uma captura do Instagram e tem pouca resolução).
- Quando houver domínio, pôr o endereço completo em `og:image` (cada página) para a pré-visualização ao partilhar.
- Os textos do topo (`hero`) são provisórios.

## Marcações
O formulário só prepara a mensagem e abre o WhatsApp. Não confirma a reserva.
