/**
 * Tipos TypeScript da aplicação.
 *
 * TypeScript adiciona tipagem estática ao JavaScript:
 *   - Erros detectados em tempo de compilação (antes de executar)
 *   - Autocompletar inteligente no editor
 *   - Documentação viva — o tipo já descreve a estrutura do dado
 *
 * Interface: define a "forma" de um objeto.
 * Deve espelhar o TodoResponse do backend (campos e tipos).
 */

export interface Todo {
  id: number;
  title: string;
  description: string | null; // "string | null" = pode ser string ou null
  completed: boolean;
  createdAt: string; // O backend envia como ISO 8601: "2024-01-15T10:30:00"
  updatedAt: string;
}

/**
 * Utility Types do TypeScript — criam tipos derivados de outros:
 *
 * Pick<T, K>: extrai apenas os campos K do tipo T
 *   Pick<Todo, 'title' | 'description'> → { title: string; description: string | null }
 *
 * Omit<T, K>: exclui os campos K do tipo T
 *   Omit<Todo, 'id' | 'createdAt'> → Todo sem id e createdAt
 *
 * Usamos tipos específicos por operação para deixar claro quais campos
 * cada operação aceita — auto-documentação.
 */
export type CreateTodoData = Pick<Todo, 'title' | 'description' | 'completed'>;
export type UpdateTodoData = Pick<Todo, 'title' | 'description' | 'completed'>;
