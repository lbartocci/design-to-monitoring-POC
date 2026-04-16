#!/bin/bash

mkdir -p /tmp/docker-config
cat > /tmp/docker-config/config.json <<'EOF'
{
  "auths": {
    "https://index.docker.io/v1/": {}
  }
}
EOF

DOCKER_CONFIG=/tmp/docker-config docker build -t node_backend .
