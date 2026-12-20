pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'devops-frontend'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies and Test') {
            steps {
                sh 'npm ci --include=dev'
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_TOKEN')]) {
                    script {
                        env.IMAGE_TAG = "${DOCKER_USER}/${DOCKER_IMAGE}:${BUILD_NUMBER}"
                        sh 'docker build -t "$IMAGE_TAG" .'
                    }
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_TOKEN')]) {
                    sh 'echo "$DOCKER_TOKEN" | docker login -u "$DOCKER_USER" --password-stdin'
                    sh 'docker push "$IMAGE_TAG"'
                    sh 'docker logout'
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f react-frontend || true'
                sh 'docker run -d --name react-frontend -p 8083:80 "$IMAGE_TAG"'
            }
        }
    }

    post {
        always {
            junit allowEmptyResults: true, testResults: 'junit.xml'
        }
    }
}
