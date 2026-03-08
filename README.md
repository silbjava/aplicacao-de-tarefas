# 📝 Aplicação de Tarefas (To-Do List)

Um gerenciador de tarefas moderno e dinâmico construído com **React** e **Vite**. Este projeto foi desenvolvido para aplicar conceitos fundamentais de desenvolvimento web com foco em performance, roteamento de páginas e gerenciamento de estado global.

## 🚀 Funcionalidades

* **Adicionar Tarefas:** Interface intuitiva para a criação de novas tarefas.
* **Listagem:** Visualização clara das tarefas pendentes.
* **Persistência de Dados:** As tarefas são salvas no `localStorage` do navegador, garantindo que os dados não sejam perdidos ao recarregar a página.
* **Navegação Fluida:** Transições entre a página inicial e a página de adição de tarefas sem recarregar o site (Single Page Application).

## 🛠️ Tecnologias Utilizadas

* **React (v18+)**: Biblioteca JavaScript para construção da interface.
* **Vite**: Ferramenta de build moderna e ultrarrápida.
* **React Router DOM (v6)**: Para o roteamento e navegação entre as páginas (`/` e `/add-task`).
* **Context API**: Para o gerenciamento de estado global da aplicação, evitando o *prop drilling*.
* **Modern JavaScript (ES6+)**: Utilização de Hooks (`useState`, `useEffect`, `useContext`).

## 📁 Estrutura do Projeto

A arquitetura do projeto foi pensada para manter a organização e a separação de responsabilidades:

```text
📦 src
 ┣ 📂 assets       # Imagens e arquivos estáticos
 ┣ 📂 context      # Configuração da Context API (TaskContext)
 ┣ 📂 pages        # Páginas da aplicação (roteamento)
 ┃ ┣ 📜 AddTask.jsx
 ┃ ┗ 📜 Home.jsx
 ┣ 📜 App.css      # Estilos globais
 ┣ 📜 App.jsx      # Componente raiz e provedor de rotas/contexto
 ┗ 📜 main.jsx     # Ponto de entrada do React com o Vite