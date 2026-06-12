package com.estudos.todo.controller;

import com.estudos.todo.dto.TodoRequest;
import com.estudos.todo.dto.TodoResponse;
import com.estudos.todo.service.TodoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller REST — expõe os endpoints HTTP da API.
 *
 * =====================================================
 * Contrato da API (endpoints disponíveis):
 * =====================================================
 *
 *   Método  | URL                        | Ação
 *   --------|----------------------------|---------------------------
 *   GET     | /api/todos                 | Listar todos
 *   GET     | /api/todos/{id}            | Buscar por ID
 *   POST    | /api/todos                 | Criar novo todo
 *   PUT     | /api/todos/{id}            | Atualizar todo completo
 *   PATCH   | /api/todos/{id}/toggle     | Alternar completed
 *   DELETE  | /api/todos/{id}            | Remover todo
 *
 * =====================================================
 * Códigos de status HTTP usados:
 * =====================================================
 *   200 OK           — sucesso com corpo de resposta
 *   201 Created      — recurso criado com sucesso
 *   204 No Content   — sucesso sem corpo (ex: delete)
 *   400 Bad Request  — dados inválidos enviados pelo cliente
 *   404 Not Found    — recurso não encontrado
 *   500 Server Error — erro interno (não esperado)
 *
 * =====================================================
 *
 * @RestController  — combina @Controller + @ResponseBody
 *                   serializa automaticamente o retorno para JSON
 * @RequestMapping  — prefixo da URL para todos os endpoints desta classe
 * @RequiredArgsConstructor — injeção de dependência via construtor
 */
@RestController
@RequestMapping("/api/todos")
@RequiredArgsConstructor
public class TodoController {

    private final TodoService todoService;

    // GET /api/todos → 200 OK com lista de todos
    @GetMapping
    public ResponseEntity<List<TodoResponse>> findAll() {
        return ResponseEntity.ok(todoService.findAll());
    }

    // GET /api/todos/{id} → 200 OK ou 404 Not Found
    // @PathVariable: extrai {id} da URL e injeta no parâmetro
    @GetMapping("/{id}")
    public ResponseEntity<TodoResponse> findById(@PathVariable Long id) {
        return ResponseEntity.ok(todoService.findById(id));
    }

    // POST /api/todos → 201 Created
    // @RequestBody: desserializa o JSON do corpo da requisição para TodoRequest
    // @Valid: ativa as validações (@NotBlank, @Size, etc.) do DTO
    @PostMapping
    public ResponseEntity<TodoResponse> create(@Valid @RequestBody TodoRequest request) {
        TodoResponse response = todoService.create(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // PUT /api/todos/{id} → 200 OK ou 404 Not Found
    // PUT = substituição completa do recurso
    @PutMapping("/{id}")
    public ResponseEntity<TodoResponse> update(
            @PathVariable Long id,
            @Valid @RequestBody TodoRequest request) {
        return ResponseEntity.ok(todoService.update(id, request));
    }

    // PATCH /api/todos/{id}/toggle → 200 OK ou 404 Not Found
    // PATCH = atualização parcial (apenas o campo completed é invertido)
    @PatchMapping("/{id}/toggle")
    public ResponseEntity<TodoResponse> toggleCompleted(@PathVariable Long id) {
        return ResponseEntity.ok(todoService.toggleCompleted(id));
    }

    // DELETE /api/todos/{id} → 204 No Content ou 404 Not Found
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        todoService.delete(id);
        return ResponseEntity.noContent().build(); // HTTP 204 - sem corpo
    }
}
