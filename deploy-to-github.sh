#!/bin/bash

echo "🚀 Deploying Performance Dashboard to GitHub..."
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
fi

echo "📦 Adding all files..."
git add .

echo ""
echo "💾 Committing files..."
git commit -m "Initial commit: Performance Monitoring Dashboard v1.0.0"

echo ""
echo "🔗 Adding remote repository..."
git remote remove origin 2>/dev/null
git remote add origin https://github.com/deathrexholo/performance-moniter-dahboard.git

echo ""
echo "⬆️  Pushing to GitHub..."
git branch -M main
git push -u origin main --force

echo ""
echo "========================================"
echo "✅ Deployment Complete!"
echo "========================================"
echo ""
echo "📍 Repository: https://github.com/deathrexholo/performance-moniter-dahboard"
echo ""
echo "Next steps:"
echo "1. Deploy server to Railway: https://railway.app"
echo "2. Deploy dashboard to Vercel: https://vercel.com"
echo "3. See DEPLOY.md for detailed instructions"
echo ""
