# DevOps Final Project

Локальный запуск: `docker compose up -d --build`

Развёртывание: `ansible-playbook -i localhost, deploy.yml --ask-become-pass`

- App: http://localhost:3000
- Prometheus: http://localhost:9090/targets
- Grafana: http://localhost:3001
CI/CD: GitHub Actions
