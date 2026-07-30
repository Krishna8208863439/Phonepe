terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  required_version = ">= 1.5.0"
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  default = "ap-south-1" # Mumbai Region for Indian UPI Latency Optimization
}

resource "aws_vpc" "payflow_vpc" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true

  tags = {
    Name = "PayFlow-Production-VPC"
  }
}

resource "aws_db_instance" "payflow_postgres" {
  allocated_storage      = 50
  max_allocated_storage  = 200
  engine                 = "postgres"
  engine_version         = "16.1"
  instance_class         = "db.r6g.large"
  db_name                = "payflow_db"
  username               = "payflow_admin"
  password               = var.db_password
  skip_final_snapshot    = true
  multi_az               = true
}

resource "aws_elasticache_cluster" "payflow_redis" {
  cluster_id           = "payflow-redis"
  engine               = "redis"
  node_type            = "cache.m6g.large"
  num_cache_nodes      = 1
  parameter_group_name = "default.redis7"
  port                 = 6379
}

resource "aws_s3_bucket" "payflow_receipts" {
  bucket = "payflow-production-receipts-2026"

  tags = {
    Name        = "PayFlow PDF Receipts Storage"
    Environment = "Production"
  }
}

variable "db_password" {
  type      = string
  sensitive = true
  default   = "PayFlowSecurePass2026!"
}
