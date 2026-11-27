# ============================================
# Terraform - Outputs
# File: terraform/outputs.tf
# ============================================

output "instance_id" {
  description = "EC2 Instance ID"
  value       = aws_instance.krush_server.id
}

output "public_ip" {
  description = "Public IP (Elastic IP) of the server"
  value       = aws_eip.krush_eip.public_ip
}

output "public_dns" {
  description = "Public DNS of the server"
  value       = aws_instance.krush_server.public_dns
}

output "ssh_command" {
  description = "SSH command to connect to the server"
  value       = "ssh -i ~/.ssh/krush-ai-key ubuntu@${aws_eip.krush_eip.public_ip}"
}

output "app_url" {
  description = "Application URL"
  value       = "http://${aws_eip.krush_eip.public_ip}"
}
