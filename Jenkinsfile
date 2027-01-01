pipeline {
    agent any

    environment {
        DOCKER_HOST = 'npipe:////./pipe/dockerDesktopLinuxEngine'
        // Same project name as your manual runs, so the same database volume is reused
        COMPOSE_PROJECT_NAME = 'dsa-diagnostic'
        ENV_FILE = credentials('dsa-env')
    }

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Test') {
            steps {
                dir('ai-service') {
                    bat 'npm test'
                }
            }
        }

        stage('Build images') {
            steps {
                bat 'copy /Y "%ENV_FILE%" .env'
                bat 'docker compose build'
            }
        }

        stage('Start containers') {
            steps {
                bat 'docker compose up -d --wait'
            }
        }

        stage('Check frontend') {
            steps {
                bat 'curl --fail --silent --show-error --output NUL http://localhost:8081'
            }
        }
    }

    post {
        always {
            // Show container status, then remove the copied secrets from the workspace
            bat returnStatus: true, script: 'docker compose ps -a'
            bat returnStatus: true, script: 'if exist .env del /F /Q .env'
        }
    }
}
