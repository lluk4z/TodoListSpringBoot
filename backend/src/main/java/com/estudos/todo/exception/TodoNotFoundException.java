package com.estudos.todo.exception;

/**
 * Exceção personalizada lançada quando um Todo não é encontrado.
 *
 * Por que criar exceções customizadas?
 *   - Tornam o código mais expressivo e fácil de entender
 *   - Permitem tratamento específico no GlobalExceptionHandler
 *   - Comunicam claramente o que deu errado
 *
 * RuntimeException (unchecked): não precisa ser declarada com "throws"
 * nos métodos. Alternativa: Exception (checked) que força o tratamento.
 * Para erros de domínio/negócio, RuntimeException é a convenção em Spring.
 */
public class TodoNotFoundException extends RuntimeException {

    public TodoNotFoundException(Long id) {
        super("Todo com id " + id + " não encontrado");
    }
}
