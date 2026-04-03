# Guia Passo a Passo: Zona Sul Urgente

Siga estes passos para configurar seu portal e começar a publicar notícias reais.

## 1. Criar seu Projeto no Sanity
Para que o site funcione com o seu próprio banco de dados:
1. Acesse: [sanity.io/manage](https://www.sanity.io/manage)
2. Faça login (pode usar sua conta Google ou GitHub).
3. Na barra de busca ou no botão de criação, selecione **"Create new project"**.
4. Dê um nome ao seu projeto (Ex: "Zona Sul Urgente").
5. Escolha a opção **"Default configuration"** ou similar.
6. Uma vez criado, na tela inicial do projeto, você verá o campo **Project ID** (um código como `abc123xy`). **Copie esse código.**

## 2. Configurar o ID no seu Site
Agora, ligue o site ao seu novo projeto:
1. No seu computador, abra a pasta do projeto `zona_sul_urgent`.
2. Abra o arquivo `.env.local`.
3. Substitua `your-project-id` pelo código que você copiou no passo anterior.
   * *O arquivo deve ficar assim:* `NEXT_PUBLIC_SANITY_PROJECT_ID="abc123xy"`

## 3. Iniciar o Site
Para ver as mudanças:
1. Abra um terminal na pasta do projeto.
2. Digite: `npm run dev`
3. O terminal mostrará que o site está rodando em `http://localhost:3000`.

## 4. Acessar o Painel de Notícias (Studio)
1. Com o site rodando, abra o navegador e acesse: `http://localhost:3000/studio`
2. Você precisará fazer login com a mesma conta que criou o projeto.
3. Agora você verá o painel profissional para criar notícias!

## 5. Como Postar uma Notícia
No painel (Studio):
1. Clique em **"Article"** na coluna da esquerda.
2. Clique no ícone de **"+"** no topo para criar um novo.
3. Preencha os campos (Título, Imagem, Conteúdo).
4. No campo **"Slug"**, clique no botão **"Generate"** ao lado.
5. Marque **"Is Breaking"** se quiser que ela apareça no letreiro de "Última Hora" no topo do site.
6. Clique no botão verde **"Publish"** no canto inferior direito.

---

### Dica para Testes Rápidos
Se você ainda não quiser mexer no Sanity e só quiser ver como novas notícias ficam no site:
1. Abra o arquivo `src/lib/mock-data.ts`.
2. Você verá uma lista chamada `MOCK_ARTICLES`.
3. Basta copiar um bloco `{ ... }` e colar um novo no topo da lista, alterando o título e as informações.
4. O site atualizará sozinho assim que você salvar o arquivo!
