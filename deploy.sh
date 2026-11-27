#!/usr/bin/env bash
# ============================================
# deploy.sh — Full deployment pipeline
# Usage:  bash deploy.sh
# ============================================

set -e

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║      KRUSH_AI — Full Deploy Pipeline      ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# ── STEP 1: Terraform ─────────────────────────────────────────────────────────
echo "▶ [1/3] Running Terraform to provision EC2..."
cd terraform

if [ ! -f "terraform.tfvars" ]; then
  echo "ERROR: terraform/terraform.tfvars not found."
  echo "       Copy terraform.tfvars.example → terraform.tfvars and fill in your values."
  exit 1
fi

terraform init -upgrade
terraform plan -out=tfplan
terraform apply tfplan

PUBLIC_IP=$(terraform output -raw public_ip)
echo "✅  EC2 provisioned. Public IP: $PUBLIC_IP"
cd ..

# ── STEP 2: Wait for SSH to be ready ─────────────────────────────────────────
echo ""
echo "▶ [2/3] Waiting for SSH to become available on $PUBLIC_IP..."
for i in $(seq 1 20); do
  if ssh -o StrictHostKeyChecking=no -o ConnectTimeout=5 -i ~/.ssh/krush-ai-key ubuntu@$PUBLIC_IP 'echo ok' 2>/dev/null; then
    echo "✅  SSH is ready."
    break
  fi
  echo "   Attempt $i/20 — retrying in 15s..."
  sleep 15
done

# ── STEP 3: Ansible ───────────────────────────────────────────────────────────
echo ""
echo "▶ [3/3] Running Ansible to configure server and deploy app..."

if [ ! -f "ansible/roles/app/files/backend.env" ]; then
  echo "ERROR: ansible/roles/app/files/backend.env not found."
  echo "       Copy backend.env.example → backend.env and fill in your secrets."
  exit 1
fi

if [ ! -f "ansible/roles/app/files/frontend.env" ]; then
  echo "ERROR: ansible/roles/app/files/frontend.env not found."
  echo "       Copy frontend.env.example → frontend.env and fill in your values."
  exit 1
fi

cd ansible
ansible-playbook deploy.yml -v
cd ..

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║          🚀 Deployment Complete!          ║"
echo "╚══════════════════════════════════════════╝"
echo ""
echo "  App URL   : http://$PUBLIC_IP"
echo "  SSH        : ssh -i ~/.ssh/krush-ai-key ubuntu@$PUBLIC_IP"
echo ""
