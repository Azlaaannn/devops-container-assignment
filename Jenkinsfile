pipeline {
    agent any

    environment {
        DOCKER_IMAGE = "devops-frontend"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies and Test') {
            steps {
                sh 'npm ci'
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                script {
                    env.IMAGE_TAG = "${DOCKERHUB_USR}/${DOCKER_IMAGE}:${BUILD_NUMBER}"
                    sh "docker build -t ${IMAGE_TAG} ."
                }
            }
        }

        stage('Push to Docker Hub') {
            steps {
                script {
                    docker.withRegistry('https://index.docker.io/v1/', 'dockerhub-creds') {
                        sh "docker push ${IMAGE_TAG}"
                    }
                }
            }
        }

        stage('Deploy') {
            steps {
                sh 'docker rm -f react-frontend || true'
                sh "docker run -d --name react-frontend -p 8083:80 ${IMAGE_TAG}"
            }
        }
    }
}
