# Azure Credentials For GitHub Actions

The project needs one GitHub repository secret:

```text
AZURE_CREDENTIALS
```

This secret lets GitHub Actions log in to Azure, create or reuse Azure resources, push the Docker image to Azure Container Registry, and deploy to AKS.

## What You Need First

- An Azure account
- An active Azure subscription
- Permission to create service principals and assign roles
- Azure CLI installed locally, or Azure Cloud Shell in the Azure Portal

## Easiest Method: Azure Cloud Shell

1. Open the Azure Portal:

```text
https://portal.azure.com
```

2. Click the Cloud Shell icon in the top bar.
3. Choose Bash.
4. Run:

```bash
az account show --query id --output tsv
```

5. Copy the subscription ID.
6. Create the service principal:

```bash
SUBSCRIPTION_ID="<paste-your-subscription-id>"

az ad sp create-for-rbac \
  --name "healthtrack-github-actions" \
  --role Owner \
  --scopes "/subscriptions/$SUBSCRIPTION_ID" \
  --json-auth
```

7. Copy the full JSON output. It will look like:

```json
{
  "clientId": "00000000-0000-0000-0000-000000000000",
  "clientSecret": "your-generated-secret",
  "subscriptionId": "00000000-0000-0000-0000-000000000000",
  "tenantId": "00000000-0000-0000-0000-000000000000"
}
```

## Add It To GitHub

1. Open your GitHub repository.
2. Go to **Settings**.
3. Go to **Secrets and variables**.
4. Click **Actions**.
5. Click **New repository secret**.
6. Name:

```text
AZURE_CREDENTIALS
```

7. Paste the full JSON as the value.
8. Save it.

Now pushing to the `main` branch will run the security checks and deploy to Azure Kubernetes Service.

The `Owner` role is used here because the pipeline creates Azure resources and attaches AKS to ACR, which requires permission to create role assignments. For a real company project, you would usually replace this with a narrower custom role after the demo works.

## Where The Values Come From

- `clientId`: Azure service principal application/client ID
- `clientSecret`: Azure service principal password
- `subscriptionId`: Azure subscription ID
- `tenantId`: Microsoft Entra tenant ID

You do not manually create the JSON in GitHub by guessing these values. Let Azure CLI generate it, then paste it into the GitHub secret.

## Important Security Note

Do not commit this JSON to GitHub. Only store it as a GitHub Actions secret.
