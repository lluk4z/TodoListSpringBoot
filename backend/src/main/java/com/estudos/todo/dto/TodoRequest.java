package com.estudos.todo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO (Data Transfer Object) para receber dados do cliente (frontend).
 *
 * Por que usar DTOs em vez de passar a entidade Todo diretamente?
 *
 *   1. SEGURANÇA: impede que o cliente envie campos que não devem ser
 *      manipulados diretamente (ex: id, createdAt, updatedAt)
 *
 *   2. VALIDAÇÃO: permite validar os dados de entrada antes de tocar
 *      no banco de dados, com mensagens de erro claras
 *
 *   3. DESACOPLAMENTO: a API pode evoluir independentemente do banco.
 *      Se você mudar a entidade, não necessariamente muda o contrato da API.
 *
 * Anotações de validação do Bean Validation (jakarta.validation):
 *   @NotBlank — rejeita null, "" e "   " (apenas espaços)
 *   @Size     — limita o número de caracteres
 *
 * Essas validações são ativadas pelo @Valid no Controller.
 */
@Data
public class TodoRequest {

    @NotBlank(message = "O título é obrigatório")
    @Size(min = 1, max = 100, message = "O título deve ter entre 1 e 100 caracteres")
    private String title;

    @Size(max = 500, message = "A descrição deve ter no máximo 500 caracteres")
    private String description;

    private Boolean completed;
}
