# 📝 Todo List
 
Aplicação web de lista de tarefas feita para a disciplina de Programação Web. Você adiciona e exclui tarefas, e elas ficam salvas na nuvem (Back4App), então continuam lá quando você recarrega a página.
 
🔗 **Site publicado:** https://todo-prog-web.vercel.app/
 
## Tecnologias
 
React 19 · Vite · Back4App (Parse REST API) · Vercel
 
## Como rodar
 
Pré-requisito: [Node.js](https://nodejs.org/) instalado.
 
```bash
git clone https://github.com/vtrecampos/todo-prog-web.git
cd todo-prog-web
npm install
```
 
Crie um arquivo `.env` na raiz com as credenciais do seu app no [Back4App](https://www.back4app.com/) (a classe usada é `Tarefa`, com o campo `titulo`):
 
```env
VITE_APP_ID=seu_application_id
VITE_REST_KEY=sua_rest_api_key
```
 
Depois, inicie o servidor de desenvolvimento:
 
```bash
npm run dev
```
 
Abra o endereço que aparecer no terminal (geralmente `http://localhost:5173`).
 
Outros comandos: `npm run build` (build de produção), `npm run preview` (testar o build) e `npm run lint`.
 