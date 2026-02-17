#!/bin/bash

# OBD2 Scanner App - Installation Script
# This script sets up the React Native project and builds the APK

set -e

echo "========================================"
echo "OBD2 Scanner App - Installation Script"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if we're in the correct directory
if [ ! -f "package.json" ]; then
    echo "❌ package.json not found. Please run this script from the OBD2App directory."
    exit 1
fi

echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "🔧 Setting up Watchman (for file watching)..."
if command -v watchman &> /dev/null; then
    echo "✅ Watchman is already installed"
else
    echo "⚠️  Watchman not found. Installing..."
    brew install watchman 2>/dev/null || echo "Note: Watchman installation skipped"
fi

echo ""
echo "========================================"
echo "Installation Complete!"
echo "========================================"
echo ""
echo "Next steps:"
echo "1. Connect your Android device via USB"
echo "2. Run: npm run android"
echo ""
echo "For more information, see SETUP_GUIDE.md"
