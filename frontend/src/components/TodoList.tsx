import React from 'react';
import type { Todo } from '../types/todo';
import TodoItem from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

/**
 * Componente que renderiza a lista de todos.
 *
 * Conceitos demonstrados:
 *
 * 1. RENDERIZAÇÃO DE LISTAS com .map():
 *    - .map() transforma cada item do array em um elemento JSX
 *    - Cada item precisa de uma "key" única — o React usa para
 *      identificar quais itens mudaram, foram adicionados ou removidos
 *    - Sempre use o ID do banco (estável) como key, não o índice do array
 *
 * 2. RENDERIZAÇÃO CONDICIONAL:
 *    - if/else para estados diferentes (vazio, pendentes, concluídas)
 *    - {condição && <Componente />}: renderiza apenas se condição for true
 *    - {condição ? <A /> : <B />}: ternário para escolher entre dois elementos
 *
 * 3. COMPOSIÇÃO DE COMPONENTES:
 *    - TodoList usa TodoItem — componentes maiores compostos de menores
 *    - Dados passam por props de pai para filho
 *    - Callbacks passam de pai para filho para comunicação inversa
 */
const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onEdit, onDelete }) => {
  // Separamos em pendentes e concluídas para exibir em seções distintas
  const pending = todos.filter((todo) => !todo.completed);
  const completed = todos.filter((todo) => todo.completed);

  // Estado vazio: sem nenhum todo criado ainda
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📋</div>
        <p className="empty-title">Nenhuma tarefa ainda</p>
        <p className="empty-subtitle">Clique em "+ Nova Tarefa" para começar!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">

      {/* Seção de pendentes — só renderiza se houver tarefas pendentes */}
      {pending.length > 0 && (
        <section className="todo-section">
          <h3 className="section-title">
            Pendentes
            <span className="badge badge-pending">{pending.length}</span>
          </h3>
          {pending.map((todo) => (
            <TodoItem
              key={todo.id}   // key obrigatória em listas — use o ID do banco
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </section>
      )}

      {/* Seção de concluídas — só renderiza se houver tarefas concluídas */}
      {completed.length > 0 && (
        <section className="todo-section">
          <h3 className="section-title">
            Concluídas
            <span className="badge badge-success">{completed.length}</span>
          </h3>
          {completed.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </section>
      )}

    </div>
  );
};

export default TodoList;
