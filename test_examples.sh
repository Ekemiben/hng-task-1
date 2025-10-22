#!/usr/bin/env bash
BASE="http://localhost:3000"

echo "Create string..."
curl -s -X POST "$BASE/strings" -H "Content-Type: application/json" -d '{"value":"racecar"}' | jq

echo "Create non-palindrome..."
curl -s -X POST "$BASE/strings" -H "Content-Type: application/json" -d '{"value":"Hello world"}' | jq

echo "Get string (racecar)..."
curl -s -G "$BASE/strings/racecar" | jq

echo "Get all palindromes..."
curl -s -G "$BASE/strings" --data-urlencode "is_palindrome=true" | jq

echo "Natural language filter: single word palindromic"
curl -s -G "$BASE/strings/filter-by-natural-language" --data-urlencode "query=all single word palindromic strings" | jq
