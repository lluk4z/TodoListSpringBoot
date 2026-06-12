import React from 'react';
import type { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

/**
 * Componente de Apresentação (Presentational Component).
 *
 * Este componente é "burro" (dumb) — ele:
 *   ✅ Exibe dados recebidos via props
 *   ✅ Notifica o pai sobre interações via callbacks
 *   ❌ Não tem lógica de negócio
 *   ❌ Não chama a API diretamente
 *   ❌ Não gerencia estado da aplicação
 *
 * Essa separação entre componentes "inteligentes" (container/smart) e
 * "burros" (presentational/dumb) torna os componentes mais reutilizáveis,
 * mais fáceis de testar e mais fáceis de entender.
 *
 * React.FC<Props>: tipo do componente funcional com suas props tipadas
 */
const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onEdit, onDelete }) => {
  const formattedDate = new Date(todo.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    // Template literal com classe condicional — adiciona "completed" se todo.completed for true
    <div className={`todo-item${todo.completed ? ' completed' : ''}`}>

      <div className="todo-item-left">
        {/* Checkbox "controlled": valor vem de todo.completed, mudança notifica o pai */}
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={`Marcar "${todo.title}" como ${todo.completed ? 'pendente' : 'concluída'}`}
        />

        <div className="todo-content">
          <span className="todo-title">{todo.title}</span>

          {/* Renderização condicional: só renderiza se description existir (não for null) */}
          {todo.description && (
            <span className="todo-description">{todo.description}</span>
          )}

          <span className="todo-date">Criado em {formattedDate}</span>
        </div>
      </div>

      <div className="todo-actions">
        <button
          className="btn btn-icon btn-edit"
          onClick={() => onEdit(todo)}
          aria-label={`Editar "${todo.title}"`}
          title="Editar"
        >
          ✏️
        </button>
        <button
          className="btn btn-icon btn-delete"
          onClick={() => onDelete(todo.id)}
          aria-label={`Excluir "${todo.title}"`}
          title="Excluir"
        >
          🗑️
        </button>
      </div>

    </div>
  );
};

export default TodoItem;
