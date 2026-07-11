# Terraform Infrastructure For Azure AKS

This folder contains an Azure infrastructure example for the project.

It creates:

- Azure Resource Group
- Azure Container Registry
- Azure Kubernetes Service cluster
- AKS permission to pull images from ACR

## Usage

```bash
terraform init
terraform plan -var-file="dev.tfvars"
terraform apply -var-file="dev.tfvars"
```

## Important

This creates paid Azure resources. Destroy them when you are done:

```bash
terraform destroy -var-file="dev.tfvars"
```

The GitHub Actions pipeline can also create the same kind of Azure resources
automatically when you provide the `AZURE_CREDENTIALS` secret.
