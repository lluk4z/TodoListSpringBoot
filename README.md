# 📝 Todo App — Estudo Full Stack

> Aplicação didática de lista de tarefas (CRUD) construída com **Spring Boot** no back-end e **React + TypeScript** no front-end. O objetivo é servir como referência de estudo para quem quer entender como uma aplicação web completa é construída, do banco de dados até a interface do usuário.

---

## Sumário

1. [O que é este projeto?](#1-o-que-é-este-projeto)
2. [Tecnologias utilizadas](#2-tecnologias-utilizadas)
3. [Como rodar o projeto](#3-como-rodar-o-projeto)
4. [Visão geral da arquitetura](#4-visão-geral-da-arquitetura)
5. [Back-end — Spring Boot](#5-back-end--spring-boot)
   - [Como o Spring Boot funciona](#51-como-o-spring-boot-funciona)
   - [Estrutura de pastas](#52-estrutura-de-pastas-do-back-end)
   - [A Arquitetura em Camadas](#53-a-arquitetura-em-camadas)
   - [Cada arquivo explicado](#54-cada-arquivo-explicado)
   - [O banco de dados H2](#55-o-banco-de-dados-h2)
   - [Os endpoints da API REST](#56-os-endpoints-da-api-rest)
6. [Front-end — React + TypeScript](#6-front-end--react--typescript)
   - [Como o React funciona](#61-como-o-react-funciona)
   - [Estrutura de pastas](#62-estrutura-de-pastas-do-front-end)
   - [Cada arquivo explicado](#63-cada-arquivo-explicado)
7. [O fluxo completo de uma requisição](#7-o-fluxo-completo-de-uma-requisição)
8. [Referência rápida da API](#8-referência-rápida-da-api)

---

## 1. O que é este projeto?

Este projeto implementa um **CRUD** (Create, Read, Update, Delete) de uma lista de tarefas (TODO). Através dele, você pode:

- ✅ **Criar** novas tarefas
- 📋 **Listar** todas as tarefas
- ✏️ **Editar** título e descrição de uma tarefa
- ☑️ **Marcar** tarefas como concluídas
- 🗑️ **Excluir** tarefas

O projeto é intencionalmente simples — sem autenticação, sem múltiplos usuários, sem complexidade desnecessária. O foco é mostrar **como as peças se encaixam** em uma aplicação real.

### Por que este projeto é relevante?

Quase toda aplicação web do mundo real faz exatamente o que este projeto faz:

1. O **usuário interage** com uma interface (front-end)
2. O front-end **envia uma requisição HTTP** para o servidor
3. O **servidor processa** a requisição e consulta/altera o banco de dados
4. O servidor **retorna uma resposta** (geralmente em JSON)
5. O front-end **atualiza a tela** com os novos dados

Entender este fluxo é a base para desenvolver qualquer sistema, desde um e-commerce até um sistema bancário.

---

## 2. Tecnologias utilizadas

### Back-end

| Tecnologia | Função | Por que foi escolhida |
|---|---|---|
| **Java 17** | Linguagem de programação | Linguagem robusta, amplamente usada em empresas |
| **Spring Boot 3** | Framework principal | Simplifica configuração e acelera o desenvolvimento |
| **Spring Data JPA** | Acesso ao banco de dados | Abstrai SQL — você trabalha com objetos Java |
| **Hibernate** | Implementação do JPA (ORM) | Traduz objetos Java para tabelas do banco |
| **H2 Database** | Banco de dados | Banco em memória — perfeito para estudos, sem instalação |
| **Lombok** | Reduz código repetitivo | Gera getters, setters e construtores automaticamente |
| **Bean Validation** | Validação de dados | Valida entradas com anotações como `@NotBlank` |
| **Maven** | Gerenciador de dependências | Baixa e gerencia as bibliotecas do projeto |

### Front-end

| Tecnologia | Função | Por que foi escolhida |
|---|---|---|
| **React 18** | Biblioteca de interface | Padrão da indústria para SPAs (Single Page Applications) |
| **TypeScript** | Tipagem estática para JavaScript | Detecta erros antes de executar, melhora o autocompletar |
| **Vite** | Build tool / servidor de desenvolvimento | Extremamente rápido, hot-reload instantâneo |
| **Axios** | Cliente HTTP | Simplifica chamadas à API REST |
| **CSS puro** | Estilização | Sem dependências extras — foco no aprendizado |

---

## 3. Como rodar o projeto

Você precisará ter instalado:
- **Java 17+** ([download](https://adoptium.net/))
- **Maven 3.8+** ([download](https://maven.apache.org/))
- **Node.js 18+** ([download](https://nodejs.org/))

### Terminal 1 — Back-end

```bash
# Entre na pasta do back-end
cd backend

# Compile e inicie o servidor (o Maven baixará as dependências automaticamente)
mvn spring-boot:run
```

Quando aparecer a mensagem abaixo, o servidor está no ar:

```
========================================
  TODO App iniciado com sucesso!
  API:        http://localhost:8090/api/todos
  H2 Console: http://localhost:8090/h2-console
========================================
```

### Terminal 2 — Front-end

```bash
# Entre na pasta do front-end
cd frontend

# Instale as dependências (apenas na primeira vez)
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Abra o navegador em **http://localhost:5173** para ver a aplicação.

### Opcional — Console do banco de dados H2

Acesse **http://localhost:8090/h2-console** no navegador:
- **JDBC URL:** `jdbc:h2:mem:tododb`
- **User Name:** `sa`
- **Password:** *(deixe em branco)*

Ali você pode executar qualquer SQL e ver os dados da tabela `todos` em tempo real.

---

## 4. Visão geral da arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                    NAVEGADOR DO USUÁRIO                 │
│                                                         │
│   ┌─────────────────────────────────────────────────┐   │
│   │          FRONT-END  (localhost:5173)            │   │
│   │                                                 │   │
│   │   React + TypeScript + Vite                     │   │
│   │   Componentes → Estado → Chamadas à API         │   │
│   └──────────────────┬──────────────────────────────┘   │
│                      │ HTTP (JSON)                      │
└──────────────────────┼──────────────────────────────────┘
                       │
              Proxy do Vite
              /api/* → :8090
                       │
┌──────────────────────┼──────────────────────────────────┐
│                      ▼                                  │
│          BACK-END  (localhost:8090)                     │
│                                                         │
│   ┌───────────┐   ┌───────────┐   ┌────────────────┐   │
│   │Controller │ → │  Service  │ → │  Repository    │   │
│   │(HTTP/REST)│   │ (lógica)  │   │ (banco dados)  │   │
│   └───────────┘   └───────────┘   └───────┬────────┘   │
│                                           │             │
│                                   ┌───────▼────────┐   │
│                                   │  H2 Database   │   │
│                                   │  (em memória)  │   │
│                                   └────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

A comunicação entre front-end e back-end acontece **exclusivamente via HTTP** usando o formato **JSON**. O front-end não sabe nada sobre o banco de dados — ele só conhece a API REST do back-end.

---

## 5. Back-end — Spring Boot

### 5.1 Como o Spring Boot funciona

O Spring Boot é um **framework** (conjunto de ferramentas e convenções) que facilita a criação de aplicações Java. Antes dele, configurar uma aplicação Java para web era trabalhoso e exigia muito XML. O Spring Boot inverteu essa lógica com a filosofia **"convention over configuration"** (convenção sobre configuração).

#### O que o Spring Boot faz por você automaticamente:

- **Configura um servidor web** embutido (Tomcat) — você não precisa instalar nada
- **Detecta as dependências** no `pom.xml` e configura a aplicação conforme necessário
  - Tem `spring-boot-starter-web`? Configura o servidor REST automaticamente
  - Tem `spring-boot-starter-data-jpa` + H2? Configura o banco automaticamente
- **Escaneia as anotações** (`@Controller`, `@Service`, `@Repository`) e registra os componentes

#### O Container IoC (Inversão de Controle)

Este é o conceito mais importante do Spring. Normalmente você cria objetos assim:

```java
// Jeito tradicional — VOCÊ controla a criação
TodoRepository repository = new TodoRepository();
TodoService service = new TodoService(repository);
TodoController controller = new TodoController(service);
```

Com Spring, **o framework cria e gerencia** os objetos por você:

```java
// Jeito Spring — O FRAMEWORK controla a criação ("Inversão de Controle")
@Service
public class TodoService {
    private final TodoRepository repository; // Spring injeta automaticamente

    public TodoService(TodoRepository repository) { // "Injeção de Dependência"
        this.repository = repository;
    }
}
```

Você apenas declara **o que precisa** (via construtor ou `@Autowired`). O Spring cria tudo, injeta tudo e gerencia o ciclo de vida. Isso é chamado de **Dependency Injection** (Injeção de Dependência).

---

### 5.2 Estrutura de pastas do back-end

```
backend/
└── src/
    └── main/
        ├── java/com/estudos/todo/
        │   │
        │   ├── TodoApplication.java        ← Ponto de entrada da aplicação
        │   │
        │   ├── model/
        │   │   └── Todo.java               ← Entidade: representa a tabela no banco
        │   │
        │   ├── dto/
        │   │   ├── TodoRequest.java        ← Dados que chegam do cliente (entrada)
        │   │   └── TodoResponse.java       ← Dados enviados ao cliente (saída)
        │   │
        │   ├── repository/
        │   │   └── TodoRepository.java     ← Acesso ao banco de dados
        │   │
        │   ├── service/
        │   │   └── TodoService.java        ← Regras de negócio
        │   │
        │   ├── controller/
        │   │   └── TodoController.java     ← Endpoints HTTP (a "porta de entrada" da API)
        │   │
        │   ├── exception/
        │   │   ├── TodoNotFoundException.java     ← Exceção personalizada
        │   │   └── GlobalExceptionHandler.java    ← Trata erros de toda a aplicação
        │   │
        │   └── config/
        │       └── WebConfig.java          ← Configuração de CORS
        │
        └── resources/
            ├── application.properties      ← Configurações da aplicação
            └── data.sql                    ← Dados iniciais (inseridos ao iniciar)
```

Cada pasta tem **uma responsabilidade clara**. Isso é proposital e facilita encontrar qualquer coisa no projeto.

---

### 5.3 A Arquitetura em Camadas

Este projeto usa a **Arquitetura em Camadas** (Layered Architecture), o padrão mais comum em aplicações Spring Boot. Cada camada se comunica apenas com a camada imediatamente abaixo dela.

```
Requisição HTTP
      ↓
┌─────────────────────────────────────────────────────┐
│  CONTROLLER  (camada de apresentação)               │
│  Recebe a requisição HTTP, extrai os dados,         │
│  chama o Service e retorna a resposta HTTP          │
└────────────────────────┬────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  SERVICE  (camada de negócio)                       │
│  Contém as regras de negócio. Orquestra as          │
│  operações. Não sabe nada de HTTP ou banco.         │
└────────────────────────┬────────────────────────────┘
                         ↓
┌─────────────────────────────────────────────────────┐
│  REPOSITORY  (camada de dados)                      │
│  Acessa o banco de dados. Não contém lógica         │
│  de negócio. Só busca e persiste dados.             │
└────────────────────────┬────────────────────────────┘
                         ↓
                  [Banco de Dados H2]
```

**Por que separar em camadas?**

| Benefício | Exemplo prático |
|---|---|
| **Manutenção** | Mudar o banco de PostgreSQL para MySQL? Só muda o Repository |
| **Testabilidade** | Testar o Service sem um banco real (usando um "mock") |
| **Reutilização** | Dois Controllers diferentes podem usar o mesmo Service |
| **Legibilidade** | Cada arquivo tem um propósito claro e limitado |

---

### 5.4 Cada arquivo explicado

#### `TodoApplication.java` — O ponto de partida

```java
@SpringBootApplication
public class TodoApplication {
    public static void main(String[] args) {
        SpringApplication.run(TodoApplication.class, args);
    }
}
```

Este é o arquivo que você executa. A anotação `@SpringBootApplication` faz três coisas:

1. **`@Configuration`** — esta classe pode definir beans (componentes gerenciados pelo Spring)
2. **`@EnableAutoConfiguration`** — ativa a "mágica" do Spring Boot (configura automaticamente com base nas dependências)
3. **`@ComponentScan`** — varre o pacote atual e todos os subpacotes buscando `@Controller`, `@Service`, `@Repository`, etc.

---

#### `model/Todo.java` — A entidade (a tabela do banco)

```java
@Entity
@Table(name = "todos")
public class Todo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String title;

    // ... outros campos
}
```

**O que é uma Entidade JPA?**

JPA (Java Persistence API) é uma especificação que define como objetos Java se mapeiam para tabelas de banco de dados relacionais. O Hibernate é a implementação mais popular do JPA.

Quando você anota uma classe com `@Entity`, o Hibernate cria (ou valida) uma tabela correspondente no banco. Cada campo da classe vira uma coluna da tabela.

| Anotação | O que faz |
|---|---|
| `@Entity` | Marca a classe como uma tabela do banco |
| `@Table(name = "todos")` | Define o nome da tabela |
| `@Id` | Este campo é a chave primária |
| `@GeneratedValue` | O banco gera o ID automaticamente (auto-increment) |
| `@Column(nullable = false)` | A coluna não pode ser nula no banco |
| `@CreationTimestamp` | O Hibernate preenche automaticamente ao criar |
| `@UpdateTimestamp` | O Hibernate atualiza automaticamente ao salvar |

**As anotações Lombok** (`@Data`, `@Builder`, `@NoArgsConstructor`, `@AllArgsConstructor`) evitam que você escreva centenas de linhas de getters, setters e construtores repetitivos. O Lombok os gera em tempo de compilação.

---

#### `dto/TodoRequest.java` e `dto/TodoResponse.java` — Os DTOs

**DTO** (Data Transfer Object) é um objeto que serve apenas para transportar dados entre camadas ou sistemas.

**Por que não usar a entidade `Todo` diretamente na API?**

Imagine que a entidade tem um campo `senha` ou `token`. Se você expuser a entidade diretamente, esse campo sensível vai aparecer na resposta da API. Com DTOs, você controla exatamente o que entra e o que sai.

```
Cliente (browser)  →  TodoRequest  →  Service  →  Todo (entidade)  →  banco
Cliente (browser)  ←  TodoResponse ←  Service  ←  Todo (entidade)  ←  banco
```

| DTO | Direção | Campos |
|---|---|---|
| `TodoRequest` | Cliente → Servidor | `title`, `description`, `completed` |
| `TodoResponse` | Servidor → Cliente | `id`, `title`, `description`, `completed`, `createdAt`, `updatedAt` |

Note que `TodoRequest` **não tem** `id`, `createdAt` nem `updatedAt` — o cliente não pode definir esses campos, eles são gerados pelo servidor.

As anotações de validação no `TodoRequest` (`@NotBlank`, `@Size`) são verificadas automaticamente quando o Controller recebe a requisição com `@Valid`.

---

#### `repository/TodoRepository.java` — O acesso ao banco

```java
@Repository
public interface TodoRepository extends JpaRepository<Todo, Long> {
    List<Todo> findAllByOrderByCreatedAtDesc();
}
```

Este arquivo é surpreendentemente pequeno porque o Spring Data JPA gera a implementação automaticamente.

Ao estender `JpaRepository<Todo, Long>`, você ganha de graça:

```java
findAll()          // SELECT * FROM todos
findById(id)       // SELECT * FROM todos WHERE id = ?
save(todo)         // INSERT ou UPDATE (decide pelo id)
deleteById(id)     // DELETE FROM todos WHERE id = ?
existsById(id)     // SELECT COUNT(*) > 0 WHERE id = ?
count()            // SELECT COUNT(*) FROM todos
```

O método `findAllByOrderByCreatedAtDesc()` é **gerado automaticamente pelo nome**. O Spring Data JPA lê o nome do método e cria a query SQL:

```
findAll            → SELECT * FROM todos
By                 → (sem WHERE)
OrderBy            → ORDER BY
CreatedAt          → created_at
Desc               → DESC
```

Resultado: `SELECT * FROM todos ORDER BY created_at DESC`

Você não escreveu nenhum SQL — o Spring fez tudo!

---

#### `service/TodoService.java` — A lógica de negócio

Este é o "cérebro" da aplicação. Aqui ficam as regras: o que pode ser feito, como e em que ordem.

```java
@Service
@RequiredArgsConstructor
@Transactional
public class TodoService {
    private final TodoRepository todoRepository;

    public TodoResponse create(TodoRequest request) {
        Todo todo = Todo.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .completed(false)
                .build();

        Todo saved = todoRepository.save(todo);
        return toResponse(saved); // converte entidade → DTO de resposta
    }
}
```

**Pontos importantes:**

- **`@Transactional`**: garante que se algo falhar no meio da operação, o banco é revertido ao estado anterior (rollback). Por exemplo, se você salva dois registros e o segundo falha, o primeiro também é desfeito.

- **`@RequiredArgsConstructor`** (Lombok): gera o construtor que recebe `TodoRepository`. O Spring injeta o repositório automaticamente via este construtor — isso é a **Injeção de Dependência** na prática.

- **Conversão Entidade ↔ DTO**: o método privado `toResponse()` converte a entidade `Todo` para o DTO `TodoResponse`. Isso mantém a separação entre o que é interno (entidade) e o que é exposto (DTO).

---

#### `controller/TodoController.java` — A porta de entrada da API

O Controller recebe as requisições HTTP e delega o trabalho para o Service.

```java
@RestController
@RequestMapping("/api/todos")
public class TodoController {
    private final TodoService todoService;

    @GetMapping           // GET /api/todos
    public ResponseEntity<List<TodoResponse>> findAll() { ... }

    @PostMapping          // POST /api/todos
    public ResponseEntity<TodoResponse> create(@Valid @RequestBody TodoRequest request) { ... }

    @PutMapping("/{id}")  // PUT /api/todos/1
    public ResponseEntity<TodoResponse> update(@PathVariable Long id, ...) { ... }

    @DeleteMapping("/{id}") // DELETE /api/todos/1
    public ResponseEntity<Void> delete(@PathVariable Long id) { ... }
}
```

**O que cada anotação faz:**

| Anotação | Significado |
|---|---|
| `@RestController` | Combina `@Controller` + `@ResponseBody`: serializa o retorno para JSON automaticamente |
| `@RequestMapping("/api/todos")` | Prefixo de URL para todos os métodos da classe |
| `@GetMapping` | Responde a requisições HTTP GET |
| `@PostMapping` | Responde a requisições HTTP POST |
| `@PutMapping("/{id}")` | Responde a HTTP PUT, com `{id}` sendo uma variável na URL |
| `@PathVariable Long id` | Extrai o `{id}` da URL e injeta no parâmetro |
| `@RequestBody` | Desserializa o corpo JSON da requisição para o objeto Java |
| `@Valid` | Ativa as validações do `@NotBlank`, `@Size`, etc. do DTO |

**`ResponseEntity<T>`**: permite controlar o status HTTP da resposta. Em vez de só retornar dados, você retorna os dados + o código HTTP correto:

```java
return ResponseEntity.status(HttpStatus.CREATED).body(response); // 201
return ResponseEntity.ok(response);                              // 200
return ResponseEntity.noContent().build();                        // 204
```

---

#### `exception/GlobalExceptionHandler.java` — Tratamento centralizado de erros

Sem este arquivo, uma exceção não tratada retornaria um erro genérico do servidor. Com ele, você controla exatamente o que o cliente recebe quando algo dá errado.

```java
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(TodoNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleTodoNotFound(TodoNotFoundException ex) {
        // Retorna JSON: { "status": 404, "message": "Todo com id 99 não encontrado" }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(...);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<...> handleValidationErrors(...) {
        // Retorna JSON: { "errors": { "title": "O título é obrigatório" } }
        return ResponseEntity.badRequest().body(...);
    }
}
```

`@RestControllerAdvice` intercepta qualquer exceção lançada em qualquer Controller da aplicação. Isso evita blocos `try/catch` espalhados pelo código — há um único lugar para tratar erros.

---

#### `config/WebConfig.java` — CORS

**CORS** (Cross-Origin Resource Sharing) é uma política de segurança dos navegadores: por padrão, um script rodando em `localhost:5173` **não pode** fazer requisições para `localhost:8090` — são origens diferentes.

O servidor precisa explicitamente autorizar essas origens:

```java
@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5173")
                .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE");
    }
}
```

Sem esta configuração, o browser bloquearia todas as requisições do front-end para o back-end.

---

#### `application.properties` — Configurações centrais

```properties
server.port=8090

spring.datasource.url=jdbc:h2:mem:tododb
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
```

Este arquivo é lido pelo Spring Boot ao iniciar. Você pode mudar comportamentos inteiros da aplicação sem tocar no código Java.

`ddl-auto=create-drop` instrui o Hibernate a:
1. **Criar** as tabelas quando a aplicação inicia
2. **Apagar** as tabelas quando a aplicação encerra

Outras opções úteis: `update` (preserva dados entre restarts), `validate` (só valida, não muda nada), `none` (não faz nada — para produção geralmente).

---

### 5.5 O banco de dados H2

O H2 é um banco de dados escrito em Java que roda **dentro da própria aplicação**. Para estudos, é perfeito:

- **Sem instalação**: vem como dependência no `pom.xml`
- **Sem configuração**: Spring Boot detecta e configura automaticamente
- **Interface visual**: console web em `http://localhost:8090/h2-console`

O arquivo `data.sql` é executado automaticamente após o Hibernate criar as tabelas, inserindo dados iniciais de exemplo.

**Para usar em produção**, troque por PostgreSQL:

```properties
# application.properties (produção)
spring.datasource.url=jdbc:postgresql://localhost:5432/tododb
spring.datasource.username=postgres
spring.datasource.password=suasenha
spring.jpa.hibernate.ddl-auto=update
```

E no `pom.xml`, substitua a dependência do H2 pelo driver do PostgreSQL. **O código Java não muda nada** — o JPA abstrai o banco.

---

### 5.6 Os endpoints da API REST

**REST** (Representational State Transfer) é um estilo arquitetural para APIs. A ideia central: use os **verbos HTTP** para indicar a operação e as **URLs** para identificar o recurso.

| Método | URL | Ação | Status de sucesso |
|---|---|---|---|
| `GET` | `/api/todos` | Listar todas as tarefas | `200 OK` |
| `GET` | `/api/todos/{id}` | Buscar uma tarefa por ID | `200 OK` |
| `POST` | `/api/todos` | Criar nova tarefa | `201 Created` |
| `PUT` | `/api/todos/{id}` | Atualizar tarefa completa | `200 OK` |
| `PATCH` | `/api/todos/{id}/toggle` | Alternar status (concluída/pendente) | `200 OK` |
| `DELETE` | `/api/todos/{id}` | Excluir tarefa | `204 No Content` |

**Diferença entre PUT e PATCH:**
- `PUT` substitui o recurso **inteiro** — você envia todos os campos
- `PATCH` atualiza **parcialmente** — você envia apenas o que muda (aqui, só inverte o `completed`)

**Exemplo de requisição e resposta (POST):**

```
→ POST /api/todos
   Content-Type: application/json

   {
     "title": "Aprender Spring Boot",
     "description": "Estudar a arquitetura em camadas"
   }

← HTTP 201 Created

   {
     "id": 5,
     "title": "Aprender Spring Boot",
     "description": "Estudar a arquitetura em camadas",
     "completed": false,
     "createdAt": "2024-06-12T10:30:00",
     "updatedAt": "2024-06-12T10:30:00"
   }
```

---

## 6. Front-end — React + TypeScript

### 6.1 Como o React funciona

React é uma biblioteca JavaScript para construir interfaces de usuário. A ideia central é dividir a interface em **componentes** — partes reutilizáveis e independentes.

#### Componentes

Um componente é uma função que recebe dados (**props**) e retorna HTML (na sintaxe JSX/TSX):

```tsx
// Componente simples
function Botao({ texto, onClick }: { texto: string; onClick: () => void }) {
  return <button onClick={onClick}>{texto}</button>;
}

// Uso:
<Botao texto="Clique aqui" onClick={() => alert('clicado!')} />
```

#### Estado (State)

Estado são dados que, quando mudam, fazem o componente se re-renderizar:

```tsx
function Contador() {
  const [contagem, setContagem] = useState(0); // [valor, função_de_atualização]

  return (
    <div>
      <p>Contagem: {contagem}</p>
      <button onClick={() => setContagem(contagem + 1)}>+1</button>
    </div>
  );
}
```

#### Fluxo de dados (unidirecional)

No React, os dados fluem **de cima para baixo** (pai → filho) via props. Para o filho comunicar algo ao pai, ele usa **funções callback**:

```
App (estado global)
  ↓ props (dados)        ↑ callbacks (eventos)
TodoList
  ↓ props                ↑ callbacks
TodoItem
```

---

### 6.2 Estrutura de pastas do front-end

```
frontend/
├── index.html                  ← HTML base (tem o <div id="root"> onde o React monta)
├── vite.config.ts              ← Configuração do Vite (inclui proxy para o back-end)
├── tsconfig.json               ← Configuração do TypeScript
├── package.json                ← Dependências e scripts
│
└── src/
    ├── main.tsx                ← Ponto de entrada do React
    ├── App.tsx                 ← Componente raiz (gerencia o estado global)
    ├── App.css                 ← Estilos do App e de todos os componentes
    ├── index.css               ← Reset CSS e variáveis globais
    │
    ├── types/
    │   └── todo.ts             ← Interfaces TypeScript (define a "forma" dos dados)
    │
    ├── services/
    │   └── todoService.ts      ← Chamadas à API REST (axios)
    │
    └── components/
        ├── TodoForm.tsx        ← Formulário de criar/editar tarefa
        ├── TodoItem.tsx        ← Card de uma tarefa individual
        └── TodoList.tsx        ← Lista de tarefas (agrupa pendentes e concluídas)
```

---

### 6.3 Cada arquivo explicado

#### `src/main.tsx` — O ponto de entrada

```tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

Este arquivo conecta o React ao HTML. O `<div id="root">` do `index.html` é onde toda a aplicação React é "montada". A partir daqui, o React controla todo o conteúdo da página.

`React.StrictMode` ativa verificações extras em desenvolvimento que ajudam a detectar problemas antecipadamente.

---

#### `src/types/todo.ts` — As interfaces TypeScript

```typescript
export interface Todo {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}
```

TypeScript adiciona **tipagem estática** ao JavaScript. Isso significa que se você tentar acessar um campo que não existe, o editor te avisa **antes** de executar o código.

A interface `Todo` define exatamente quais campos um todo tem e seus tipos. Ela espelha o `TodoResponse` do back-end — se o back-end mudar um campo, você vai descobrir os pontos quebrados no front-end na hora de compilar.

Os **Utility Types** criam tipos derivados de outros:
- `Pick<Todo, 'title' | 'description'>` → novo tipo com apenas `title` e `description`
- `Omit<Todo, 'id'>` → novo tipo com todos os campos exceto `id`

---

#### `src/services/todoService.ts` — A camada de comunicação com a API

```typescript
const api = axios.create({ baseURL: '/api' });

export const todoService = {
  getAll: async (): Promise<Todo[]> => {
    const response = await api.get<Todo[]>('/todos');
    return response.data;
  },
  create: async (data: CreateTodoData): Promise<Todo> => {
    const response = await api.post<Todo>('/todos', data);
    return response.data;
  },
  // ...
};
```

Este arquivo centraliza **todas** as chamadas HTTP. Nenhum componente faz chamadas de API diretamente — eles sempre passam por este serviço.

**Por que centralizar?** Se a URL da API mudar, você muda em um único lugar. Se quiser trocar o axios pelo `fetch` nativo, você muda apenas aqui.

**`async/await`**: sintaxe moderna para código assíncrono. Como as requisições HTTP demoram (podem levar milissegundos ou segundos), elas são assíncronas — o JavaScript não "trava" esperando. `await` pausa a função até a resposta chegar, sem bloquear o resto do sistema.

---

#### `src/App.tsx` — O componente raiz (o "cérebro" do front-end)

```tsx
const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTodos(); // carrega os todos quando o componente monta
  }, []);

  // ...
};
```

O `App` é o **componente inteligente** (container). Ele:
1. Mantém todo o estado da aplicação
2. Chama a API (via `todoService`)
3. Distribui dados para os filhos via props
4. Recebe notificações dos filhos via callbacks

**Padrão "Lifting State Up"** (elevar o estado): quando dois componentes precisam compartilhar dados, o estado fica no ancestral comum mais próximo. Aqui, `App` é o ancestral de `TodoList`, `TodoForm` e `TodoItem`, então o estado fica em `App`.

**Hooks usados:**

| Hook | Para que serve |
|---|---|
| `useState<T>(valor)` | Cria um estado local. Ao chamar `setValor()`, o componente re-renderiza |
| `useEffect(fn, [deps])` | Executa `fn` após renderização. Aqui carrega os todos ao montar |
| `useCallback(fn, [deps])` | Memoriza uma função para evitar re-criações desnecessárias |

**Atualização imutável do estado**: o React detecta mudanças por referência. Nunca mute o estado diretamente:

```tsx
// ❌ ERRADO — muta o array existente, React não detecta
todos.push(newTodo);

// ✅ CORRETO — cria novo array, React detecta a mudança
setTodos(prev => [newTodo, ...prev]);

// ✅ CORRETO — substitui apenas o item alterado
setTodos(prev => prev.map(t => t.id === updated.id ? updated : t));

// ✅ CORRETO — remove um item
setTodos(prev => prev.filter(t => t.id !== id));
```

---

#### `src/components/TodoForm.tsx` — O formulário

```tsx
const TodoForm = ({ onSubmit, onCancel, initialData, isLoading }) => {
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (initialData) setTitle(initialData.title); // modo edição: preenche o form
  }, [initialData]);

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} />
    </form>
  );
};
```

**Controlled Component** (componente controlado): o React controla o valor do `<input>` via estado. O valor exibido no input vem de `value={title}` (estado), e cada digitação chama `onChange` que atualiza o estado com `setTitle`. O React é a **única fonte da verdade** dos dados do formulário.

O mesmo componente serve para **criar** (sem `initialData`) e **editar** (com `initialData`). O `useEffect` detecta quando `initialData` chega e preenche os campos automaticamente.

---

#### `src/components/TodoList.tsx` — A lista

```tsx
const TodoList = ({ todos, onToggle, onEdit, onDelete }) => {
  const pending = todos.filter(t => !t.completed);
  const completed = todos.filter(t => t.completed);

  return (
    <div>
      {pending.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} ... />
      ))}
    </div>
  );
};
```

**Renderização de listas**: o `.map()` transforma cada item do array em um elemento JSX. A prop `key` é obrigatória e deve ser única — o React a usa para identificar qual item mudou, foi adicionado ou removido na hora de re-renderizar.

**Por que `key={todo.id}` e não `key={index}`?** O índice do array muda quando itens são adicionados ou removidos do meio, causando bugs visuais. O ID do banco é estável e nunca muda.

---

#### `src/components/TodoItem.tsx` — O card de uma tarefa

```tsx
const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => (
  <div className={`todo-item${todo.completed ? ' completed' : ''}`}>
    <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
    <span>{todo.title}</span>
    <button onClick={() => onEdit(todo)}>✏️</button>
    <button onClick={() => onDelete(todo.id)}>🗑️</button>
  </div>
);
```

Este é um **componente de apresentação** (presentational/dumb component):
- ✅ Exibe dados recebidos via props
- ✅ Notifica o pai sobre eventos via callbacks (`onToggle`, `onEdit`, `onDelete`)
- ❌ Não tem lógica de negócio
- ❌ Não chama a API diretamente

Essa separação torna o componente simples, fácil de entender e reutilizável.

---

#### `vite.config.ts` — O proxy de desenvolvimento

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8090',
        changeOrigin: true,
      },
    },
  },
})
```

O **proxy** redireciona requisições do front-end para o back-end durante o desenvolvimento:

```
Browser → localhost:5173/api/todos
              ↓ (proxy Vite)
         localhost:8090/api/todos (back-end)
```

Do ponto de vista do browser, tudo vem de `localhost:5173` — sem problemas de CORS. Em produção, esse proxy é substituído por configuração do servidor web (Nginx, etc.).

---

## 7. O fluxo completo de uma requisição

Vamos acompanhar o que acontece quando o usuário **cria uma nova tarefa**:

```
1. Usuário preenche o formulário e clica em "Criar Tarefa"
   └── TodoForm chama props.onSubmit({ title: "...", description: "..." })

2. App.handleSubmit() é chamado
   └── Chama todoService.create(data)

3. todoService.create() envia a requisição HTTP
   └── POST http://localhost:5173/api/todos
       Body: { "title": "...", "description": "..." }

4. Vite intercepta e encaminha via proxy
   └── POST http://localhost:8090/api/todos

5. Spring Boot recebe a requisição
   └── TodoController.create() é chamado
       └── @Valid valida o TodoRequest (título não pode ser vazio)
       └── Chama todoService.create(request)

6. TodoService processa
   └── Cria entidade Todo com Builder
   └── Chama todoRepository.save(todo)

7. TodoRepository persiste no H2
   └── Hibernate executa: INSERT INTO todos (title, description, ...) VALUES (...)
   └── H2 gera o ID auto-incrementado

8. A resposta sobe de volta
   └── Repository → Service → Controller
   └── Service converte Todo (entidade) → TodoResponse (DTO)
   └── Controller retorna ResponseEntity com status 201 Created

9. A resposta HTTP chega ao front-end
   └── todoService recebe: { id: 5, title: "...", createdAt: "..." }
   └── App atualiza o estado: setTodos(prev => [novaTarefa, ...prev])

10. React re-renderiza
    └── TodoList recebe a nova lista via props
    └── A nova tarefa aparece no topo da lista, sem recarregar a página
```

---

## 8. Referência rápida da API

Você pode testar a API com qualquer ferramenta HTTP (curl, Postman, Insomnia):

```bash
# Listar todas as tarefas
curl http://localhost:8090/api/todos

# Buscar por ID
curl http://localhost:8090/api/todos/1

# Criar nova tarefa
curl -X POST http://localhost:8090/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Minha tarefa","description":"Detalhes"}'

# Atualizar tarefa
curl -X PUT http://localhost:8090/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"Título atualizado","completed":false}'

# Alternar status (concluída/pendente)
curl -X PATCH http://localhost:8090/api/todos/1/toggle

# Excluir tarefa
curl -X DELETE http://localhost:8090/api/todos/1
```

---

*Projeto criado com fins educacionais. Construído com Spring Boot 3.2 + React 18 + TypeScript.*
