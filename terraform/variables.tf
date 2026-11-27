# ============================================
# Terraform - Variables
# File: terraform/variables.tf
# ============================================

variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "ap-south-1"   # Mumbai — closest to India
}

variable "instance_type" {
  description = "EC2 instance type"
  type        = string
  default     = "t3.small"     # 2 vCPU, 2 GB RAM — good for this stack
}

variable "public_key_path" {
  description = "Path to your SSH public key file"
  type        = string
  default     = "~/.ssh/krush-ai-key.pub"
}
