
# PolyglotMesh – GraalVM Multi-Language Runtime Sandbox

**A Multi-Language Code Execution Platform Powered by GraalVM, Spring Boot, and React**

![Java](https://img.shields.io/badge/Java-17%2B-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen)
![GraalVM](https://img.shields.io/badge/GraalVM-Polyglot-blue)
![Python](https://img.shields.io/badge/Language-Python-yellow)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![MySQL](https://img.shields.io/badge/Database-MySQL-blue)
![Status](https://img.shields.io/badge/Project-In%20Development-orange)

---

## 1. Project Overview

PolyglotMesh is a multi-language runtime execution platform designed to execute programs written in different programming languages within a unified application environment.

The platform uses **GraalVM Polyglot API** to execute guest languages such as Python and JavaScript from a Java-based backend.

Instead of maintaining separate execution environments for every programming language, PolyglotMesh aims to provide a common execution interface that allows users to select a programming language, write code, execute it, and view the results.

The backend is developed using Java and Spring Boot, while the frontend uses React, Vite, and Monaco Editor to provide an interactive coding environment.

The project also focuses on execution validation, resource management, sandbox security, and scalable architecture.

### Main Objectives

- Support multiple programming languages.
- Execute guest-language code through GraalVM.
- Provide REST APIs for code execution.
- Offer an interactive browser-based code editor.
- Capture program output and execution errors.
- Introduce execution restrictions and sandbox security.
- Provide a foundation for adding more programming languages.

---

## 2. Problem Statement

Developers commonly use separate tools and runtime environments for different programming languages.

For example:

- Python requires a Python interpreter.
- JavaScript requires a JavaScript runtime.
- Java requires a JVM.
- Other languages require their respective execution environments.

Managing multiple execution environments increases system complexity and makes integration more difficult.

PolyglotMesh addresses this challenge by using GraalVM's Polyglot capabilities to execute supported guest languages through a Java-based application.

The platform aims to provide a common interface for multi-language execution while maintaining controlled access to system resources.

---

## 3. Key Features

### 3.1 Multi-Language Execution

- Python code execution through GraalPy.
- JavaScript code execution through GraalJS.
- Common execution service for language selection.
- Extensible architecture for additional programming languages.

### 3.2 Backend API

- RESTful API architecture using Spring Boot.
- Structured JSON requests and responses.
- Input validation.
- Centralized execution service.
- Error handling and response management.

### 3.3 Interactive Code Editor

Planned frontend capabilities:

- Monaco Editor integration.
- Programming language selection.
- Syntax highlighting.
- Code execution button.
- Output console.
- Error display.
- Execution status indicators.

### 3.4 Sandbox and Security

Planned security capabilities:

- Restricted guest-language host access.
- Input validation.
- Execution time limits.
- Resource consumption limits.
- Controlled filesystem access.
- OS/container-level isolation.

**Security Note:** GraalVM Context restrictions alone do not provide complete operating-system-level isolation. Production execution of untrusted code requires additional sandboxing and resource-control mechanisms.

### 3.5 Database Integration

Planned database functionality:

- MySQL integration.
- Execution history.
- User execution records.
- Language and execution metadata.
- Execution result tracking.

---

## 4. Technology Stack

| Category | Technologies |
|---|---|
| Backend Language | Java 17+ |
| Backend Framework | Spring Boot 3 |
| Runtime Engine | GraalVM |
| Polyglot API | GraalVM Polyglot API |
| Python Runtime | GraalPy |
| JavaScript Runtime | GraalJS |
| Frontend | React.js |
| Frontend Build Tool | Vite |
| Code Editor | Monaco Editor |
| Database | MySQL |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git and GitHub |
| Containerization | Docker |
| Testing | JUnit 5, Spring Boot Test |

**Compatibility:** GraalVM Polyglot API and language runtime dependencies must use compatible versions. Select a GraalVM distribution and JDK version supported by the chosen runtime release. The development environment should be configured consistently across team members.

---

## 5. System Architecture

The application follows a modular client-server architecture.

```text
                 USER
                   |
                   v
          REACT FRONTEND
                   |
                   v
            MONACO EDITOR
                   |
                   v
             REST API
                   |
                   v
          SPRING BOOT BACKEND
                   |
                   v
          EXECUTION CONTROLLER
                   |
                   v
           EXECUTION SERVICE
                   |
             LANGUAGE ROUTER
              /          \
             /            \
            v              v
      PYTHON ENGINE    JAVASCRIPT ENGINE
            |              |
            v              v
          GRAALPY         GRAALJS
            |              |
            v              v
       EXECUTION OUTPUT / ERRORS
                   |
                   v
            JSON RESPONSE
                   |
                   v
             REACT UI
                   |
                   v
             OUTPUT PANEL
```

### Architecture Explanation

**Frontend Layer**

The React application provides the user interface. Monaco Editor allows users to write code and select a programming language.

**Controller Layer**

Spring Boot controllers receive HTTP requests and validate incoming request data.

**Service Layer**

The execution service identifies the requested language and delegates execution to the appropriate language-specific service.

**Runtime Layer**

GraalVM Polyglot API creates execution contexts and evaluates guest-language code.

**Database Layer**

MySQL will be integrated for persistent execution history and related application data.

---

## 6. Repository Structure

```text
PolyglotMesh-GraalVM-Multi-Language-Runtime-Sandbox/
│
├── backend/
│   ├── pom.xml
│   │
│   └── src/
│       ├── main/
│       │   ├── java/
│       │   │   └── com/polyglotmesh/
│       │   │       │
│       │   │       ├── PolyglotMeshApplication.java
│       │   │       │
│       │   │       ├── controller/
│       │   │       │   └── ExecutionController.java
│       │   │       │
│       │   │       ├── dto/
│       │   │       │   ├── ExecutionRequest.java
│       │   │       │   └── ExecutionResponse.java
│       │   │       │
│       │   │       ├── engine/
│       │   │       │   ├── PythonExecutionService.java
│       │   │       │   └── JavaScriptExecutionService.java
│       │   │       │
│       │   │       └── service/
│       │   │           └── ExecutionService.java
│       │   │
│       │   └── resources/
│       │       └── application.yml
│       │
│       └── test/
│           └── java/
│               └── com/polyglotmesh/
│
├── frontend/
│   └── (React + Vite application)
│
├── docs/
│   ├── architecture/
│   ├── api/
│   └── development/
│
├── .gitignore
└── README.md
```

*Note: This structure represents the target organization. Files and modules will be added incrementally as implementation progresses.*

---

# 7. Development Progress – First Two Weeks

## Week 1 – Backend Foundation and Python Execution

### Objective

Establish the Spring Boot backend and integrate GraalVM Polyglot API for initial Python execution.

### Tasks Completed / Initiated

**1. Backend Project Setup**

- Created the Maven-based Spring Boot project.
- Configured Java development environment.
- Established the backend package structure.
- Added REST API and validation dependencies.

**2. GraalVM Integration**

- Identified GraalVM Polyglot API as the core execution interface.
- Added the GraalVM language runtime dependency configuration.
- Prepared GraalPy integration.

**3. Python Execution Service**

Created a dedicated service responsible for:

- Creating a Python execution context.
- Evaluating Python code.
- Capturing standard output.
- Capturing runtime errors.
- Closing the execution context after use.

**4. REST API Development**

Designed an initial Python execution endpoint:

```http
POST /api/execution/python
```

**5. Request and Response Handling**

Created DTO classes to handle execution requests and responses.

### Week 1 Deliverables

- Spring Boot backend starter.
- Maven dependency configuration.
- Python execution service.
- Initial REST controller.
- Request and response DTOs.
- Basic execution test.

---

## Week 2 – Multi-Language Execution Architecture

### Objective

Extend the initial Python execution architecture to support multiple guest languages through a common execution interface.

### Planned / In-Progress Tasks

**1. JavaScript Runtime Integration**

- Add GraalJS runtime dependency.
- Create JavaScriptExecutionService.
- Execute JavaScript code through GraalVM Polyglot Context.
- Capture JavaScript output and errors.

**2. Common Execution Service**

Develop a centralized service to identify the requested programming language.

Example:

```java
switch (language) {

    case "python":
        return pythonService.execute(code);

    case "javascript":
        return javaScriptService.execute(code);

    default:
        throw new IllegalArgumentException(
            "Unsupported language"
        );
}
```

**3. Common Execution API**

Introduce a unified endpoint:

```http
POST /api/execution/run
```

The API will accept both programming language and source code.

**4. Input Validation**

- Validate language selection.
- Reject empty code.
- Handle unsupported languages.
- Return structured execution errors.

**5. API Testing**

Test the common endpoint using Postman with Python and JavaScript programs.

### Week 2 Deliverables

- GraalJS integration.
- Python and JavaScript execution services.
- Common execution service.
- Unified REST API.
- Language-based routing.
- API validation and error handling.
- Initial integration tests.

*Implementation status should be updated as each task is actually completed and tested.*

---

# 8. Backend API Documentation

## 8.1 Python Execution API – Initial Endpoint

**Endpoint**

```http
POST /api/execution/python
```

**Request Body**

```json
{
  "code": "print('Hello from Python')"
}
```

**Expected Response**

```json
{
  "success": true,
  "output": "Hello from Python\n",
  "error": null
}
```

## 8.2 Common Code Execution API

**Endpoint**

```http
POST /api/execution/run
```

**Request Body – Python**

```json
{
  "language": "python",
  "code": "print('Hello from Python')\nprint(10 + 20)"
}
```

**Expected Response**

```json
{
  "success": true,
  "output": "Hello from Python\n30\n",
  "error": null
}
```

**Request Body – JavaScript**

```json
{
  "language": "javascript",
  "code": "print('Hello from JavaScript');"
}
```

**Expected Response**

```json
{
  "success": true,
  "output": "Hello from JavaScript\n",
  "error": null
}
```

These are expected API examples. They should be considered verified only after successful execution against the running backend.

### Response Fields

| Field | Description |
|---|---|
| success | Indicates whether execution succeeded |
| output | Captured program output |
| error | Error details if execution fails |

---

# 9. Local Development Setup

## Prerequisites

Install the following tools:

1. Java Development Kit (17+; use a GraalVM-supported JDK/runtime combination).
2. Apache Maven or Maven Wrapper.
3. IntelliJ IDEA / VS Code / Spring Tool Suite.
4. Node.js and npm.
5. Git.
6. Postman.
7. MySQL (for the database integration phase).

Check installed versions:

```powershell
java -version
git --version
node -v
npm -v
```

## 9.1 Clone the Repository

```powershell
git clone https://github.com/Durga-Nishad/PolyglotMesh-GraalVM-Multi-Language-Runtime-Sandbox.git
```

Navigate to the repository:

```powershell
cd PolyglotMesh-GraalVM-Multi-Language-Runtime-Sandbox
```

## 9.2 Switch to the Development Branch

```powershell
git fetch origin
git switch feature/durga-integration
git pull origin feature/durga-integration
```

Use the branch assigned to your team role if it has a different name.

## 9.3 Run the Backend

Navigate to backend:

```powershell
cd backend
```

Build the application:

```powershell
.\mvnw.cmd clean install
```

Run tests:

```powershell
.\mvnw.cmd test
```

Start Spring Boot:

```powershell
.\mvnw.cmd spring-boot:run
```

Default backend URL:

```text
http://localhost:8080
```

---

# 10. Testing Strategy

Testing is performed at multiple levels.

### Unit Testing

JUnit tests are used to verify individual language execution services.

Examples:

- Python execution.
- JavaScript execution.
- Empty input handling.
- Syntax error handling.

### API Testing

Postman is used to test REST endpoints.

Test cases include:

| Test Case | Expected Result |
|---|---|
| Valid Python code | Successful execution |
| Valid JavaScript code | Successful execution |
| Empty source code | Validation error |
| Unsupported language | HTTP 400 |
| Invalid Python syntax | Execution error |
| Invalid JavaScript syntax | Execution error |

### Integration Testing

Integration testing verifies communication between:

- REST Controller.
- Execution Service.
- Language-specific execution engines.
- GraalVM runtime.

---

# 11. Security Considerations

Executing user-submitted code introduces security risks.

PolyglotMesh is designed with security as an important part of its architecture.

### Security Measures to Implement

- Restrict host application access.
- Validate execution requests.
- Apply execution timeouts.
- Limit memory and CPU consumption.
- Restrict filesystem access.
- Restrict network access.
- Isolate execution processes.
- Use container-level or OS-level sandboxing.
- Avoid exposing sensitive environment variables.
- Prevent unauthorized access to execution endpoints.

### Important Security Limitation

The following configuration:

```java
Context.newBuilder("python")
    .allowAllAccess(false)
    .build();
```

restricts broad host access, but does not guarantee complete isolation.

It does not independently prevent:

- Infinite loops.
- Excessive memory allocation.
- CPU exhaustion.
- All filesystem or process-level risks.
- Denial-of-service attacks.

Production deployment must use appropriate resource limits and external isolation mechanisms.

---

# 12. Team Responsibilities

The project is being developed collaboratively.

| Team Member | Responsibility |
|---|---|
| Durga Nishad | API, Database and Integration Lead |
| Soma-Kethan | Polyglot Engine and GraalVM Integration |
| Mala | Sandbox Security and Backend Validation |
| Gowtami | React Frontend and User Interface |

### Integration Responsibilities

The integration process includes:

- Maintaining API request/response contracts.
- Coordinating backend and frontend development.
- Managing feature branches.
- Reviewing integration changes.
- Testing API communication.
- Maintaining project documentation.

---

# 13. Git Workflow

The project follows a feature-branch development workflow.

Create or switch to your feature branch:

```powershell
git switch feature/durga-integration
```

Check changes:

```powershell
git status
```

Stage changes:

```powershell
git add .
```

Commit:

```powershell
git commit -m "Add multi-language execution backend"
```

Push:

```powershell
git push origin feature/durga-integration
```

Create a Pull Request before merging changes into the main branch.

Avoid directly pushing unreviewed changes to `main`.

---

# 14. Future Development Roadmap

The following features are planned for upcoming development phases.

### Phase 1 – Backend Foundation

- Spring Boot backend.
- GraalVM Polyglot integration.
- Python execution.
- REST API development.

### Phase 2 – Multi-Language Support

- JavaScript execution.
- Common execution engine.
- Language routing.
- Standardized execution responses.

### Phase 3 – Frontend Integration

- React and Vite setup.
- Monaco Editor integration.
- Language selection.
- Code execution interface.
- Output and error console.

### Phase 4 – Database Integration

- MySQL database configuration.
- Execution history.
- User and execution metadata.
- Persistent execution records.

### Phase 5 – Sandbox Security

- Execution timeout management.
- Resource restrictions.
- OS/container-level isolation.
- Secure execution lifecycle.

### Phase 6 – Testing and Deployment

- Unit testing.
- Integration testing.
- Docker configuration.
- CI/CD pipeline.
- Deployment and documentation.

---

# 15. Expected Final Outcome

At completion, PolyglotMesh aims to provide:

- A unified multi-language code execution platform.
- Java-based backend integration with GraalVM.
- Python and JavaScript runtime support.
- An interactive Monaco-based coding environment.
- Common REST APIs for code execution.
- Structured execution output and error handling.
- Database-backed execution history.
- Secure and isolated execution architecture.
- A modular foundation for future language support.

---

# 16. References

- [GraalVM Official Documentation](https://www.graalvm.org/)
- [GraalVM Polyglot API](https://www.graalvm.org/latest/reference-manual/embed-languages/)
- [GraalPy Documentation](https://www.graalvm.org/python/)
- [Spring Boot Documentation](https://docs.spring.io/spring-boot/index.html)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [MySQL Documentation](https://dev.mysql.com/doc/)

---

## Project Status

**PolyglotMesh is currently under active development.**

The first two weeks focus on establishing the backend foundation, integrating GraalVM language runtimes, and developing the initial multi-language execution API.

Features described as planned or in progress are not necessarily implemented or production-ready.

**Developed collaboratively as a team project.**

Repository: [PolyglotMesh – GraalVM Multi-Language Runtime Sandbox](https://github.com/Durga-Nishad/PolyglotMesh-GraalVM-Multi-Language-Runtime-Sandbox)
