const SITE_CONFIG = {
  // Número internacional, somente dígitos (55 + DDD + número).
  whatsapp: "5548920033845",
  whatsappDisplay: "(48) 92003-3845",
  bookingUrl: "",
  // Campos vazios mantêm o texto padrão da página ("Sob consulta", etc.).
  course: {
    online: {
      price: "", // ex.: "R$ 497" ou "US$ 197"
      installments: "", // ex.: "ou 12x de R$ 49,70"
      // Link do checkout (Hotmart, Kiwify, Stripe...). Vazio = abre o WhatsApp.
      checkoutUrl: "",
    },
    // Card "Compra direta": link do checkout aberto pelo botão "Comprar agora".
    direct: {
      checkoutUrl: "https://pay.kiwify.com.br/xqXBvH7",
    },
    presencial: {
      price: "",
      installments: "",
      dates: "", // ex.: "15 e 16 de novembro"
      location: "",
    },
  },
  // Contato: linhas vazias ficam escondidas. Com o endereço completo, o mapa aparece sozinho.
  cityRegion: "",
  address: "",
  hours: "",
  // Fotos da seção "Resultados reais". Adicione apenas fotos próprias/autorizadas.
  // Formato: { src: "assets/portfolio/arquivo.jpg", category: "loiros" | "platinados" | "morenas", alt: "Descrição", caption: "Legenda" }
  photos: [
    // Loiros
    { src: "assets/portfolio/loiro-17.jpg", category: "loiros", alt: "Cliente sorrindo com loiro dourado longo em ondas volumosas.", caption: "Loiro dourado volumoso" },
    { src: "assets/portfolio/loiro-18.jpg", category: "loiros", alt: "Cliente com loiro mel longo, mais claro em volta do rosto.", caption: "Loiro mel natural" },
    { src: "assets/portfolio/loiro-19.jpg", category: "loiros", alt: "Cliente de costas na cadeira do salão com loiro claro longo em ondas.", caption: "Loiro claro ondulado" },
    { src: "assets/portfolio/loiro-20.jpg", category: "loiros", alt: "Joice finaliza o loiro dourado longo de uma cliente de costas.", caption: "Finalização com a Joice" },
    { src: "assets/portfolio/loiro-21.jpg", category: "loiros", alt: "Cliente com raiz esfumada e pontas em loiro claro.", caption: "Raiz natural e pontas claras" },
    { src: "assets/portfolio/loiro-22.jpg", category: "loiros", alt: "Cliente de costas com loiro champanhe longo em ondas largas.", caption: "Loiro champanhe" },
    { src: "assets/portfolio/loiro-23.jpg", category: "loiros", alt: "Cliente com corte curto e mechas loiras, enquanto Joice ajeita os fios.", caption: "Loiro curto iluminado" },
    { src: "assets/portfolio/loiro-24.jpg", category: "loiros", alt: "Cliente de costas na cadeira do salão com loiro manteiga muito longo.", caption: "Loiro manteiga longo" },
    { src: "assets/portfolio/loiro-25.jpg", category: "loiros", alt: "Joice ajeita o loiro bege de raiz esfumada de uma cliente.", caption: "Loiro bege esfumado" },
    { src: "assets/portfolio/loiro-26.jpg", category: "loiros", alt: "Cliente de costas com loiro dourado quente em ondas definidas.", caption: "Loiro dourado quente" },
    { src: "assets/portfolio/loiro-27.jpg", category: "loiros", alt: "Joice ajeita o loiro iluminado de uma cliente sentada na cadeira do salão.", caption: "Loiro iluminado com a Joice" },
    { src: "assets/portfolio/loiro-28.jpg", category: "loiros", alt: "Cliente de costas com loiro claro e luminoso, muito longo, em ondas.", caption: "Loiro luminoso" },
    { src: "assets/portfolio/loiro-29.jpg", category: "loiros", alt: "Cliente de costas com meio preso em nó e mechas loiras em ondas.", caption: "Meio preso com mechas" },
    { src: "assets/portfolio/loiro-30.jpg", category: "loiros", alt: "Joice ajeita o loiro dourado de uma cliente sorridente.", caption: "Dourado com a Joice" },
    { src: "assets/portfolio/loiro-31.jpg", category: "loiros", alt: "Cliente de costas com raiz escura e mechas em loiro bege.", caption: "Mechas em loiro bege" },
    { src: "assets/portfolio/loiro-32.jpg", category: "loiros", alt: "Joice atrás de uma cliente com loiro mel longo.", caption: "Loiro mel com a Joice" },
    { src: "assets/portfolio/loiro-33.jpg", category: "loiros", alt: "Cliente de costas com loiro claro e raiz marcada em ondas suaves.", caption: "Loiro claro iluminado" },
    { src: "assets/portfolio/loiro-34.jpg", category: "loiros", alt: "Cliente de costas com loiro claro extralongo em ondas.", caption: "Loiro extralongo" },
    { src: "assets/portfolio/loiro-01.jpg", category: "loiros", alt: "Cliente de perfil com loiro claro longo em ondas largas.", caption: "Loiro claro em ondas" },
    {
      src: "assets/portfolio/loiro-13.jpg",
      category: "loiros",
      alt: "Cliente com cabelo loiro iluminado longo e ondulado, enquanto Joice ajeita as mechas.",
      caption: "Loiro iluminado com ondas",
    },
    { src: "assets/portfolio/loiro-04.jpg", category: "loiros", alt: "Cliente de costas com raiz esfumada e comprimento loiro dourado em ondas.", caption: "Raiz esfumada e dourado" },
    { src: "assets/portfolio/loiro-07.jpg", category: "loiros", alt: "Cliente de costas com loiro rosado longo em ondas suaves.", caption: "Loiro rosé" },
    { src: "assets/portfolio/loiro-08.jpg", category: "loiros", alt: "Cliente de costas com loiro dourado longo e liso.", caption: "Dourado liso" },
    {
      src: "assets/portfolio/loiro-16.jpg",
      category: "loiros",
      alt: "Cliente com cabelo longo em tons de mel e loiro dourado.",
      caption: "Loiro mel dourado",
    },
    { src: "assets/portfolio/loiro-09.jpg", category: "loiros", alt: "Cliente de costas com meio preso, raiz escura e loiro pérola em ondas.", caption: "Loiro pérola com raiz escura" },
    { src: "assets/portfolio/loiro-11.jpg", category: "loiros", alt: "Cliente de costas com loiro bege longo em ondas definidas.", caption: "Loiro bege em ondas" },
    {
      src: "assets/portfolio/loiro-15.jpg",
      category: "loiros",
      alt: "Cliente com cabelo médio em camadas e mechas loiras sobre base escura.",
      caption: "Mechas em camadas",
    },
    { src: "assets/portfolio/loiro-10.jpg", category: "loiros", alt: "Cliente de costas com meio preso e loiro claro em ondas marcadas.", caption: "Loiro claro com ondas marcadas" },
    { src: "assets/portfolio/loiro-03.jpg", category: "loiros", alt: "Cliente de costas com loiro bege claro na altura dos ombros, em ondas.", caption: "Loiro bege médio" },
    // Platinados
    { src: "assets/portfolio/platinado-18.jpg", category: "platinados", alt: "Joice atrás de uma cliente com loiro pérola longo e raiz esfumada.", caption: "Pérola iluminado" },
    { src: "assets/portfolio/platinado-19.jpg", category: "platinados", alt: "Cliente de costas com raiz escura e mechas em loiro pérola.", caption: "Mechas em pérola" },
    { src: "assets/portfolio/platinado-02.jpg", category: "platinados", alt: "Cliente sorrindo com loiro gelo longo em ondas e mechas claras no rosto.", caption: "Loiro gelo" },
    { src: "assets/portfolio/platinado-01.jpg", category: "platinados", alt: "Antes e depois: em cima, cabelo escuro com pontas claras; embaixo, a mesma cliente com loiro platinado em ondas.", caption: "Antes e depois" },
    { src: "assets/portfolio/platinado-04.jpg", category: "platinados", alt: "Cliente de costas no salão com meio preso e platinado longo.", caption: "Platinado com meio preso" },
    { src: "assets/portfolio/platinado-03.jpg", category: "platinados", alt: "Cliente de costas com loiro gelo longo em ondas marcadas.", caption: "Gelo em ondas marcadas" },
    { src: "assets/portfolio/platinado-08.jpg", category: "platinados", alt: "Cliente de costas com platinado prateado longo e liso.", caption: "Prateado liso" },
    { src: "assets/portfolio/platinado-11.jpg", category: "platinados", alt: "Joice ajeita o loiro gelo de uma cliente sentada na cadeira do salão.", caption: "Loiro gelo com a Joice" },
    { src: "assets/portfolio/platinado-06.jpg", category: "platinados", alt: "Cliente de costas com platinado prateado em ondas volumosas.", caption: "Prateado volumoso" },
    { src: "assets/portfolio/platinado-05.jpg", category: "platinados", alt: "Cliente de costas com meio preso, raiz escura e loiro gelo em ondas.", caption: "Gelo com raiz escura" },
    { src: "assets/portfolio/platinado-09.jpg", category: "platinados", alt: "Cliente de costas com loiro pérola muito longo em ondas.", caption: "Pérola longo" },
    { src: "assets/portfolio/platinado-07.jpg", category: "platinados", alt: "Cliente de costas com loiro pérola na altura dos ombros, em ondas.", caption: "Pérola médio" },
    { src: "assets/portfolio/platinado-12.jpg", category: "platinados", alt: "Cliente de costas com raiz esfumada e loiro gelo em ondas volumosas.", caption: "Gelo com raiz esfumada" },
    { src: "assets/portfolio/platinado-15.jpg", category: "platinados", alt: "Cliente de costas com platinado acinzentado longo em ondas.", caption: "Platinado acinzentado" },
    { src: "assets/portfolio/platinado-10.jpg", category: "platinados", alt: "Cliente de costas com raiz escura e loiro pérola longo em ondas.", caption: "Pérola com raiz escura" },
    { src: "assets/portfolio/platinado-14.jpg", category: "platinados", alt: "Cliente de costas na cadeira do salão com raiz escura e pontas platinadas.", caption: "Pontas platinadas" },
    { src: "assets/portfolio/platinado-13.jpg", category: "platinados", alt: "Cliente de costas com loiro claro na altura dos ombros e raiz esfumada.", caption: "Claro médio" },
    { src: "assets/portfolio/platinado-16.jpg", category: "platinados", alt: "Cliente de costas com loiro acinzentado em ondas abertas.", caption: "Loiro acinzentado" },
    { src: "assets/portfolio/platinado-17.jpg", category: "platinados", alt: "Cliente de costas com cabelo médio em ondas e mechas loiro acinzentadas.", caption: "Médio com mechas" },
    // Morenas iluminadas
    { src: "assets/portfolio/morena-08.jpg", category: "morenas", alt: "Cliente com base castanho-escura e reflexos em tom de mel nas ondas.", caption: "Morena com reflexos de mel" },
    { src: "assets/portfolio/morena-04.jpg", category: "morenas", alt: "Cliente sorrindo de lado com base castanho-clara e iluminação em tons de mel.", caption: "Iluminada em tons de mel" },
    { src: "assets/portfolio/morena-01.jpg", category: "morenas", alt: "Cliente de costas com meio preso, base castanha e mechas douradas em ondas.", caption: "Base castanha e dourado" },
    { src: "assets/portfolio/morena-02.jpg", category: "morenas", alt: "Cliente de costas com cabelo caramelo longo em ondas.", caption: "Caramelo em ondas" },
    { src: "assets/portfolio/morena-05.jpg", category: "morenas", alt: "Joice ajeita o cabelo mel dourado de uma cliente sentada na cadeira do salão.", caption: "Mel dourado com a Joice" },
    { src: "assets/portfolio/morena-03.jpg", category: "morenas", alt: "Cliente de perfil com corte em camadas e mechas caramelo.", caption: "Camadas em caramelo" },
    { src: "assets/portfolio/morena-06.jpg", category: "morenas", alt: "Joice ajeita o cabelo mel claro de uma cliente de jaqueta jeans.", caption: "Mel claro com a Joice" },
    { src: "assets/portfolio/morena-07.jpg", category: "morenas", alt: "Cliente de costas com base escura e pontas loiras em cachos.", caption: "Base escura e pontas claras" },
  ],
  // Artigos do blog (técnicas de mechas). Remova todos para esconder a seção.
  posts: [
    {
      "title": "Balayage",
      "summary": "Mechas pintadas à mão, com transição suave e crescimento natural.",
      "body": "No balayage o pó descolorante é aplicado à mão, sem papel alumínio, concentrando o clareamento nas pontas e no comprimento. O resultado é um degradê macio, sem linha de raiz marcada.",
      "tips": [
        "Ideal para quem quer manutenção espaçada.",
        "Defina antes o tom final desejado.",
        "A tonalização completa o resultado."
      ]
    },
    {
      "title": "Babylights",
      "summary": "Fios finíssimos para um brilho discreto, como o sol natural.",
      "body": "Os babylights usam mechas bem finas e próximas, criando iluminação delicada e uniforme. Funcionam bem para quem quer mudar o tom sem contraste forte.",
      "tips": [
        "Boa porta de entrada para o loiro.",
        "Pede precisão na separação das mechas.",
        "Combina com bases claras e médias."
      ]
    },
    {
      "title": "Morena iluminada",
      "summary": "Reflexos em tons de caramelo e mel sobre base castanha.",
      "body": "Na morena iluminada o clareamento é controlado para não abrir demais a base, preservando profundidade. A tonalização define se o reflexo será dourado, caramelo ou neutro.",
      "tips": [
        "Evite clarear além do necessário.",
        "Escolha o reflexo conforme o tom de pele.",
        "Use produtos de manutenção pós-química."
      ]
    },
    {
      "title": "Money piece",
      "summary": "Mechas mais claras emoldurando o rosto.",
      "body": "O money piece ilumina apenas as mechas da frente, que contornam o rosto. É uma forma de renovar o visual com pouco clareamento e fácil retoque.",
      "tips": [
        "Funciona em loiras e morenas.",
        "Ajuda a valorizar o formato do rosto.",
        "Pode ser combinado com outras técnicas."
      ]
    },
    {
      "title": "Mechas com papel alumínio",
      "summary": "Clareamento mais intenso e uniforme, da raiz às pontas.",
      "body": "O papel alumínio isola cada mecha e retém calor, o que permite chegar a tons mais claros com uniformidade. É a base de muitos loiros platinados.",
      "tips": [
        "Indicada para grandes mudanças de tom.",
        "Exige diagnóstico prévio dos fios.",
        "Planeje a frequência de retoque."
      ]
    },
    {
      "title": "Matização e tonalização",
      "summary": "A etapa que define a cor final depois das mechas.",
      "body": "Após o clareamento, a tonalização neutraliza fundos amarelados ou alaranjados e entrega o tom planejado. É o que separa um loiro bonito de um mal acabado.",
      "tips": [
        "Escolha o matizador conforme o fundo de clareamento.",
        "Repita a manutenção em casa.",
        "Evite lavar com água muito quente."
      ]
    }
  ],
  // Prints de mensagens reais, com autorização de publicação. Aparecem na ordem abaixo, em carrossel infinito.
  // A seção de depoimentos só aparece no site quando houver pelo menos um.
  // Formato: { src: "assets/depoimentos/arquivo.jpg", width: 800, height: 600, alt: "Transcrição do print" }
  testimonials: [
    { src: "assets/depoimentos/mensagem-01.jpg", width: 800, height: 792, alt: "Mensagem no WhatsApp: Quero deixar registrado o quanto sou satisfeita com o trabalho da Joice! Ela é a única que realmente conseguiu acertar o tom de loiro que eu tanto gosto! Meu cabelo fica lindo, saudável, sem quebrar os fios e sempre muito bem hidratado. Não é à toa que minhas amigas vivem elogiando meu loiro e perguntando quem é a profissional que cuida dele! A Joice já cuida do meu loiro há alguns anos confio muito trabalho dela. É aquele tipo de profissional que conquista pela competência, pelo cuidado e pelo resultado! Joice, obrigada por cuidar tão bem do meu cabelo e por sempre entregar esse loiro maravilhoso! Você arrasa!" },
    { src: "assets/depoimentos/mensagem-02.jpg", width: 800, height: 478, alt: "Mensagem no WhatsApp: Estou simplesmente apaixonada pelo resultado! Ficou exatamente como eu queria, um loiro lindo e super natural. Dá pra ver todo o cuidado e carinho que tu coloca no teu trabalho, desde cada detalhe até o resultado final. É muito bom encontrar uma profissional que entende o que a gente deseja e consegue superar nossas expectativas" },
    { src: "assets/depoimentos/mensagem-05.jpg", width: 800, height: 1128, alt: "Mensagens no Instagram: Maravilhosoo. Vc fez milagre. Muito feliz mesmo. Obrigadaaaa. Deu muito trabalho e cansaço eu dormindo sentada kkkk..mas valeu muito a pena. Sem dúvidas vc é uma ótima profissional. Parabéns" },
    { src: "assets/depoimentos/mensagem-03.jpg", width: 800, height: 488, alt: "Mensagem: Joiceeeee !!!! Amei meu cabelo! Ficou lindo! E quero te parabenizar também pelo atendimento, que foi maravilhoso, com muito carinho, atenção e cuidado em cada detalhe. É muito bom encontrar uma profissional que faz tudo com tanto capricho. A sua volta salvou meu loiro !!!! Obrigada por tudo!" },
    { src: "assets/depoimentos/mensagem-04.jpg", width: 800, height: 290, alt: "Mensagem no WhatsApp: Boa tarde Joice, passando para dizer que amo seu trabalho e o seu atendimento, você sempre deixa meu cabelo da cor que gosto, e o alisamento que você fez ficou perfeito" },
  ],
};

window.SITE_CONFIG = SITE_CONFIG;

