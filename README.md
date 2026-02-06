Developer Push → GitLab CI/CD → Docker Build → Container Registry 
→ Helm Chart Update → ArgoCD Sync → Kubernetes Deployment

 #####Project Structure
```
spring_boot_app/
├── backend/                    # Spring Boot application
│   ├── src/
│   ├── Dockerfile
│   └── pom.xml
├── frontend/                   # Next.js application
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── helm-charts/
│   ├── backend/               # Backend Helm chart
│   │   ├── Chart.yaml
│   │   ├── values.yaml
│   │   └── templates/
│   └── frontend/              # Frontend Helm chart
│       ├── Chart.yaml
│       ├── values.yaml
│       └── templates/
└── .gitlab-ci.yml             # CI/CD pipeline definition


#####**Application:**

- Backend: Spring Boot (Java)
- Frontend: Next.js (React)

**DevOps:**
- CI/CD: GitLab CI/CD
- Containerization: Docker
- Orchestration: Kubernetes (DigitalOcean)
- Package Manager: Helm
- GitOps: ArgoCD
- Ingress: NGINX Ingress Controller
- TLS: Cert-Manager + Let's Encrypt


#####GitOps Workflow

1. **Developer pushes code** to GitLab main branch
2. **GitLab CI/CD pipeline triggers**:
   - Builds application (Maven/npm)
   - Creates Docker image tagged with git commit SHA
   - Pushes image to GitLab Container Registry
   - Updates Helm chart `values.yaml` with new image tag
3. **ArgoCD detects change** in Git repository
4. **ArgoCD automatically syncs** and deploys to Kubernetes
5. **Zero-downtime deployment** with rolling update strategy
