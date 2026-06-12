package com.estudos.todo.repository;

import com.estudos.todo.model.Todo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositório: camada de acesso ao banco de dados.
 *
 * JpaRepository<Todo, Long> já fornece os métodos CRUD prontos:
 *   findAll()           — SELECT * FROM todos
 *   findById(id)        — SELECT * FROM todos WHERE id = ?
 *   save(entity)        — INSERT ou UPDATE (decide pelo id)
 *   deleteById(id)      — DELETE FROM todos WHERE id = ?
 *   existsById(id)      — SELECT COUNT(*) > 0 FROM todos WHERE id = ?
 *   count()             — SELECT COUNT(*) FROM todos
 *
 * Como o Spring Data JPA gera queries a partir do nome do método:
 *
 *   findBy              — WHERE
 *   Completed           — campo "completed"
 *   OrderBy             — ORDER BY
 *   CreatedAt           — campo "createdAt"
 *   Desc                — DESC
 *
 * Resultado: SELECT * FROM todos WHERE completed = ? ORDER BY created_at DESC
 *
 * O Spring cria a implementação desta interface automaticamente em tempo
 * de execução — você não precisa escrever nenhum SQL!
 */
@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {

    List<Todo> findAllByOrderByCreatedAtDesc();

    List<Todo> findByCompletedOrderByCreatedAtDesc(Boolean completed);
}
