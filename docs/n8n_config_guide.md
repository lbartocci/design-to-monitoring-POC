# n8n Configuration Guide

## Table of Contents
1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Deployment Steps](#deployment-steps)
4. [Credentials Configuration](#credentials-configuration)
5. [Workflow Details](#workflow-details)
6. [Webhook Endpoints](#webhook-endpoints)
7. [Troubleshooting](#troubleshooting)

## Overview

This guide provides step-by-step instructions for deploying and configuring n8n workflows used in POC architecture. The setup involves importing workflow definitions and configuring external service credentials.

## Prerequisites

Before starting the n8n configuration, ensure you have:
- n8n instance running and accessible
- Admin access to the n8n console
- Valid credentials for all external services (Postgres, Supabase, OpenAI, Portkey)
- All JSON workflow files available in the `n8n/` directory

## Deployment Steps

### Step 1: Import Workflows
1. Navigate to the n8n admin console
2. Go to **Workflows** > **Import**
3. Select and import the following JSON files from the `n8n/` directory:
   - `SSD Analyst Orchestrator_ APIs Monitoring.json`
   - `SSD Analyst_ Checkout Flow.json`
   - `SSD Analyst_ User Registration Flow.json`
   - `SSD Knowledge Base_ Ingestion.json`

### Step 2: Configure Credentials
1. Navigate to **Settings** > **Credentials**
2. Create credentials for each service (see [Credentials Configuration](#credentials-configuration) section)
3. Verify all workflow nodes have valid credential references
4. Test connections before activating workflows

### Step 3: Activate Workflows
1. Open each workflow
2. Click **Activate** toggle in the top-right corner
3. Verify execution logs for any errors

## Credentials Configuration

### Overview Table

| Type | Name | ID | Status | Used In |
|---|---|---|---|---|
| **Postgres** | Postgres account | `ex06jItcD0Clhi46` | Required | SSD Analyst Orchestrator: APIs Monitoring |
| **Supabase API** | Supabase account | `6L8r27PQsSgrlKJ7` | Required | 3 workflows |
| **OpenAI API** | OpenAI account | `9SzIeVI6q9iFHAzC` | Required | 2 workflows |
| **HTTP Bearer** | Bearer Portkey | `X5qPBtkwPSiLyon1` | Required | SSD Knowledge Base: Ingestion |

### Credential Setup Instructions

#### 1. Postgres Account
**Purpose**: Store and manage business flow route configurations

**Configuration Steps**:
1. Obtain Postgres connection details:
   - Host/Endpoint
   - Port (default: 5432)
   - Database name
   - Username
   - Password
2. In n8n, create a new credential:
   - Type: **Postgres**
   - Name: `Postgres account`
   - Fill in all connection details
3. Test the connection before saving

**Required Database Objects**:
- Table: `business_flow_routes` (must exist with columns: `id`, `flow_name`, `endpoint_routes`, `last_updated`)

---

#### 2. Supabase API
**Purpose**: Vector database operations for document embeddings and semantic search

**Configuration Steps**:
1. Obtain Supabase credentials:
   - Project URL
   - API Key (Service Role key recommended for n8n)
2. In n8n, create a new credential:
   - Type: **Supabase**
   - Name: `Supabase account`
   - URL: Your Supabase project URL
   - API Key: Your service role API key
3. Verify table exists: `ssd_docs` (columns: `chunk`, `embedding`, `metadata`)

**Used In**:
- SSD Analyst: Checkout Flow (Vector Store retrieval)
- SSD Analyst: User Registration Flow (Vector Store retrieval)
- SSD Knowledge Base: Ingestion (Embedding storage)

---

#### 3. OpenAI API
**Purpose**: LLM model access and text embeddings generation

**Configuration Steps**:
1. In n8n, create a new credential:
   - Type: **OpenAI**
   - Name: `OpenAI account`
   - API Key: Your Portkey API key
   - Base URL: https://portkeygateway.perficient.com/v1

**Used In**:
- SSD Analyst: Checkout Flow (Chat model + embeddings)
- SSD Analyst: User Registration Flow (Chat model + embeddings)

---

#### 4. HTTP Bearer Authentication (Portkey)
**Purpose**: Secure API requests to Portkey gateway for embeddings

**Configuration Steps**:
1. Obtain Portkey credentials:
   - Bearer token from Portkey dashboard
2. In n8n, create a new credential:
   - Type: **HTTP Bearer Auth**
   - Name: `Bearer Portkey`
   - Token: Your Portkey bearer token
3. Verify endpoint: `https://portkeygateway.perficient.com/v1/embeddings`

**Used In**:
- SSD Knowledge Base: Ingestion (Generate embeddings)

---

## Workflow Details

### 1. SSD Analyst Orchestrator: APIs Monitoring
**Purpose**: Orchestrate API monitoring and business flow analysis

**Trigger**: Webhook endpoint `POST /observability/sync`

**Key Operations**:
- Calls checkout flow analysis workflow
- Calls user registration flow analysis workflow
- Aggregates results into business_flow_routes table

**Dependencies**: Postgres account

---

### 2. SSD Analyst: Checkout Flow
**Purpose**: Extract and analyze endpoints involved in the checkout business flow

**Trigger**: Executed by Orchestrator workflow

**Key Operations**:
- Uses AI Agent to retrieve checkout endpoints from Supabase vector store
- Parses AI response into structured JSON
- Provides endpoint catalog for monitoring

**Dependencies**: Supabase account, OpenAI account

---

### 3. SSD Analyst: User Registration Flow
**Purpose**: Extract and analyze endpoints involved in the user registration business flow

**Trigger**: Executed by Orchestrator workflow

**Key Operations**:
- Uses AI Agent to retrieve user registration endpoints from Supabase vector store
- Parses AI response into structured JSON
- Provides endpoint catalog for monitoring

**Dependencies**: Supabase account, OpenAI account

---

### 4. SSD Knowledge Base: Ingestion
**Purpose**: Ingest PDF documentation and store embeddings for semantic search

**Trigger**: Webhook endpoint `POST /observability/injest`

**Key Operations**:
1. Receives PDF file via webhook
2. Extracts text from PDF
3. Chunks text into ~200-token segments
4. Generates embeddings via Portkey gateway
5. Stores chunks and embeddings in Supabase

**Dependencies**: Supabase account, Bearer Portkey

---

## Webhook Endpoints

### Available Webhooks

| Workflow | Method | Path | Purpose |
|---|---|---|---|
| SSD Analyst Orchestrator | POST | `/observability/sync` | Trigger API monitoring and business flow sync |
| SSD Knowledge Base: Ingestion | POST | `/observability/injest` | Ingest PDF documentation |

### Example Webhook Calls

**Sync Business Flow Routes**:
```bash
curl -X POST http://n8n-instance/webhook/observability/sync

**Ingest PDF**:
```bash
curl -X POST http://n8n-instance/webhook/observability/injest \
  -F "pdfFile=@document.pdf"