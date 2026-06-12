package com.estudos.todo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Ponto de entrada da aplicação Spring Boot.
 *
 * @SpringBootApplication é uma "meta-anotação" que combina três anotações:
 *
 *   1. @Configuration      — esta classe pode declarar beans (componentes gerenciados pelo Spring)
 *   2. @EnableAutoConfiguration — o Spring Boot configura automaticamente a aplicação
 *                               com base nas dependências presentes no pom.xml
 *   3. @ComponentScan      — escaneia este pacote e subpacotes em busca de
 *                            @Component, @Service, @Repository, @Controller, etc.
 *
 * O Spring IoC Container (Inversão de Controle) gerencia o ciclo de vida
 * de todos os objetos ("beans") da aplicação. Você não precisa instanciar
 * objetos com "new" — o Spring faz isso por você e injeta onde necessário.
 */
@SpringBootApplication
public class TodoApplication {

    public static void main(String[] args) {
        SpringApplication.run(TodoApplication.class, args);
        System.out.println("\n========================================");
        System.out.println("  TODO App iniciado com sucesso!");
        System.out.println("  API:     http://localhost:8080/api/todos");
        System.out.println("  H2 Console: http://localhost:8080/h2-console");
        System.out.println("========================================\n");
    }
}
