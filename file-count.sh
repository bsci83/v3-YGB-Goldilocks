#!/bin/bash
# Simple File Counter - Run this EVERY day
# If numbers go red, STOP adding features

echo "==================================="
echo "📊 V3 File Count Check"
echo "==================================="

if [ -d "src" ]; then
  FILE_COUNT=$(find src -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | wc -l)
  LINE_COUNT=$(find src -type f \( -name "*.ts" -o -name "*.tsx" \) 2>/dev/null | xargs wc -l 2>/dev/null | tail -1 | awk '{print $1}')
else
  FILE_COUNT=0
  LINE_COUNT=0
fi

echo ""
echo "Files: $FILE_COUNT / 50 max"
echo "Lines: $LINE_COUNT / 5000 max"
echo ""

if [ $FILE_COUNT -le 20 ]; then
  echo "✅ Excellent! Keep building"
elif [ $FILE_COUNT -le 35 ]; then
  echo "⚠️  Good, but be careful adding more"
elif [ $FILE_COUNT -le 50 ]; then
  echo "🔴 Warning! Approaching limit"
else
  echo "❌ STOP! Too many files. Refactor before adding features"
fi

echo ""
echo "==================================="

# Check for any types
if [ -d "src" ]; then
  ANY_COUNT=$(grep -r ": any" src --include="*.ts*" 2>/dev/null | wc -l)
  if [ $ANY_COUNT -gt 0 ]; then
    echo "❌ Found $ANY_COUNT 'any' types - fix these!"
  else
    echo "✅ No 'any' types found"
  fi
fi

echo "==================================="