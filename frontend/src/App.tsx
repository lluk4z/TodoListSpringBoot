import React, { useState, useEffect, useCallback } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { todoService } from './services/todoService';
import type { Todo, CreateTodoData } from './types/todo';
import './App.css';

/**
 * Componente Raiz da Aplicação.
 *
 * =====================================================
 * PADRÃO: Lifting State Up (Elevação do Estado)
 * =====================================================
 *
 * O estado e a lógica ficam no componente MAIS ALTO que precisa deles.
 * App é o "componente inteligente" (container) que:
 *   - Mantém o estado (lista de todos, loading, erro, formulário aberto)
 *   - Chama a API (via todoService)
 *   - Passa dados e callbacks para os filhos via props
 *
 * Os filhos (TodoList, TodoForm, TodoItem) são "burros" (presentational):
 *   - Exibem os dados que recebem
 *   - Notificam o pai via callbacks
 *   - Não sabem nada sobre a API ou outros componentes
 *
 * =====================================================
 * ESTADO DA APLICAÇÃO:
 * =====================================================
 *
 * todos       — lista de tarefas carregada do servidor
 * isFormOpen  — controla se o formulário está visível
 * editingTodo — qual todo está sendo editado (null = criando novo)
 * isLoading   — feedback visual durante operações assíncronas
 * error       — mensagem de erro para feedback ao usuário
 */
const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * useCallback: memoriza a função entre renderizações.
   * Sem useCallback, uma nova função seria criada a cada renderização,
   * causando re-execução desnecessária do useEffect abaixo.
   * [] = a função nunca muda (não depende de estado ou props).
   */
  const loadTodos = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await todoService.getAll();
      setTodos(data);
    } catch {
      setError('Erro ao carregar tarefas. Verifique se o servidor está rodando na porta 8090.');
    } finally {
      setIsLoading(false); // "finally" sempre executa, mesmo se houver erro
    }
  }, []);

  /**
   * useEffect com [loadTodos]: executa uma vez quando o componente monta.
   * Equivale ao "componentDidMount" da era de class components.
   * Carrega os todos do servidor ao abrir a aplicação.
   */
  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  /**
   * Cria ou atualiza um todo.
   * O mesmo handler serve para criar e editar — o estado editingTodo define qual operação.
   */
  const handleSubmit = async (data: CreateTodoData) => {
    try {
      setIsLoading(true);
      setError(null);

      if (editingTodo) {
        // EDIÇÃO: chama PUT /api/todos/:id
        const updated = await todoService.update(editingTodo.id, data);
        // Atualização IMUTÁVEL: cria novo array, substituindo apenas o item alterado
        // Nunca mutamos o estado diretamente — o React depende da imutabilidade
        setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
      } else {
        // CRIAÇÃO: chama POST /api/todos
        const created = await todoService.create(data);
        // Adiciona no início da lista (mais recente primeiro)
        setTodos((prev) => [created, ...prev]);
      }

      closeForm();
    } catch {
      setError('Erro ao salvar a tarefa. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = async (id: number) => {
    try {
      setError(null);
      const updated = await todoService.toggleCompleted(id);
      setTodos((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    } catch {
      setError('Erro ao atualizar a tarefa.');
    }
  };

  const handleDelete = async (id: number) => {
    // window.confirm: diálogo nativo do navegador — simples, sem dependências
    if (!window.confirm('Tem certeza que deseja excluir esta tarefa?')) return;

    try {
      setError(null);
      await todoService.delete(id);
      // Remove o item do estado sem precisar buscar a lista novamente
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError('Erro ao excluir a tarefa.');
    }
  };

  const handleEdit = (todo: Todo) => {
    setEditingTodo(todo);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingTodo(null);
  };

  // Métricas calculadas a partir do estado (sem estado extra)
  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="app">

      <header className="app-header">
        <h1 className="app-title">📝 Todo App</h1>
        <p className="app-subtitle">Estudo Full Stack — Spring Boot + React + TypeScript</p>
        {totalCount > 0 && (
          <div className="progress-info">
            <span>{completedCount} de {totalCount} tarefas concluídas ({progress}%)</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}
      </header>

      <main className="app-main">

        {/* Mensagem de erro — só renderiza se houver erro */}
        {error && (
          <div className="error-banner" role="alert">
            <span>⚠️ {error}</span>
            <button className="error-close" onClick={() => setError(null)} aria-label="Fechar erro">
              ×
            </button>
          </div>
        )}

        <div className="top-bar">
          <h2 className="section-heading">Minhas Tarefas</h2>
          <button
            className="btn btn-primary"
            onClick={() => setIsFormOpen(true)}
            disabled={isFormOpen}
          >
            + Nova Tarefa
          </button>
        </div>

        {/* Formulário — só renderiza quando isFormOpen for true */}
        {isFormOpen && (
          <TodoForm
            onSubmit={handleSubmit}
            onCancel={closeForm}
            initialData={editingTodo ?? undefined} // null → undefined (prop opcional)
            isLoading={isLoading}
          />
        )}

        {/* Estado de carregamento inicial */}
        {isLoading && todos.length === 0 ? (
          <div className="loading-state">
            <div className="spinner" />
            <p>Carregando tarefas...</p>
          </div>
        ) : (
          <TodoList
            todos={todos}
            onToggle={handleToggle}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

      </main>

    </div>
  );
};

export default App;
