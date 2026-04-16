#!/bin/bash

BASE_URL="${BASE_URL:-http://localhost:3000}"
DURATION=120
INTERVAL=5

echo "Hitting endpoints every ${INTERVAL}s for ${DURATION}s against ${BASE_URL}"
echo "---"

end=$((SECONDS + DURATION))

while [ $SECONDS -lt $end ]; do
  echo "[$(date +%H:%M:%S)] Calling endpoints..."

  curl -s -o /dev/null -w "  POST /api/checkout/validate     -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/checkout/validate" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  POST /api/payments/authorize     -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/payments/authorize" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  POST /api/orders                 -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/orders" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  GET  /api/orders/status          -> %{http_code}\n" \
    "${BASE_URL}/api/orders/status"

  curl -s -o /dev/null -w "  POST /api/auth/register          -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/auth/register" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  POST /api/auth/verify            -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/auth/verify" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  GET  /api/auth/check-username    -> %{http_code}\n" \
    "${BASE_URL}/api/auth/check-username"

  curl -s -o /dev/null -w "  POST /api/auth/resend-token      -> %{http_code}\n" \
    -X POST "${BASE_URL}/api/auth/resend-token" \
    -H "Content-Type: application/json" -d '{}'

  curl -s -o /dev/null -w "  GET  /api/users/profile          -> %{http_code}\n" \
    "${BASE_URL}/api/users/profile"

  #sleep $INTERVAL
done

echo "---"
echo "Done."
