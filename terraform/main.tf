# ============================================
# Terraform - Main Configuration
# File: terraform/main.tf
# ============================================

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

# ─── Data: Latest Ubuntu 22.04 AMI ───────────────────────────────────────────
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }
}

# ─── Security Group ───────────────────────────────────────────────────────────
resource "aws_security_group" "krush_sg" {
  name        = "krush-ai-sg"
  description = "Security group for KRUSH_AI server"

  ingress {
    description = "SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "HTTPS"
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "Backend API"
    from_port   = 5000
    to_port     = 5000
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name    = "krush-ai-sg"
    Project = "KRUSH_AI"
  }
}

# ─── Key Pair ─────────────────────────────────────────────────────────────────
resource "aws_key_pair" "krush_key" {
  key_name   = "krush-ai-key"
  public_key = file(var.public_key_path)

  tags = {
    Name    = "krush-ai-key"
    Project = "KRUSH_AI"
  }
}

# ─── EC2 Instance ─────────────────────────────────────────────────────────────
resource "aws_instance" "krush_server" {
  ami                         = data.aws_ami.ubuntu.id
  instance_type               = var.instance_type
  key_name                    = aws_key_pair.krush_key.key_name
  vpc_security_group_ids      = [aws_security_group.krush_sg.id]
  associate_public_ip_address = true

  root_block_device {
    volume_size           = 20
    volume_type           = "gp3"
    delete_on_termination = true
  }

  tags = {
    Name        = "krush-ai-server"
    Project     = "KRUSH_AI"
    Environment = "production"
  }
}

# ─── Elastic IP ───────────────────────────────────────────────────────────────
resource "aws_eip" "krush_eip" {
  instance = aws_instance.krush_server.id
  domain   = "vpc"

  tags = {
    Name    = "krush-ai-eip"
    Project = "KRUSH_AI"
  }
}

# ─── Generate Ansible Inventory ───────────────────────────────────────────────
resource "local_file" "ansible_inventory" {
  content = templatefile("${path.module}/inventory.tmpl", {
    public_ip = aws_eip.krush_eip.public_ip
  })
  filename = "${path.module}/../ansible/inventory.ini"
}
