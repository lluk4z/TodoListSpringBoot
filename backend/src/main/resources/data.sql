-- =========================================================
-- DADOS INICIAIS DE EXEMPLO
-- Este arquivo é executado automaticamente pelo Spring Boot
-- após o Hibernate criar as tabelas. Perfeito para ter
-- dados prontos ao iniciar a aplicação pela primeira vez.
-- =========================================================

INSERT INTO todos (title, description, completed, created_at, updated_at) VALUES
    ('Estudar Spring Boot', 'Entender Controllers, Services, Repositories e a arquitetura em camadas', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('Estudar React com TypeScript', 'Aprender useState, useEffect, props e como compor componentes', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('Entender REST APIs', 'Verbos HTTP (GET, POST, PUT, DELETE), status codes e boas práticas', false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
    ('Criar o projeto Full Stack', 'Integrar o backend Spring Boot com o frontend React via API REST', true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);
