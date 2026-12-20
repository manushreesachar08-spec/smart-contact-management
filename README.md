# Smart Contact Management System with DevOps Automation

An Open-Ended DevOps Laboratory Project implementing a full-stack **Smart Contact Management System** (React + Tailwind CSS + Spring Boot + MySQL) integrated with **GitHub, Maven, Docker, Jenkins, Selenium Java, and SonarQube**.

---

## Project Structure

```text
smart-contact-management/
├── frontend/                  # React + Vite + Tailwind CSS SaaS Dashboard
├── backend/                   # Java 17 + Spring Boot 3 + MySQL REST API
├── selenium-tests/            # Selenium Java + TestNG automated UI tests
├── Jenkinsfile                # Declarative 8-stage CI/CD pipeline
├── docker-compose.yml         # MySQL + Backend + Frontend orchestration
├── sonar-project.properties   # SonarQube static analysis configuration
├── .gitignore
└── README.md
```

---

## Quick Start with Docker (Windows)

### Prerequisites
- [Docker Desktop for Windows](https://www.docker.com/products/docker-desktop/) (running)

### Run the Entire Stack
Open PowerShell in `smart-contact-management/` and run:

```powershell
docker compose up --build
```

- **Frontend Dashboard**: `http://localhost:3000`
- **Backend REST API**: `http://localhost:8080/api/contacts`
- **MySQL Database**: `localhost:3306` (`contact_db`)

To stop the stack:
```powershell
docker compose down
```

---

## Local Development Setup (Windows)

### 1. Backend (Spring Boot + Maven)
- Requires **Java 17+**, **Maven 3.9+**, and **MySQL 8.0**.
- Create database `contact_db` in MySQL (or let Docker run MySQL).
- Run:
```powershell
cd backend
mvn clean test
mvn spring-boot:run
```

### 2. Frontend (React + Tailwind CSS)
- Requires **Node.js 18+**.
```powershell
cd frontend
npm install
npm run dev
```

### 3. Selenium Functional Tests
- Requires **Google Chrome** installed.
- Ensure the application is running at `http://localhost:3000`.
```powershell
cd selenium-tests
mvn test -Dapp.url=http://localhost:3000
```
Test reports are generated in `selenium-tests/target/surefire-reports/`.

---

## DevOps Tool Integrations

1. **GitHub**: Source code management and webhook trigger for Jenkins.
2. **Maven**: Dependency management, compilation, JUnit testing, and packaging (`backend/pom.xml`, `selenium-tests/pom.xml`).
3. **Docker**: Multi-stage containerization for Backend (`backend/Dockerfile`), Frontend (`frontend/Dockerfile`), and MySQL (`docker-compose.yml`).
4. **Jenkins**: Declarative `Jenkinsfile` executing GitHub Checkout → Maven Build → Unit Testing → SonarQube Analysis → Docker Image Build → Docker Image Verification → Application Deployment → Selenium Functional Tests.
5. **SonarQube**: Static code analysis configured via `sonar-project.properties` and Maven `sonar:sonar` goal.
6. **Selenium Java**: Automated end-to-end browser testing for dashboard loading, adding, searching, editing, deleting contacts, and form validation.

### Jenkins Credentials Required
Configure these in **Manage Jenkins → Credentials**:
- `docker-hub-credentials` (Username with password)
- `sonarqube-token` (Secret text)
- `mysql-db-credentials` (Username with password)
