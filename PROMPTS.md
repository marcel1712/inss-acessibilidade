# Prompts usados no projeto

Prompts enviados ao Claude Code durante o desenvolvimento do redesign acessível do site do INSS, em ordem cronológica. O texto está transcrito sem alterações; as interrupções de execução foram omitidas.

## Sessão 1 — 17 e 18/11/2026

### 1. Redesign com WAI-ARIA e WCAG (17/11, 22:47 UTC)

```text
Seguinte. esse site feio simulando o INSS eh para o projeto de acessibilidade. A ideia eh melhorar o site do gov com usando Usar WAI-ARIA em pelo menos dois elementos da interface ISSO EH FUNDAMENTAL(ex.: radiobox,
menu de subitem, etc.). Explicar no PDF qual a função delas.
Vamos fazer um site de alta qualidade em design junto com acessibilidade e nao perder a identidade do site do inss. O nosso publico alvo sao idosos entao temos que pensar principalmente nas dificuldades deles 
Siga tbm os principios da WCAG e boas praticas

a logo esta em @src/componentes/LogoINSS.jsx
```

### 2. Commit (17/11, 23:19)

```text
faz o commit seguindo o git commit convention e em portugues
```

### 3. Merge e push (17/11, 23:20)

```text
faz o merge na main e o push
```

### 4. Limpeza do branch (17/11, 23:21)

```text
apaga o branch feat/redesign-wai-aria
```

### 5. Melhorar a barra de acessibilidade (17/11, 23:25)

```text
Deu certo. Gostaria de melhorar barra-a11y tem como a gente usar uma api ja pronta com essas funcoes? Pq o nosso ficou mto ruim
```

### 6. Integração com o VLibras (17/11, 23:29)

```text
pode fazer assim, com o VLibras
```

### 7. Commit e push (18/11, 00:07)

```text
faz o commit e o push na main
```

### 8. Troca da logo (18/11, 00:08)

```text
usa a logo logoInss-semPNG.webp no lugar do SVG
```

### 9. Commit e push (18/11, 00:11)

```text
faz o commit e o push na main
```

### 10. Problema no GitHub Pages (18/11, 00:13 e 00:22)

```text
bugou o github pages
```

### 11. Republicação (18/11, 00:22)

```text
faz o commit vazio e o push
```

### 12. Comparação com o protótipo do Figma (18/11, 00:24)

```text
voltou. Escreva oq mudou do figma para essa ultima  versao que criamos

https://www.figma.com/design/Ih4wvJ6vU651IRUO8M41BW/Prototipa%C3%A7%C3%A3oINSS?node-id=0-1&p=f&t=fmft7AyqwUEmqSop-0
```

### 13. Acesso ao Figma (18/11, 00:42)

```text
compartilhei, pode ler agora
```

### 14. Envio de imagem (18/11, 00:45)

```text
aqui esta a imagem
```

### 15. Seção no relatório PDF (18/11, 00:46)

```text
coloca essa seção no PDF
```

### 16. Commit e push (18/11, 00:48)

```text
faz o commit e o push na main
```

### 17. Verificação do site publicado (01/12, 17:29)

```text
use mcp to see with our version is woking at github pages
https://marcel1712.github.io/inss-acessibilidade/
```

## Sessão 2 — 01/12/2026

### 18. Exportação dos prompts (01/12, 17:36)

```text
can you give a .md with all prompts we used on this project?
```

## Sessão 3 — 01/12/2026

Nesta sessão não há o horário exato de cada prompt, só a data.

### 19. Imagens com crédito e links do rodapé (01/12)

O texto abaixo foi colado na conversa, sem outra instrução junto.

```text
    Imagens reais com crédito (obrigatório no checklist)

O checklist pede o fluxo "preenchido com texto e imagem reais", com imagens de banco público ou geradas por IA. Também pede a origem de cada imagem escrita no rodapé ou no canto superior direito dela. Hoje a única imagem é a logo do INSS, e nenhuma tem crédito.

Basta pôr 1 ou 2 imagens. Por exemplo:

uma foto de pessoa idosa usando o celular ou o computador na tela inicial, ao lado de "Meu INSS" (Unsplash ou Pexels são gratuitos e dão o nome do autor);
um avatar da Helô na área logada, que pode ser gerado por IA.

Cada imagem precisa de um alt descritivo. No rodapé, acrescentem uma linha como esta:

Imagens: logo do INSS (gov.br); foto de [Autor] no Unsplash; avatar da Helô gerado por IA ([ferramenta]).

    Links mortos no rodapé

Em Rodape.jsx, os três links (#acessibilidade, #termos, #agencias) não levam a lugar nenhum. Na avaliação pelo teclado, o foco cai neles e nada acontece. Sugestões:

"Declaração de acessibilidade" pode apontar para o relatório PDF no repositório. Assim ela vira real.
"Termos de uso" e "Encontrar uma agência" podem sair, ou apontar para as páginas reais do INSS no gov.br, com o aviso "(abre o site oficial)".
```

### 20. Commit e push (01/12)

```text
pode commitar e fazer o push
```

### 21. Relatório e capturas com as imagens novas (01/12)

```text
atualiza o relatório e as capturas com as imagens novas
```

### 22. Commit e push (01/12)

```text
pode commitar e fazer o push
```

### 23. Atualização deste arquivo (01/12)

```text
atualiza o PROMPTS.md com os prompts dessa sessão
```

### 24. Commit e push (01/12)

```text
pode commitar e fazer o push
```
