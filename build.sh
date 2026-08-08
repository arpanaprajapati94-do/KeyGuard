#!/usr/bin/env bash
# Build script for Render deployment.
# Called by render.yaml's buildCommand.
# Ensures static assets are collected.

set -o errexit

# Install dependencies
pip install -r requirements.txt

# Collect static files (compile + compress with WhiteNoise manifest storage)
# --noinput runs non-interactively (no prompts)
python manage.py collectstatic --noinput --verbosity=2

echo "Build completed successfully."
