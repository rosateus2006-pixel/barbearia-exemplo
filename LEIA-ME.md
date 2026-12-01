# Site da Barbearia Exemplo — como editar

Tudo que muda no dia a dia fica em **`js/config.js`**. Abra esse arquivo em qualquer editor de texto (Bloco de Notas, VS Code).

## 1. Antes de publicar (obrigatório)

No `js/config.js`, troque:

- `whatsapp` → só números, com 55 + DDD. Ex.: `"5511987654321"`
- `instagram` → o @ sem o @. Ex.: `"barbeariaexemplo"`
- `endereco`, `horarios`, `sobre` → apague o `EDITAR:` e escreva o texto real.
- `fraseDeEfeito` → a frase grande do começo do site. Cada frase terminada em ponto vira uma linha.
- `pagamentos` → apague a linha da forma de pagamento que não aceitar.

Enquanto um texto começar com `EDITAR:`, ele aparece no site com uma borda tracejada amarela, para ninguém esquecer de trocar.
O mapa do Google aparece sozinho quando o endereço estiver preenchido.

## 2. Mudar preço ou duração

Na lista `SERVICOS`, troque o número de `preco` ou o texto de `duracao`. O quadro de preços e a mensagem do WhatsApp se atualizam sozinhos.

## 3. Colocar fotos dos cortes

1. Salve as fotos em `img/galeria/` (quadradas, cerca de 1080×1080, `.jpg` ou `.webp`).
2. Em `GALERIA`, troque `src: null` pelo caminho da foto:
   `{ src: "img/galeria/degrade-01.jpg", titulo: "Low fade", categoria: "Degradê" },`
3. Apague os itens de exemplo que ainda estiverem com `src: null`.

A `categoria` precisa ser igual a um dos nomes em `CATEGORIAS` para o filtro funcionar.

A galeria mostra **um cartão por categoria** (Degradê, Social...), com as 3 primeiras fotos daquela categoria. Ao tocar numa foto, o visualizador mostra todas as fotos da categoria.

## 3b. Trocar as fotos da faixa (logo abaixo do topo)

As fotos que deslizam logo abaixo do topo são **provisórias**, tiradas do Unsplash (banco de imagens gratuito). Para usar as fotos da barbearia:

1. Salve as fotos em `img/` (ex.: `img/faixa-1.jpg`, `img/faixa-2.jpg`...), na horizontal, com uns 900px de largura.
2. Em `FOTOS.faixa`, no `js/config.js`, troque cada link pelo caminho da sua foto (pode pôr quantas quiser).
3. Quando todas forem reais, mude `ilustrativas: true` para `false` — some o aviso "Fotos ilustrativas".

## 3c. Objetos 3D

A tesoura, a navalha e o poste que flutuam pela página ficam em `img/3d/` (WebP com fundo transparente). Para trocar um deles, salve outro arquivo com o mesmo nome.

## 4. Agendamento online (opcional)

Se começar a usar um sistema de agendamento (Trinks, AppBarber, Booksy...), cole o link em `agendamentoOnline`. O botão "Agendar pelo site" (no final da página) e os outros botões "Agendar" passam a abrir esse link. O botão "Agendar pelo WhatsApp" continua indo para o WhatsApp.

Enquanto `agendamentoOnline` estiver vazio, "Agendar pelo site" leva até a lista de serviços da página, onde a pessoa escolhe o serviço e agenda.

## 5. Quando o logo ficar pronto

O nome "Barbearia Exemplo" escrito no topo e no rodapé é o elemento `<a class="wordmark">` no `index.html`. Troque o conteúdo dele por `<img src="img/logo.svg" alt="Barbearia Exemplo">`.
Troque também `img/favicon.svg` (ícone da aba) e coloque uma imagem `img/og-image.jpg` (1200×630) — é a imagem que aparece quando o link é enviado no WhatsApp.

## 6. Ver o site no computador

Abra o `index.html` no navegador, ou, para testar tudo igual ao site publicado:

```
py -m http.server 5500
```

e acesse http://localhost:5500

## 7. Publicar

É um site estático (só HTML, CSS e JS), então dá para publicar de graça em Netlify, Vercel, GitHub Pages ou Cloudflare Pages — basta enviar a pasta inteira.
