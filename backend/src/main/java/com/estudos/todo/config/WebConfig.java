package com.estudos.todo.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Configuração global de CORS (Cross-Origin Resource Sharing).
 *
 * Por que CORS existe?
 *   Por segurança, os navegadores bloqueiam requisições HTTP feitas de um
 *   domínio para outro diferente (ex: frontend em localhost:5173 tentando
 *   acessar o backend em localhost:8080).
 *
 *   O servidor precisa explicitamente "permitir" essas origens via CORS.
 *
 * Configuramos aqui de forma global em vez de usar @CrossOrigin em cada
 * Controller — mais limpo e fácil de manter.
 *
 * Em produção: substitua "http://localhost:5173" pelo domínio real do frontend.
 */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173", "http://localhost:5174")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .maxAge(3600); // Cache da resposta CORS por 1 hora (evita preflight desnecessário)
    }
}
