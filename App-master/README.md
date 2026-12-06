# EmployeeHub – Employee Management System

A full-stack Employee Management System developed using React.js, Spring Boot and MySQL. EmployeeHub helps organizations manage employee information through a simple and user-friendly dashboard.

## Features

- Employee dashboard with summary statistics
- Add new employees
- View employee details
- Update employee information
- Delete employee records
- Search employees
- Filter employees by department
- Pagination
- Form validation
- Duplicate email and phone number checks

## Technology Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST APIs
- Maven

**Database**
- MySQL

**Development Tools**
- Visual Studio Code
- MySQL Workbench
- Git and GitHub

## Project Structure

```text
EmployeeHub/
├── react-frontend/
│   └── src/
│       ├── components/
│       ├── service/
│       ├── App.js
│       └── App.css
│
├── springboot-backend/
│   └── src/main/
│       ├── java/
│       └── resources/
│
├── .gitignore
└── README.md
```

## Database Configuration

1. Install and start MySQL.
2. Create a database:

```sql
CREATE DATABASE employeemanagement;
```

3. Configure your database credentials in `application.properties` using environment variables.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employeemanagement?useSSL=false
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/Shwethanjali-A/EmployeeHub-Employee-Management-System.git
```

### 2. Start the backend

Navigate to `springboot-backend` and configure your database environment variables.

Run:

```bash
./mvnw spring-boot:run
```

On Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Start the frontend

Navigate to `react-frontend` and run:

```bash
npm install
npm start
```

Frontend runs at:

`http://localhost:3000`

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Employee reports and analytics
- Automated testing

## Author

Developed as a full-stack development project using React.js, Spring Boot and MySQL.