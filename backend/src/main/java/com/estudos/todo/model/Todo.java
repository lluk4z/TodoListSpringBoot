package com.estudos.todo.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

/**
 * Entidade JPA — representa a tabela "todos" no banco de dados.
 *
 * JPA (Java Persistence API) é uma especificação que define como
 * objetos Java são mapeados para tabelas relacionais (ORM).
 * Hibernate é a implementação mais popular do JPA.
 *
 * Anotações JPA:
 *   @Entity        — esta classe é uma entidade gerenciada pelo JPA
 *   @Table         — define o nome da tabela (sem isso, usa o nome da classe)
 *   @Id            — chave primária da tabela
 *   @GeneratedValue — o banco gera o ID automaticamente (auto-increment)
 *   @Column        — configura a coluna: nullable, length, updatable, etc.
 *
 * Anotações Lombok (eliminam código repetitivo):
 *   @Data           — gera getters, setters, equals, hashCode, toString
 *   @Builder        — permite criar instâncias com o padrão Builder:
 *                     Todo.builder().title("X").completed(false).build()
 *   @NoArgsConstructor — construtor sem parâmetros (obrigatório para JPA)
 *   @AllArgsConstructor — construtor com todos os parâmetros (necessário para @Builder)
 */
@Entity
@Table(name = "todos")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    @Column(length = 500)
    private String description;

    @Column(nullable = false)
    @Builder.Default  // Garante que o valor padrão do Builder seja false (não null)
    private Boolean completed = false;

    // @CreationTimestamp: o Hibernate preenche automaticamente ao criar o registro
    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    // @UpdateTimestamp: o Hibernate atualiza automaticamente a cada save()
    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
