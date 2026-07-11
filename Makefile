APP_NAME=healthtrack-web
IMAGE_TAG=local
NAMESPACE=healthtrack

.PHONY: help test build run compose-up compose-down k8s-apply k8s-delete

help:
	@echo "Available commands:"
	@echo "  make test        Run website checks"
	@echo "  make build       Build Docker image"
	@echo "  make run         Run Docker image locally"
	@echo "  make compose-up  Start app, Prometheus, and Grafana"
	@echo "  make k8s-apply   Deploy Kubernetes manifests"

test:
	cd app && npm test

build:
	docker build -t $(APP_NAME):$(IMAGE_TAG) ./app

run:
	docker run --rm -p 8000:80 $(APP_NAME):$(IMAGE_TAG)

compose-up:
	docker compose up --build

compose-down:
	docker compose down

k8s-apply:
	kubectl apply -k k8s

k8s-delete:
	kubectl delete -k k8s
