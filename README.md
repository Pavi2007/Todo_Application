# Todo API with JWT Authentication

A simple REST API built using **Spring Boot** that allows users to register, log in, and manage todo tasks securely using JWT authentication.

## Features

- User Registration
- User Login
- JWT Authentication
- Create Todo
- View Todos
- Update Todo
- Delete Todo
- MySQL Database

## Technologies Used

- Java 17
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT
- MySQL
- Maven
- Lombok

## API Endpoints

### Authentication
- `POST /auth/register`
- `POST /auth/login`

### Todo
- `GET /api/v1/todo`
- `GET /api/v1/todo/{id}`
- `POST /api/v1/todo/create`
- `PUT /api/v1/todo`
- `DELETE /api/v1/todo/{id}`

## How to Run

1. Clone the repository.
2. Configure MySQL in `application.properties`.
3. Run the project using IntelliJ IDEA or:

```bash
mvn spring-boot:run
```

4. Use Postman to test the APIs.

