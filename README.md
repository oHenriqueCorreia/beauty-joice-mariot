# Beauty Joice Mariot

Página de vendas da formação em coloração da Joice Mariot, com atendimento no salão. Site estático, sem etapa de build.

No ar: https://beauty-joice-mariot.vercel.app

## Como rodar

Abra `index.html` no navegador ou sirva a pasta com qualquer servidor estático.

## Como editar

Quase tudo muda em `site-config.js`:

- `whatsapp`, `whatsappDisplay`: número usado em todos os botões de contato
- `course`: preço, parcelas, datas e link de checkout dos cursos
- `address`, `cityRegion`, `hours`: linhas vazias ficam escondidas; com endereço, o mapa aparece
- `photos`: galeria de resultados (`loiros`, `platinados` ou `morenas`)
- `posts`: artigos do blog
- `testimonials`: prints do carrossel de depoimentos

### Idiomas

O site tem português, inglês e espanhol. Os textos são escritos em português e traduzidos em `translations.js`, onde a chave é o texto em português exatamente como aparece na página. Ao mudar ou criar um texto, atualize a chave; sem tradução, ele aparece em português. Para divulgar um idioma direto, use `?lang=en` ou `?lang=es` no endereço.

## Estrutura

- `index.html`, `styles.css`, `script.js`: página, estilos e comportamento
- `assets/portfolio/`: fotos de resultados (720x960)
- `assets/depoimentos/`: prints de depoimentos, sem @ nem avatar

Publique apenas fotos e depoimentos com autorização das clientes. As pastas de originais estão no `.gitignore` e não vão para o repositório, que é público.
