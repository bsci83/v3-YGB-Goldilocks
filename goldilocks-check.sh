#!/bin/bash
# 🐻 The Goldilocks Project Health Checker
# Run this on ANY project to see if it's Just Right

echo ""
echo "🐻 GOLDILOCKS PROJECT ASSESSMENT"
echo "=================================="
echo ""

# Initialize score
SCORE=0
WARNINGS=()
SUCCESSES=()

# Check if source directory exists
if [ -d "src" ]; then
  SEARCH_DIR="src"
elif [ -d "app" ]; then
  SEARCH_DIR="app"
elif [ -d "pages" ]; then
  SEARCH_DIR="pages"
else
  SEARCH_DIR="."
fi

# Size Metrics
echo "📊 SIZE METRICS"
echo "---------------"

# File count
FILE_COUNT=$(find "$SEARCH_DIR" \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) 2>/dev/null | grep -v node_modules | grep -v ".next" | wc -l)
echo "📁 Files: $FILE_COUNT"

if [ $FILE_COUNT -ge 20 ] && [ $FILE_COUNT -le 50 ]; then
  SCORE=$((SCORE + 20))
  SUCCESSES+=("✅ File count is Just Right (20-50)")
elif [ $FILE_COUNT -lt 10 ]; then
  WARNINGS+=("🥶 Too Cold: Only $FILE_COUNT files (need 20-50)")
elif [ $FILE_COUNT -lt 20 ]; then
  SCORE=$((SCORE + 10))
  WARNINGS+=("🥶 Getting Cold: $FILE_COUNT files (sweet spot: 20-50)")
elif [ $FILE_COUNT -le 100 ]; then
  SCORE=$((SCORE + 10))
  WARNINGS+=("🔥 Getting Hot: $FILE_COUNT files (sweet spot: 20-50)")
else
  WARNINGS+=("🔥 Too Hot: $FILE_COUNT files! (maximum: 100)")
fi

# Line count
LINE_COUNT=$(find "$SEARCH_DIR" \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) 2>/dev/null | grep -v node_modules | grep -v ".next" | xargs wc -l 2>/dev/null | tail -1 | awk '{print $1}')
echo "📝 Total Lines: $LINE_COUNT"

if [ $LINE_COUNT -ge 2000 ] && [ $LINE_COUNT -le 8000 ]; then
  SCORE=$((SCORE + 20))
  SUCCESSES+=("✅ Line count is Just Right (2k-8k)")
elif [ $LINE_COUNT -lt 1000 ]; then
  WARNINGS+=("🥶 Too Cold: Only $LINE_COUNT lines")
elif [ $LINE_COUNT -lt 2000 ]; then
  SCORE=$((SCORE + 10))
  WARNINGS+=("🥶 Getting Cold: $LINE_COUNT lines (sweet spot: 2k-8k)")
elif [ $LINE_COUNT -le 20000 ]; then
  SCORE=$((SCORE + 10))
  WARNINGS+=("🔥 Getting Hot: $LINE_COUNT lines (sweet spot: 2k-8k)")
else
  WARNINGS+=("🔥 Too Hot: $LINE_COUNT lines! (maximum: 20k)")
fi

# Largest file
LARGEST_FILE=$(find "$SEARCH_DIR" \( -name "*.ts" -o -name "*.tsx" -o -name "*.js" -o -name "*.jsx" \) 2>/dev/null | grep -v node_modules | grep -v ".next" | xargs wc -l 2>/dev/null | sort -rn | head -1)
LARGEST_SIZE=$(echo $LARGEST_FILE | awk '{print $1}')
LARGEST_NAME=$(echo $LARGEST_FILE | awk '{print $2}')

if [ ! -z "$LARGEST_SIZE" ]; then
  echo "📏 Largest File: $LARGEST_SIZE lines"
  if [ $LARGEST_SIZE -le 200 ]; then
    SCORE=$((SCORE + 10))
    SUCCESSES+=("✅ No huge files (largest: $LARGEST_SIZE lines)")
  elif [ $LARGEST_SIZE -le 300 ]; then
    SCORE=$((SCORE + 5))
    WARNINGS+=("⚠️  Large file detected: $LARGEST_SIZE lines")
  else
    WARNINGS+=("🔥 Monster file: $LARGEST_SIZE lines! (max: 300)")
  fi
fi

echo ""
echo "🎯 QUALITY METRICS"
echo "-----------------"

# Type safety
ANY_COUNT=$(grep -r ": any" "$SEARCH_DIR" --include="*.ts" --include="*.tsx" 2>/dev/null | wc -l)
echo "🎯 'any' types: $ANY_COUNT"

if [ $ANY_COUNT -eq 0 ]; then
  SCORE=$((SCORE + 15))
  SUCCESSES+=("✅ Perfect type safety (0 'any' types)")
elif [ $ANY_COUNT -le 10 ]; then
  SCORE=$((SCORE + 8))
  WARNINGS+=("⚠️  $ANY_COUNT 'any' types found")
else
  WARNINGS+=("❌ $ANY_COUNT 'any' types! (target: 0)")
fi

