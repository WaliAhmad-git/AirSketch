pipeline {
  agent any
  triggers { pollSCM('H/2 * * * *') }
  environment {
    DOCKERHUB = credentials('dockerhub')
    HOOK = credentials('azure-webhook')
    APP_HOST = 'airsketch-e9a6d2gqahh5crcf.denmarkeast-01.azurewebsites.net'
    IMAGE = "${DOCKERHUB_USR}/airsketch"
  }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Install Dependencies') { steps { sh 'docker build --target deps .' } }
    stage('Build') { steps { sh 'docker build --target deps -t airsketch-build .' } }
    stage('Test') { steps { sh 'docker build --target test .' } }
    stage('Docker Build') {
      steps { sh 'docker build --build-arg APP_VERSION=$GIT_COMMIT -t $IMAGE:latest -t $IMAGE:$GIT_COMMIT .' }
    }
    stage('Push') {
      steps {
        sh 'echo "$DOCKERHUB_PSW" | docker login -u "$DOCKERHUB_USR" --password-stdin'
        sh 'docker push $IMAGE:latest && docker push $IMAGE:$GIT_COMMIT'
      }
    }
    stage('Deploy') { steps { sh 'curl -fsS -X POST "$HOOK" -d ""' } }
    stage('Verify') {
      steps {
        sh 'for i in $(seq 30); do curl -fs https://$APP_HOST/health | grep -q $GIT_COMMIT && exit 0; sleep 10; done; exit 1'
      }
    }
  }
}
