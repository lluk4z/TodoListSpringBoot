package com.estudos.todo.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * DTO para enviar dados ao cliente (resposta da API).
 *
 * Separamos o que RECEBEMOS (TodoRequest) do que ENVIAMOS (TodoResponse):
 *
 *   - TodoRequest:  client → servidor  (criar/atualizar)
 *   - TodoResponse: servidor → client  (resposta com dados completos)
 *
 * O TodoResponse inclui campos que o cliente não pode definir
 * diretamente, como id, createdAt e updatedAt. Esses são preenchidos
 * pelo servidor e retornados na resposta.
 *
 * O Spring Boot serializa automaticamente este objeto para JSON
 * ao retorná-lo de um @RestController.
 */
@Data
@Builder
public class TodoResponse {

    private Long id;
    private String title;
    private String description;
    private Boolean completed;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
