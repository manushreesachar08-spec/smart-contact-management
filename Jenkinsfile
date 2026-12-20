pipeline {
    agent any

    tools {
        maven 'Maven-3.9'
        jdk 'JDK-17'
    }

    environment {
        DOCKER_REGISTRY_CREDS = credentials('docker-hub-credentials')
        SONAR_TOKEN           = credentials('sonarqube-token')
        DB_CREDENTIALS        = credentials('mysql-db-credentials')
        BACKEND_IMAGE         = 'smart-contact-backend'
        FRONTEND_IMAGE        = 'smart-contact-frontend'
        IMAGE_TAG             = "${env.BUILD_NUMBER}"
        SONAR_PROJECT_KEY     = 'smart-contact-management'
        APP_URL               = 'http://localhost:3000'
        API_URL               = 'http://localhost:8080/api/contacts'
    }

    options {
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('1. GitHub Checkout') {
            steps {
                echo 'Checking out source code from GitHub...'
                checkout scm
            }
        }

        stage('2. Maven Build') {
            steps {
                echo 'Building Spring Boot backend with Maven...'
                dir('backend') {
                    bat 'mvn clean compile -DskipTests'
                }
            }
        }

        stage('3. Unit Testing') {
            steps {
                echo 'Running JUnit unit tests...'
                dir('backend') {
                    bat 'mvn test'
                }
            }
            post {
                always {
                    junit allowEmptyResults: false, testResults: 'backend/target/surefire-reports/*.xml'
                }
            }
        }

        stage('4. SonarQube Analysis') {
            steps {
                echo 'Running SonarQube static code analysis...'
                withSonarQubeEnv('SonarQube-Server') {
                    dir('backend') {
                        bat """
                            mvn sonar:sonar ^
                            -Dsonar.projectKey=${SONAR_PROJECT_KEY} ^
                            -Dsonar.login=%SONAR_TOKEN%
                        """
                    }
                }
            }
        }

        stage('5. Docker Image Build') {
            steps {
                echo 'Building Backend and Frontend Docker images...'
                bat "docker build -t ${BACKEND_IMAGE}:${IMAGE_TAG} -t ${BACKEND_IMAGE}:latest ./backend"
                bat "docker build -t ${FRONTEND_IMAGE}:${IMAGE_TAG} -t ${FRONTEND_IMAGE}:latest ./frontend"
            }
        }

        stage('6. Docker Image Verification') {
            steps {
                echo 'Verifying Docker images...'
                bat "docker image inspect ${BACKEND_IMAGE}:${IMAGE_TAG}"
                bat "docker image inspect ${FRONTEND_IMAGE}:${IMAGE_TAG}"
                bat 'docker compose config'
            }
        }

        stage('7. Application Deployment') {
            steps {
                echo 'Deploying application stack via Docker Compose...'
                bat 'docker compose down --remove-orphans'
                bat 'docker compose up -d --build'
                echo "Application deployed at ${APP_URL}"
            }
        }

        stage('8. Selenium Functional Tests') {
            steps {
                echo 'Waiting for services to become healthy before running Selenium tests...'
                bat 'timeout /t 20 /nobreak'
                dir('selenium-tests') {
                    bat "mvn test -Dapp.url=${APP_URL}"
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'selenium-tests/target/surefire-reports/*.xml'
                    archiveArtifacts artifacts: 'selenium-tests/target/surefire-reports/**, selenium-tests/test-output/**', allowEmptyArchive: true
                }
            }
        }
    }

    post {
        success {
            echo 'Pipeline completed successfully! Archiving backend JAR artifact...'
            dir('backend') {
                bat 'mvn package -DskipTests'
            }
            archiveArtifacts artifacts: 'backend/target/*.jar', fingerprint: true
        }
        failure {
            echo 'Pipeline failed! Collecting container logs for diagnostics...'
            bat 'docker compose logs --tail=50'
        }
        always {
            echo 'Cleaning up dangling Docker images...'
            bat 'docker image prune -f'
        }
    }
}
