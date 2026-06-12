import axios from 'axios';
import type { Todo, CreateTodoData, UpdateTodoData } from '../types/todo';

/**
 * Camada de Serviço — centraliza todas as chamadas à API REST do backend.
 *
 * Por que criar uma camada de serviço no frontend?
 *   1. Um único lugar para alterar a URL base ou configurações HTTP
 *   2. Componentes ficam focados na UI, sem lógica de requisição
 *   3. Fácil substituir axios por fetch ou outra biblioteca
 *   4. Facilita criar mocks para testes
 *
 * axios: biblioteca HTTP mais popular para JavaScript/TypeScript
 *   - Converte JSON automaticamente (sem JSON.parse/JSON.stringify manual)
 *   - Melhor tratamento de erros HTTP que o fetch nativo
 *   - Suporte a interceptors (útil para adicionar token JWT, por exemplo)
 *
 * Usamos "async/await" para código assíncrono — mais legível que .then().catch()
 */

// Instância configurada do axios.
// baseURL '/api' — o Vite proxy redireciona /api/* para http://localhost:8090/api/*
// Usamos caminhos completos (/todos, /todos/1) para evitar trailing-slash
// que o Spring Boot 3.x não aceita por padrão.
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoService = {
  // GET /api/todos → retorna array de todos
  getAll: async (): Promise<Todo[]> => {
    const response = await api.get<Todo[]>('/todos');
    return response.data;
  },

  // GET /api/todos/:id → retorna um todo
  getById: async (id: number): Promise<Todo> => {
    const response = await api.get<Todo>(`/todos/${id}`);
    return response.data;
  },

  // POST /api/todos → cria e retorna o todo criado (com id gerado pelo servidor)
  create: async (data: CreateTodoData): Promise<Todo> => {
    const response = await api.post<Todo>('/todos', data);
    return response.data;
  },

  // PUT /api/todos/:id → atualiza e retorna o todo atualizado
  update: async (id: number, data: UpdateTodoData): Promise<Todo> => {
    const response = await api.put<Todo>(`/todos/${id}`, data);
    return response.data;
  },

  // PATCH /api/todos/:id/toggle → inverte completed, retorna o todo atualizado
  toggleCompleted: async (id: number): Promise<Todo> => {
    const response = await api.patch<Todo>(`/todos/${id}/toggle`);
    return response.data;
  },

  // DELETE /api/todos/:id → sem corpo de resposta (204 No Content)
  delete: async (id: number): Promise<void> => {
    await api.delete(`/todos/${id}`);
  },
};