# Build check (if package.json exists)
if [ -f "package.json" ]; then
  echo "🔨 Build Status: Checking..."
  
  # Check if node_modules exists
  if [ -d "node_modules" ]; then
    # Try type checking
    if timeout 10 npx tsc --noEmit 2>/dev/null; then
      SCORE=$((SCORE + 15))
      SUCCESSES+=("✅ TypeScript compilation passes")
    else
      WARNINGS+=("❌ TypeScript errors detected")
    fi
  fi
  
  # Check last commit
  if command -v git &> /dev/null; then
    LAST_COMMIT=$(git log -1 --format="%ar" 2>/dev/null)
    if [ ! -z "$LAST_COMMIT" ]; then
      echo "📅 Last Commit: $LAST_COMMIT"
      
      # Check if committed recently
      if [[ $LAST_COMMIT == *"hour"* ]] || [[ $LAST_COMMIT == *"minute"* ]] || [[ $LAST_COMMIT == *"second"* ]]; then
        SCORE=$((SCORE + 10))
        SUCCESSES+=("✅ Active development (committed $LAST_COMMIT)")
      elif [[ $LAST_COMMIT == *"day"* ]]; then
        DAYS=$(echo $LAST_COMMIT | grep -o '[0-9]*' | head -1)
        if [ ! -z "$DAYS" ] && [ $DAYS -le 7 ]; then
          SCORE=$((SCORE + 10))
          SUCCESSES+=("✅ Recent activity (committed $LAST_COMMIT)")
        else
          WARNINGS+=("⚠️  No commits in past week")
        fi
      else
        WARNINGS+=("⚠️  Stale project (last commit: $LAST_COMMIT)")
      fi
    fi
  fi
fi

# Check for common issues
echo ""
echo "🔍 PATTERN CHECK"
echo "----------------"

# Check for duplicate-looking files
DUPLICATES=$(find "$SEARCH_DIR" -name "*.tsx" -o -name "*.ts" 2>/dev/null | xargs -I {} basename {} | sort | uniq -d | head -5)
if [ ! -z "$DUPLICATES" ]; then
  echo "♻️  Potential duplicates found:"
  echo "$DUPLICATES" | head -3
  WARNINGS+=("⚠️  Possible duplicate components detected")
fi

# Check for test files
TEST_COUNT=$(find "$SEARCH_DIR" \( -name "*.test.*" -o -name "*.spec.*" \) 2>/dev/null | wc -l)
if [ $TEST_COUNT -gt 0 ]; then
  echo "✅ Test files found: $TEST_COUNT"
  SCORE=$((SCORE + 5))
  SUCCESSES+=("✅ Has test files")
else
  echo "⚠️  No test files found"
fi

# Check for proper structure
if [ -d "$SEARCH_DIR/components" ] || [ -d "$SEARCH_DIR/app" ]; then
  SCORE=$((SCORE + 5))
  SUCCESSES+=("✅ Proper folder structure")
fi

echo ""
echo "=================================="
echo "🏆 GOLDILOCKS SCORE: $SCORE/100"
echo "=================================="
echo ""

# Show successes
if [ ${#SUCCESSES[@]} -gt 0 ]; then
  echo "💚 What's Just Right:"
  for success in "${SUCCESSES[@]}"; do
    echo "  $success"
  done
  echo ""
fi

# Show warnings
if [ ${#WARNINGS[@]} -gt 0 ]; then
  echo "⚠️  Areas for Improvement:"
  for warning in "${WARNINGS[@]}"; do
    echo "  $warning"
  done
  echo ""
fi

# Final verdict
echo "📋 VERDICT:"
if [ $SCORE -ge 80 ]; then
  echo "✅ This project is in the GOLDILOCKS ZONE!"
  echo "   Perfect balance of simplicity and functionality."
  echo "   Ship it! 🚀"
elif [ $SCORE -ge 60 ]; then
  echo "⚠️  ALMOST THERE - Close to Goldilocks Zone"
  echo "   Fix the warnings above and you're golden."
  echo "   Estimated time to Goldilocks: 2-3 days"
elif [ $SCORE -ge 40 ]; then
  echo "🔴 NEEDS WORK - Currently outside Goldilocks Zone"
  echo "   Significant refactoring needed."
  echo "   Estimated time to fix: 1 week"
  echo ""
  echo "   Consider:"
  echo "   - Consolidating files if too many"
  echo "   - Removing unused features"
  echo "   - Fixing type safety issues"
else
  echo "❌ TOO FAR FROM GOLDILOCKS"
  echo "   This project would benefit from a fresh start."
  echo "   Keep the best 10 components and rebuild."
  echo ""
  echo "   Starting fresh would take: ~1 week"
  echo "   Fixing current would take: ~3 weeks"
fi

echo ""
echo "=================================="
echo "💡 Quick Fixes to Improve Score:"
echo "=================================="

if [ $FILE_COUNT -gt 50 ]; then
  echo "• Combine similar components"
  echo "• Remove unused files"
fi

if [ $ANY_COUNT -gt 0 ]; then
  echo "• Fix 'any' types (found $ANY_COUNT)"
fi

if [ $LINE_COUNT -gt 8000 ]; then
  echo "• Remove unnecessary features"
  echo "• Simplify complex logic"
fi

if [ ! -z "$LARGEST_SIZE" ] && [ $LARGEST_SIZE -gt 300 ]; then
  echo "• Split large files (biggest: $LARGEST_SIZE lines)"
fi

echo ""
echo "Run this check weekly to stay in the zone! 🐻"