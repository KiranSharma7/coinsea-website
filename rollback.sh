#!/bin/bash

# Rollback Script - Remove coinsae.com deployment and restore to previous state
# This script safely removes the new deployment while preserving admin.coinsae.com

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo "======================================"
echo "  ROLLBACK SCRIPT"
echo "======================================"
echo ""
echo -e "${YELLOW}This script will remove the coinsae.com deployment${NC}"
echo -e "${YELLOW}and restore your droplet to its previous state.${NC}"
echo ""

# Check if running as root
if [ "$EUID" -ne 0 ]; then
    echo -e "${RED}Please run as root (use: sudo bash rollback.sh)${NC}"
    exit 1
fi

# Ask for confirmation
echo -e "${RED}WARNING: This will remove coinsae.com deployment!${NC}"
echo ""
echo "What will be removed:"
echo "  - /var/www/coinsae directory"
echo "  - Nginx configuration for coinsae.com"
echo "  - SSL certificate for coinsae.com (optional)"
echo ""
echo "What will be preserved:"
echo "  - admin.coinsae.com (your existing site)"
echo "  - All backups"
echo "  - Project source code"
echo ""
read -p "Do you want to continue? (type YES to confirm): " confirm

if [ "$confirm" != "YES" ]; then
    echo ""
    echo -e "${GREEN}Rollback cancelled. No changes made.${NC}"
    echo ""
    exit 0
fi

echo ""
echo "======================================"
echo "Starting Rollback Process..."
echo "======================================"
echo ""

# Step 1: Create a pre-rollback backup (just in case)
echo -e "${YELLOW}Step 1: Creating safety backup...${NC}"
ROLLBACK_BACKUP="/root/backups/pre-rollback-$(date +%Y%m%d_%H%M%S)"
mkdir -p "$ROLLBACK_BACKUP"

if [ -d "/etc/nginx/sites-available" ]; then
    cp -r /etc/nginx/sites-available "${ROLLBACK_BACKUP}/"
fi
if [ -d "/etc/nginx/sites-enabled" ]; then
    cp -r /etc/nginx/sites-enabled "${ROLLBACK_BACKUP}/"
fi
if [ -d "/var/www/coinsae" ]; then
    cp -r /var/www/coinsae "${ROLLBACK_BACKUP}/"
fi

echo -e "${GREEN}✓ Safety backup created at: ${ROLLBACK_BACKUP}${NC}"
echo ""

# Step 2: Remove Nginx configuration
echo -e "${YELLOW}Step 2: Removing Nginx configuration for coinsae.com...${NC}"

if [ -L "/etc/nginx/sites-enabled/coinsae.com" ]; then
    rm /etc/nginx/sites-enabled/coinsae.com
    echo -e "${GREEN}✓ Removed from sites-enabled${NC}"
else
    echo -e "${BLUE}! Not found in sites-enabled${NC}"
fi

if [ -f "/etc/nginx/sites-available/coinsae.com" ]; then
    rm /etc/nginx/sites-available/coinsae.com
    echo -e "${GREEN}✓ Removed from sites-available${NC}"
else
    echo -e "${BLUE}! Not found in sites-available${NC}"
fi

echo ""

# Step 3: Test Nginx configuration
echo -e "${YELLOW}Step 3: Testing Nginx configuration...${NC}"
if nginx -t 2>&1; then
    echo -e "${GREEN}✓ Nginx configuration is valid${NC}"
