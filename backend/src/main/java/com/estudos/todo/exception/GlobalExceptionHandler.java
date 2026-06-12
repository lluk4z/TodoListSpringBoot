package com.estudos.todo.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

/**
 * Tratamento centralizado de exceções (Exception Handler Pattern).
 *
 * @RestControllerAdvice: intercepta exceções lançadas em QUALQUER Controller
 * e retorna uma resposta HTTP formatada, em vez de expor stack traces.
 *
 * Benefícios:
 *   - Controllers ficam limpos, sem blocos try-catch
 *   - Respostas de erro são padronizadas em toda a API
 *   - Um único lugar para evoluir o tratamento de erros
 *
 * Fluxo quando uma exceção é lançada:
 *   Controller → Service → (lança exceção) → GlobalExceptionHandler → resposta HTTP
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * Captura TodoNotFoundException e retorna HTTP 404 Not Found.
     * Chamado quando um todo com o ID solicitado não existe.
     */
    @ExceptionHandler(TodoNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleTodoNotFound(TodoNotFoundException ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.NOT_FOUND.value());
        body.put("error", "Not Found");
        body.put("message", ex.getMessage());

        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(body);
    }

    /**
     * Captura erros de validação (@Valid no Controller) e retorna HTTP 400.
     * Retorna um mapa de campo → mensagem de erro para cada campo inválido.
     */
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidationErrors(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        ex.getBindingResult().getAllErrors().forEach(error -> {
            String field = ((FieldError) error).getField();
            String message = error.getDefaultMessage();
            fieldErrors.put(field, message);
        });

        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.BAD_REQUEST.value());
        body.put("error", "Validation Failed");
        body.put("message", "Dados inválidos na requisição");
        body.put("errors", fieldErrors);

        return ResponseEntity.badRequest().body(body);
    }

    /**
     * Captura qualquer outra exceção não tratada e retorna HTTP 500.
     * Evita que detalhes internos sejam expostos ao cliente.
     */
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleGenericError(Exception ex) {
        Map<String, Object> body = new HashMap<>();
        body.put("timestamp", LocalDateTime.now());
        body.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
        body.put("error", "Internal Server Error");
        body.put("message", "Ocorreu um erro interno. Tente novamente.");

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
    }
}
