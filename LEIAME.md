# Testes do M360

- Teste de retenção: `index.html` · https://edgarfilho-lab.github.io/teste-retencao-m360/
- Teste de farming: `farming/index.html` · https://edgarfilho-lab.github.io/teste-retencao-m360/farming/

Os dois enviam para a mesma planilha. O de retenção grava na primeira aba. O de farming grava na aba "Farming".

Colunas do teste de farming: N1 a N4 são as perguntas de números. S1.1 a S14.1 são as situações (S = situação, depois o número da etapa).

## Atualizar o script depois de mudar o código

1. Na planilha, abra **Extensões > Apps Script**, cole o código novo do `apps-script.gs` e salve.
2. Clique em **Implantar > Gerenciar implantações**.
3. Clique no lápis da implantação que já existe. Em "Versão", escolha **Nova versão** e clique em **Implantar**.
4. A URL continua a mesma. Não precisa mudar nada nos testes.

# Teste de retenção M360

O teste é o arquivo `index.html`. Ele funciona sozinho, sem login. A pessoa escreve o nome antes de começar. No fim, o resultado vai para uma planilha Google.

## 1. Criar a planilha que recebe os resultados

1. Crie uma planilha Google nova, por exemplo "Resultados - Teste de retenção M360".
2. Na planilha, abra **Extensões > Apps Script**.
3. Apague o código que aparece e cole o conteúdo do arquivo `apps-script.gs`. Salve.
4. Clique em **Implantar > Nova implantação**. Em tipo, escolha **App da Web**.
5. Em "Executar como", escolha **Eu**. Em "Quem pode acessar", escolha **Qualquer pessoa**.
6. Clique em **Implantar**, autorize com a sua conta e copie a **URL do app da Web**. Ela termina em `/exec`.

Se a opção "Qualquer pessoa" não aparecer, a Docplanner bloqueia isso para contas da empresa. Nesse caso, pule a parte 2: o teste funciona do mesmo jeito, e cada pessoa usa o botão "Copiar meu resultado" e manda o texto para você.

## 2. Colocar a URL no teste

Abra o `index.html` e procure esta linha:

```
const ENVIO_URL="";
```

Cole a URL entre as aspas:

```
const ENVIO_URL="https://script.google.com/macros/s/.../exec";
```

## 3. Subir no GitHub Pages

1. Crie um repositório e suba o `index.html`.
2. No repositório, abra **Settings > Pages**.
3. Em "Branch", escolha `main` e a pasta `/ (root)`. Salve.
4. Em 1 ou 2 minutos aparece o link, no formato `https://seu-usuario.github.io/nome-do-repositorio/`.

## O que chega na planilha

Uma linha por pessoa, com:
- nome e data;
- nota nas conversas (Partes 2 e 3) e nota nos números (Parte 1);
- erro mais comum e o segundo erro mais comum;
- uma coluna por pergunta, com os pontos e o tipo de erro.

As colunas das perguntas seguem esta ordem:
- P1.1 a P1.6: Parte 1, os números;
- P2.1.1 e P2.1.2: cliente 1, etapas 1 e 2, até P2.9.2 no cliente 9;
- P3.caso: Parte 3, o caso real.

O envio acontece sozinho quando a pessoa chega ao resultado. Se ela mudar de ideia e mandar de novo pelo botão, aparece uma segunda linha. Nesse caso, vale a última.
