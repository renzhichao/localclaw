#!/bin/bash
# Release and deployment script

set -e

echo "🚀 LocalClaw Release Script"
echo "============================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Configuration
VERSION=${1:-"patch"}
PLATFORM=${2:-"all"}

# Validate version type
if [[ ! "$VERSION" =~ ^(major|minor|patch)$ ]]; then
    echo -e "${RED}❌ Invalid version type: $VERSION${NC}"
    echo "Usage: ./release.sh [major|minor|patch] [all|macos|windows|linux]"
    exit 1
fi

echo "Version bump: $VERSION"
echo "Platform: $PLATFORM"

# Ensure we're on main branch
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" != "main" ]; then
    echo -e "${YELLOW}⚠️  You are on branch: $CURRENT_BRANCH${NC}"
    read -p "Continue anyway? (y/N) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
fi

# Check for uncommitted changes
if ! git diff-index --quiet HEAD --; then
    echo -e "${RED}❌ You have uncommitted changes${NC}"
    echo "Please commit or stash them first"
    exit 1
fi

# Update version
echo "📝 Updating version..."
npm version $VERSION -m "chore: bump version to %s"

# Build application
echo "🔨 Building application..."
./scripts/build/build.sh all "$PLATFORM"

# Generate checksums
echo "🔐 Generating checksums..."
cd apps/desktop/dist
for file in $(find . -type f -name "*.dmg" -o -name "*.exe" -o -name "*.AppImage" -o -name "*.deb"); do
    if [ -f "$file" ]; then
        shasum -a 256 "$file" > "$file.sha256"
        echo "✅ Generated checksum for $file"
    fi
done
cd ../../..

# Create release notes
echo "📝 Creating release notes..."
cat > RELEASE_NOTES.md << EOF
# LocalClaw v$(node -p "require('./package.json').version")

## Release Date: $(date +%Y-%m-%d)

## 🎉 Highlights

[Insert highlights here]

## ✨ New Features

[Insert new features here]

## 🐛 Bug Fixes

[Insert bug fixes here]

## 🔧 Improvements

[Insert improvements here]

## 📦 Downloads

### macOS
- **DMG**: [LocalClaw-$(node -p "require('./package.json').version").dmg](./apps/desktop/dist/mac/LocalClaw-$(node -p "require('./package.json').version").dmg)
- **Checksum**: [SHA256](./apps/desktop/dist/mac/LocalClaw-$(node -p "require('./package.json').version").dmg.sha256)

### Windows
- **Installer**: [LocalClaw-Setup-$(node -p "require('./package.json').version").exe](./apps/desktop/dist/win32/LocalClaw-Setup-$(node -p "require('./package.json').version").exe)
- **Checksum**: [SHA256](./apps/desktop/dist/win32/LocalClaw-Setup-$(node -p "require('./package.json').version").exe.sha256)

### Linux
- **AppImage**: [LocalClaw-$(node -p "require('./package.json').version").AppImage](./apps/desktop/dist/linux/LocalClaw-$(node -p "require('./package.json').version").AppImage)
- **Checksum**: [SHA256](./apps/desktop/dist/linux/LocalClaw-$(node -p "require('./package.json').version").AppImage.sha256)

## 📚 Documentation

[Link to documentation]

## 🙏 Thanks

Thanks to all contributors!
EOF

echo ""
echo -e "${GREEN}✅ Release complete!${NC}"
echo ""
echo "Next steps:"
echo "  1. Review and update RELEASE_NOTES.md"
echo "  2. Commit the changes:"
echo "     git add ."
echo "     git commit -m 'chore: prepare release v$(node -p "require('./package.json').version")'"
echo "  3. Create git tag:"
echo "     git tag -a v$(node -p "require('./package.json').version") -m 'Release v$(node -p "require('./package.json').version")'"
echo "  4. Push to GitHub:"
echo "     git push && git push --tags"
echo "  5. Create GitHub release with artifacts from apps/desktop/dist/"
