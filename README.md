# 🚀 TaskFlow - Application de Gestion de Tâches

Application Full-Stack moderne avec architecture microservices, développée avec React, Node.js, PostgreSQL, Redis, et déployable sur Kubernetes.

![TaskFlow](https://img.shields.io/badge/Status-Production%20Ready-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Stack Technologique

### Frontend
- **React 18** - Interface utilisateur moderne
- **Redux Toolkit** - Gestion d'état
- **Material-UI** - Composants UI
- **React Router** - Navigation
- **Axios** - Client HTTP

### Backend
- **Node.js** + **Express** - API REST
- **PostgreSQL** - Base de données relationnelle
- **Redis** - Cache et sessions
- **JWT** - Authentification
- **Joi** - Validation des données

### DevOps
- **Docker** + **Docker Compose** - Containerisation
- **Kubernetes** - Orchestration
- **Prometheus** - Monitoring
- **Grafana** - Visualisation
- **GitHub Actions** - CI/CD

## 🏗️ Architecture
```
taskflow/
├── frontend/              # Application React
├── backend/
│   ├── tasks-service/    # Microservice de gestion des tâches
│   └── api-gateway/      # API Gateway + Auth
├── kubernetes/           # Manifests K8s
├── monitoring/           # Config Prometheus/Grafana
└── docker-compose.yml    # Configuration Docker
```

## 🚀 Démarrage Rapide

### Prérequis

- **Docker Desktop** ou **Docker Engine** (20.10+)
- **Docker Compose** (2.0+)
- **Node.js** 18+ (pour développement local)
- **PostgreSQL** 15+ (optionnel, inclus dans Docker)

### Installation avec Docker (Recommandé)
```bash
# 1. Cloner le repository
git clone https://github.com/VOTRE_USERNAME/taskflow.git
cd taskflow

# 2. Démarrer tous les services
docker-compose up -d

# 3. Attendre que les services démarrent (20 secondes)
sleep 20

# 4. Vérifier le statut
docker-compose ps
```

### Accès à l'application

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost | Interface utilisateur |
| **API Gateway** | http://localhost:3000 | API principale |
| **Tasks Service** | http://localhost:3001 | Microservice Tasks |
| **Prometheus** | http://localhost:9090 | Métriques |
| **Grafana** | http://localhost:3002 | Dashboards (admin/admin) |

## �� Tests

### Test Backend (API)
```bash
# Créer un compte
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'

# Se connecter
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'

# Récupérer le token et créer une tâche
TOKEN="votre_token_ici"
curl -X POST http://localhost:3001/api/tasks \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Ma première tâche",
    "description": "Test",
    "status": "todo",
    "priority": "high"
  }'
```

### Test Frontend

1. Ouvrez http://localhost dans votre navigateur
2. Cliquez sur **"S'inscrire"**
3. Créez un compte
4. Connectez-vous
5. Créez des tâches !

## 🐳 Commandes Docker
```bash
# Démarrer
docker-compose up -d

# Arrêter
docker-compose down

# Voir les logs
docker-compose logs -f

# Voir les logs d'un service spécifique
docker-compose logs -f api-gateway

# Rebuild
docker-compose build

# Rebuild sans cache
docker-compose build --no-cache

# Redémarrer un service
docker-compose restart api-gateway
```

## ☸️ Déploiement Kubernetes

### Prérequis K8s

- **kubectl** installé
- **Minikube** (pour test local) ou cluster K8s

### Déployer sur Kubernetes
```bash
# 1. Démarrer Minikube (si test local)
minikube start

# 2. Charger les images Docker dans Minikube
eval $(minikube docker-env)
docker-compose build

# 3. Créer le namespace
kubectl apply -f kubernetes/namespace.yaml

# 4. Déployer les services
kubectl apply -f kubernetes/deployments/

# 5. Vérifier le déploiement
kubectl get pods -n taskflow
kubectl get services -n taskflow

# 6. Accéder au frontend
minikube service frontend -n taskflow
```

## 🔧 Développement Local

### Backend
```bash
cd backend/tasks-service

# Installer les dépendances
npm install

# Créer le fichier .env
cp .env.example .env
# Éditer .env avec vos configurations

# Démarrer en mode dev
npm run dev
```

### Frontend
```bash
cd frontend

# Installer les dépendances
npm install

# Démarrer en mode dev
npm start
```

## 📊 Monitoring

### Prometheus

Accédez à http://localhost:9090

Requêtes utiles :
- `up` - État des services
- `http_requests_total` - Nombre de requêtes

### Grafana

1. Accédez à http://localhost:3002
2. Login : **admin** / **admin**
3. Ajoutez Prometheus comme Data Source :
   - Type : Prometheus
   - URL : http://prometheus:9090
4. Créez vos dashboards !

## 🔒 Sécurité

- ✅ Authentification JWT
- ✅ Mots de passe hashés avec bcrypt
- ✅ Validation des données avec Joi
- ✅ Rate limiting sur l'API Gateway
- ✅ CORS configuré
- ⚠️ En production, changez les secrets dans `.env`

## 🚀 CI/CD

GitHub Actions est configuré pour :
- ✅ Tests automatiques sur chaque push
- ✅ Build des images Docker
- ✅ Déploiement automatique (à configurer)

## 📝 Variables d'Environnement

### Backend (Tasks Service)
```env
PORT=3001
DB_HOST=postgres
DB_PORT=5432
DB_NAME=taskflow
DB_USER=postgres
DB_PASSWORD=postgres
REDIS_HOST=redis
REDIS_PORT=6379
JWT_SECRET=votre-secret-key
```

### API Gateway
```env
PORT=3000
TASKS_SERVICE_URL=http://tasks-service:3001
JWT_SECRET=votre-secret-key
```

### Frontend
```env
REACT_APP_API_URL=http://localhost:3000/api
```

## 🤝 Contribution

1. Fork le projet
2. Créez une branche (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 License

MIT License - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 👨‍💻 Auteur

Aouf Nermine

## 🙏 Remerciements

- [React](https://reactjs.org/)
- [Node.js](https://nodejs.org/)
- [Docker](https://www.docker.com/)
- [Kubernetes](https://kubernetes.io/)

---

**⭐ Si ce projet vous a aidé, n'oubliez pas de lui donner une étoile !**
