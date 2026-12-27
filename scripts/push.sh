#!/bin/bash
read -p "1. Type your GitHub Username & press RETURN: " GH_USER
read -p "2. Paste your GitHub Token (ghp_...) & press RETURN: " GH_TOKEN
GH_USER=$(echo "$GH_USER" | tr -d '[:space:]')
GH_TOKEN=$(echo "$GH_TOKEN" | tr -d '[:space:]')
git remote remove origin 2>/dev/null || true
git remote add origin "https://${GH_USER}:${GH_TOKEN}@github.com/${GH_USER}/trending-5-pro.git"
git push -u origin main