else
    echo -e "${RED}✗ Nginx configuration has errors!${NC}"
    echo -e "${YELLOW}Attempting to restore from safety backup...${NC}"
    cp -r ${ROLLBACK_BACKUP}/sites-available/* /etc/nginx/sites-available/
    cp -r ${ROLLBACK_BACKUP}/sites-enabled/* /etc/nginx/sites-enabled/

    if nginx -t 2>&1; then
        echo -e "${GREEN}✓ Configuration restored from backup${NC}"
    else
        echo -e "${RED}✗ Critical error! Manual intervention required.${NC}"
        echo -e "${RED}Backup available at: ${ROLLBACK_BACKUP}${NC}"
        exit 1
    fi
fi

echo ""

# Step 4: Reload Nginx
echo -e "${YELLOW}Step 4: Reloading Nginx...${NC}"
systemctl reload nginx
echo -e "${GREEN}✓ Nginx reloaded${NC}"
echo ""

# Step 5: Remove deployed files
echo -e "${YELLOW}Step 5: Removing deployed files...${NC}"
if [ -d "/var/www/coinsae" ]; then
    rm -rf /var/www/coinsae
    echo -e "${GREEN}✓ /var/www/coinsae removed${NC}"
else
    echo -e "${BLUE}! /var/www/coinsae not found${NC}"
fi

echo ""

# Step 6: Ask about SSL certificate
echo -e "${YELLOW}Step 6: SSL Certificate...${NC}"
if command -v certbot &> /dev/null; then
    if certbot certificates 2>&1 | grep -q "coinsae.com"; then
        echo ""
        echo -e "${YELLOW}SSL certificate for coinsae.com found.${NC}"
        read -p "Do you want to delete it? (y/n): " delete_ssl

        if [ "$delete_ssl" = "y" ] || [ "$delete_ssl" = "Y" ]; then
            certbot delete --cert-name coinsae.com
            echo -e "${GREEN}✓ SSL certificate deleted${NC}"
        else
            echo -e "${BLUE}! SSL certificate kept (you can delete it later with: certbot delete --cert-name coinsae.com)${NC}"
        fi
    else
        echo -e "${BLUE}! No SSL certificate found for coinsae.com${NC}"
    fi
else
    echo -e "${BLUE}! Certbot not installed, skipping SSL certificate check${NC}"
fi

echo ""

# Step 7: Verify admin site still works
echo -e "${YELLOW}Step 7: Verifying admin.coinsae.com...${NC}"

if [ -d "/etc/nginx/sites-enabled" ]; then
    ADMIN_CONFIGS=$(ls /etc/nginx/sites-enabled/ | grep -i "admin\|default" | wc -l)
    if [ $ADMIN_CONFIGS -gt 0 ]; then
        echo -e "${GREEN}✓ Admin site configuration still present${NC}"
        ls -la /etc/nginx/sites-enabled/ | grep -i "admin\|default"
    else
        echo -e "${YELLOW}! No admin configuration found${NC}"
        echo -e "${YELLOW}! Check your admin site manually${NC}"
    fi
fi

echo ""

# Step 8: Final verification
echo -e "${YELLOW}Step 8: Final verification...${NC}"

# Check nginx is running
if systemctl is-active --quiet nginx; then
    echo -e "${GREEN}✓ Nginx is running${NC}"
else
    echo -e "${RED}✗ Nginx is not running!${NC}"
    systemctl start nginx
fi

# List remaining sites
echo ""
echo -e "${BLUE}Current Nginx sites:${NC}"
ls -la /etc/nginx/sites-enabled/

echo ""

# Display rollback summary
echo ""
echo -e "${GREEN}======================================"
echo "  ROLLBACK COMPLETED SUCCESSFULLY"
echo "======================================${NC}"
echo ""
echo -e "${YELLOW}Changes Made:${NC}"
echo "  ✓ Removed coinsae.com Nginx configuration"
echo "  ✓ Removed /var/www/coinsae"
echo "  ✓ Nginx reloaded successfully"
echo ""
echo -e "${YELLOW}Preserved:${NC}"
echo "  ✓ admin.coinsae.com (should still work)"
echo "  ✓ All backups"
echo "  ✓ Source code in /root/projects/crypto-ledger"
echo ""
echo -e "${YELLOW}Safety Backup:${NC}"
echo "  Location: ${ROLLBACK_BACKUP}"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "  1. Verify admin.coinsae.com is working:"
echo "     curl -I https://admin.coinsae.com"
echo ""
echo "  2. Remove DNS records for coinsae.com (optional)"
echo "     Go to your domain registrar and remove:"
echo "     - A record for coinsae.com"
echo "     - A record for www.coinsae.com"
echo ""
echo "  3. If you want to redeploy later:"
echo "     cd /root/projects/crypto-ledger"
echo "     bash deploy.sh"
echo ""
echo -e "${BLUE}All backups are still available in /root/backups/${NC}"
echo ""
echo "======================================"
echo ""

# Final test
echo -e "${YELLOW}Testing admin site response...${NC}"
if curl -Is http://admin.coinsae.com | head -1 | grep -q "200\|301\|302"; then
    echo -e "${GREEN}✓ Admin site is responding${NC}"
else
    echo -e "${YELLOW}! Could not verify admin site (this might be normal if DNS isn't configured)${NC}"
    echo -e "${YELLOW}! Please check manually: https://admin.coinsae.com${NC}"
fi

echo ""
echo -e "${GREEN}Rollback complete!${NC}"
echo ""
