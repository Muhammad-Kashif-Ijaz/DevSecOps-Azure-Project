variable "location" {
  description = "Azure region to deploy into."
  type        = string
  default     = "eastus"
}

variable "project_name" {
  description = "Project name used for resource naming."
  type        = string
  default     = "healthtrack"
}

variable "environment" {
  description = "Environment name."
  type        = string
  default     = "dev"
}

variable "kubernetes_version" {
  description = "AKS Kubernetes version. Leave null to use Azure's default supported version."
  type        = string
  default     = null
}

variable "node_count" {
  description = "Number of AKS nodes."
  type        = number
  default     = 1
}

variable "node_vm_size" {
  description = "Azure VM size for AKS nodes. ELK needs more memory than a tiny demo node."
  type        = string
  default     = "Standard_D2as_v7"
}
