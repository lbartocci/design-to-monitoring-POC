curl -X POST \
  -H "Content-Type: multipart/form-data" \
  -F "pdfFile=@/home/bartol8/node-app-poc/input/ssd-n8n-poc.pdf" \
  http://localhost:5678/webhook/observability/injest	