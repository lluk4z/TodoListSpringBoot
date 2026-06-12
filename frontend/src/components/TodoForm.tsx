import React, { useState, useEffect } from 'react';
import type { Todo, CreateTodoData } from '../types/todo';

/**
 * Props: propriedades recebidas do componente pai.
 *
 * Em React, os dados fluem de PAI → FILHO via props (fluxo unidirecional).
 * Para o filho se comunicar com o pai, usamos funções callback (onSubmit, onCancel).
 * Isso mantém o estado centralizado e o fluxo de dados previsível.
 *
 * Props opcionais (com "?"): não são obrigatórias ao usar o componente.
 */
interface TodoFormProps {
  onSubmit: (data: CreateTodoData) => void; // Chamado ao salvar o formulário
  onCancel: () => void;                     // Chamado ao clicar em "Cancelar"
  initialData?: Todo;                       // Se passado, modo edição; senão, modo criação
  isLoading: boolean;                       // Desabilita o botão durante requisição
}

/**
 * Componente de formulário para criar e editar todos.
 *
 * Conceitos demonstrados:
 *
 * useState<T>(valor_inicial): hook para estado local do componente.
 *   - Retorna [valorAtual, função_para_atualizar]
 *   - Ao chamar a função de atualização, o React re-renderiza o componente
 *   - O estado é PRIVADO ao componente (não vaza para outros)
 *
 * useEffect(callback, [dependências]): hook para efeitos colaterais.
 *   - Executa o callback após renderização
 *   - Dependências: lista de valores monitorados — roda novamente quando mudam
 *   - Array vazio []: executa apenas uma vez (ao montar o componente)
 *
 * Controlled Component: o React controla o valor dos inputs via estado.
 *   - value={title}: o input exibe o estado
 *   - onChange={...}: o estado atualiza ao digitar
 *   Assim o React é a "single source of truth" dos dados do formulário.
 */
const TodoForm: React.FC<TodoFormProps> = ({ onSubmit, onCancel, initialData, isLoading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Quando initialData chega (modo edição), preenche o formulário
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setDescription(initialData.description ?? ''); // ?? = fallback para null/undefined
    } else {
      setTitle('');
      setDescription('');
    }
  }, [initialData]); // Roda sempre que initialData muda

  const handleSubmit = (e: React.FormEvent) => {
    // Previne o comportamento padrão do HTML (recarregar a página ao enviar form)
    e.preventDefault();

    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim() || null, // String vazia → null
      completed: initialData?.completed ?? false,
    });
  };

  const isEditing = !!initialData; // !! converte para boolean: null → false, objeto → true

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{isEditing ? '✏️ Editar Tarefa' : '➕ Nova Tarefa'}</h2>

      <div className="form-group">
        <label htmlFor="title">Título *</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="O que precisa ser feito?"
          maxLength={100}
          required
          autoFocus
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Descrição <span className="optional">(opcional)</span></label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Detalhes adicionais..."
          maxLength={500}
          rows={3}
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isLoading || !title.trim()}
        >
          {isLoading ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Criar Tarefa'}
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
