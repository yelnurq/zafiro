#!/bin/bash

# Login to get token
echo "=== Logging in..."
LOGIN_RESPONSE=$(curl -s -X POST "http://localhost/api/mobile/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"phone": "7 (999) 000-00-00", "password": "password"}')

echo "Login Response: $LOGIN_RESPONSE"

TOKEN=$(echo "$LOGIN_RESPONSE" | grep -o '"token":"[^"]*' | head -1 | cut -d'"' -f4)
echo "Token: $TOKEN"

if [ -z "$TOKEN" ]; then
  echo "Failed to get token"
  exit 1
fi

# Get clubs to find a club_id
echo ""
echo "=== Getting clubs..."
CLUBS=$(curl -s -X GET "http://localhost/api/mobile/auth/clubs" \
  -H "Authorization: Bearer $TOKEN")

echo "Clubs: $CLUBS"

CLUB_ID=$(echo "$CLUBS" | grep -o '"id":[0-9]*' | head -1 | cut -d':' -f2)
echo "Club ID: $CLUB_ID"

if [ -z "$CLUB_ID" ]; then
  echo "Failed to get club_id"
  exit 1
fi

# Test /booking/options endpoint (zone alias)
echo ""
echo "=== Testing GET /api/mobile/clubs/$CLUB_ID/booking/zones"
curl -s -X GET "http://localhost/api/mobile/clubs/$CLUB_ID/booking/zones" \
  -H "Authorization: Bearer $TOKEN" | head -c 500

echo ""
echo ""
echo "=== Testing GET /api/mobile/clubs/$CLUB_ID/booking/tariffs"
curl -s -X GET "http://localhost/api/mobile/clubs/$CLUB_ID/booking/tariffs" \
  -H "Authorization: Bearer $TOKEN" | head -c 500

