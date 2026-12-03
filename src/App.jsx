import { useState, useEffect } from 'react'
import './App.css'

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [input, setInput] = useState("");

  // 1. GET: carrega as tarefas ao abrir a página
  useEffect(() => {
    async function carregarTarefas() {
      try {
        const resposta = await fetch(`${URL}?order=createdAt`, { headers: HEADERS });
        const dados = await resposta.json();
        setTarefas(dados.results || []);
      } catch (erro) {
        console.error('Erro ao carregar tarefas:', erro);
      }
    }
    carregarTarefas();
  }, []);

  // 2. POST: salva no Back4App e adiciona na lista
  async function adicionarTarefa() {
    if (!input.trim()) return;

    try {
      const resposta = await fetch(URL, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ titulo: input })
      });
      const dados = await resposta.json();

      // O POST devolve objectId e createdAt; montamos a tarefa local com eles
      setTarefas([...tarefas, { objectId: dados.objectId, titulo: input }]);
      setInput("");
    } catch (erro) {
      console.error('Erro ao adicionar tarefa:', erro);
    }
  }

  // 3. DELETE: apaga no Back4App e tira da lista
  async function excluirTarefa(id) {
    try {
      await fetch(`${URL}/${id}`, {
        method: 'DELETE',
        headers: HEADERS
      });
      setTarefas(tarefas.filter(t => t.objectId !== id));
    } catch (erro) {
      console.error('Erro ao excluir tarefa:', erro);
    }
  }

  return (
    <main className="app">
      <h1>Minha Lista de Tarefas</h1>

      <div className="form">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && adicionarTarefa()}
          placeholder="Nova tarefa"
        />
        <button className="btn-add" onClick={adicionarTarefa}>Adicionar</button>
      </div>

      {tarefas.length === 0 && (
        <p className="vazio">Nenhuma tarefa por aqui. Adicione a primeira!</p>
      )}

      <ul className="lista">
        {tarefas.map(tarefa => (
          <li key={tarefa.objectId}>
            <span>{tarefa.titulo}</span>
            <button className="btn-del" onClick={() => excluirTarefa(tarefa.objectId)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App