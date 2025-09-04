# 🎬 Iflix

Aplicação em **React + Vite** que consome a API do [The Movie Database (TMDB)](https://www.themoviedb.org/) para buscar filmes, visualizar detalhes e salvar favoritos.

---

## 📌 Funcionalidades Obrigatórias

### 1. 🔍 Página de Busca
- Campo de texto para o usuário digitar o nome de um filme.  
- Lista de resultados exibindo: **pôster, título, ano**.  
- Botão em cada card para **ver detalhes** do filme.  

### 2. 📄 Paginação
- Exibição de apenas **10 filmes por página**.  
- Botões para **Próxima** e **Anterior**.  

### 3. 🎥 Página de Detalhes
- Ao clicar em um filme, exibe informações completas:  
  - **Título**  
  - **Sinopse**  
  - **Data de lançamento**  
  - **Avaliação média**  
  - (**Opcional**) Diretor e elenco, se disponível pela API.  

### 4. ⭐ Lista de Favoritos
- Botão em cada filme para **adicionar/remover dos favoritos**.  
- Página dedicada para visualizar os filmes favoritos.  
- Persistência dos dados via **localStorage** (os favoritos continuam salvos mesmo após recarregar a página).  

### 5. ⚡ Tratamento de Erros & Loading
- Exibição de um **loading spinner** enquanto aguarda a resposta da API.  
- Mensagens de erro amigáveis quando a API não responde ou não há resultados.  

---

## 🛠️ Tecnologias Utilizadas
- [React](https://react.dev/) (com Hooks)  
- [Vite](https://vitejs.dev/)  
- [Axios](https://axios-http.com/) para requisições HTTP  
- [TMDB API](https://developers.themoviedb.org/3)  
- **localStorage** para persistência de favoritos  
- **CSS customizado** para estilização  

---

## ▶️ Como Rodar o Projeto

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/movie-finder.git
   cd movie-finder
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Crie um arquivo `.env` na raiz do projeto com sua chave da API do TMDB:
   ```env
   VITE_TMDB_API_KEY=sua_chave_aqui
   ```

4. Rode o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Abra em [http://localhost:5173](http://localhost:5173) 🚀

---

## 📸 Demonstração
- 🔍 Busca de filmes com pôsteres.  
- 📄 Paginação com 10 resultados por página.  
- 🎥 Página de detalhes com informações completas.  
- ⭐ Página de favoritos persistente.  

---

## 📌 Próximos Passos (Extras Possíveis)
- Adicionar **gêneros** no card dos filmes.  
- Implementar um **tema escuro/claro**.  
- Melhorar a página de favoritos com filtros e ordenação.  
- Adicionar **infinite scroll** ao invés de paginação tradicional.  

---

👨‍💻 Desenvolvido com ❤️ por **Reginaldo Gama Junior**
