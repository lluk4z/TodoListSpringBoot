package com.estudos.todo.service;

import com.estudos.todo.dto.TodoRequest;
import com.estudos.todo.dto.TodoResponse;
import com.estudos.todo.exception.TodoNotFoundException;
import com.estudos.todo.model.Todo;
import com.estudos.todo.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Camada de Serviço — contém a lógica de negócio da aplicação.
 *
 * =====================================================
 * Arquitetura em Camadas (Layered Architecture):
 * =====================================================
 *
 *   HTTP Request
 *       ↓
 *   [Controller]  — recebe requisição, valida entrada, retorna resposta HTTP
 *       ↓
 *   [Service]     — AQUI: regras de negócio, orquestra as operações
 *       ↓
 *   [Repository]  — acessa o banco de dados
 *       ↓
 *   [Banco de Dados]
 *
 * Cada camada tem UMA responsabilidade. Isso facilita:
 *   - Testes unitários (testar o Service sem o banco real)
 *   - Manutenção (alterar a lógica sem mexer no Controller)
 *   - Reutilização (outro Controller pode usar o mesmo Service)
 *
 * =====================================================
 *
 * @Service: marca a classe como componente de serviço Spring (gerenciado pelo IoC container)
 * @RequiredArgsConstructor: gera construtor com os campos 'final' (injeção via construtor)
 * @Transactional: garante atomicidade — se algo falhar, o banco é revertido (rollback)
 */
@Service
@RequiredArgsConstructor
@Transactional
public class TodoService {

    // Injeção de Dependência: o Spring injeta automaticamente a implementação do repositório
    private final TodoRepository todoRepository;

    /**
     * Busca todos os todos, ordenados do mais recente para o mais antigo.
     * readOnly=true: otimização — o Hibernate não precisa monitorar mudanças
     */
    @Transactional(readOnly = true)
    public List<TodoResponse> findAll() {
        return todoRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)  // Converte cada Todo → TodoResponse
                .collect(Collectors.toList());
    }

    /**
     * Busca um todo por ID. Lança TodoNotFoundException se não existir.
     * Optional.orElseThrow(): retorna o valor se presente, senão lança a exceção.
     */
    @Transactional(readOnly = true)
    public TodoResponse findById(Long id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));
        return toResponse(todo);
    }

    /**
     * Cria um novo todo.
     * Usamos o padrão Builder para construir a entidade de forma legível.
     */
    public TodoResponse create(TodoRequest request) {
        Todo todo = Todo.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .completed(request.getCompleted() != null ? request.getCompleted() : false)
                .build();

        Todo saved = todoRepository.save(todo);
        return toResponse(saved);
    }

    /**
     * Atualiza completamente um todo existente (HTTP PUT).
     * Todos os campos editáveis são substituídos pelos valores da requisição.
     */
    public TodoResponse update(Long id, TodoRequest request) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));

        todo.setTitle(request.getTitle());
        todo.setDescription(request.getDescription());
        if (request.getCompleted() != null) {
            todo.setCompleted(request.getCompleted());
        }

        return toResponse(todoRepository.save(todo));
    }

    /**
     * Alterna o status completed de um todo (HTTP PATCH).
     * true → false, false → true. Simples e expressivo.
     */
    public TodoResponse toggleCompleted(Long id) {
        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));

        todo.setCompleted(!todo.getCompleted());
        return toResponse(todoRepository.save(todo));
    }

    /**
     * Remove um todo por ID.
     * Verifica a existência antes de deletar para retornar erro adequado.
     */
    public void delete(Long id) {
        if (!todoRepository.existsById(id)) {
            throw new TodoNotFoundException(id);
        }
        todoRepository.deleteById(id);
    }

    // ─────────────────────────────────────────────────────────────────
    // Método privado: converte a Entidade (Todo) → DTO (TodoResponse)
    // Privado porque é um detalhe interno desta camada de serviço.
    // ─────────────────────────────────────────────────────────────────
    private TodoResponse toResponse(Todo todo) {
        return TodoResponse.builder()
                .id(todo.getId())
                .title(todo.getTitle())
                .description(todo.getDescription())
                .completed(todo.getCompleted())
                .createdAt(todo.getCreatedAt())
                .updatedAt(todo.getUpdatedAt())
                .build();
    }
}
