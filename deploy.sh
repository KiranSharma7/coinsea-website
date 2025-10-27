#!/bin/bash

# Deployment script for Crypto Ledger React App
# Domain: coinsae.com
# This script will build and deploy your React app to DigitalOcean droplet

set -e

echo "======================================"
echo "Crypto Ledger Deployment Script"
echo "======================================"
echo ""

# Configuration
PROJECT_NAME="crypto-ledger"
DOMAIN="coinsae.com"
DEPLOY_PATH="/var/www/coinsae"
NGINX_CONFIG="/etc/nginx/sites-available/coinsae.com"
NGINX_ENABLED="/etc/nginx/sites-enabled/coinsae.com"

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}Step 1: Building React application...${NC}"
npm install
npm run build

echo -e "${GREEN}✓ Build completed successfully${NC}"
echo ""

echo -e "${YELLOW}Step 2: Creating deployment directory...${NC}"
sudo mkdir -p $DEPLOY_PATH

echo -e "${GREEN}✓ Directory created${NC}"
echo ""

echo -e "${YELLOW}Step 3: Copying build files...${NC}"
sudo cp -r dist/* $DEPLOY_PATH/

echo -e "${GREEN}✓ Files copied to $DEPLOY_PATH${NC}"
echo ""

echo -e "${YELLOW}Step 4: Setting proper permissions...${NC}"
sudo chown -R www-data:www-data $DEPLOY_PATH
sudo chmod -R 755 $DEPLOY_PATH

echo -e "${GREEN}✓ Permissions set${NC}"
echo ""

echo -e "${YELLOW}Step 5: Creating Nginx configuration...${NC}"
sudo tee $NGINX_CONFIG > /dev/null <<EOF
server {
    listen 80;
    listen [::]:80;

    server_name $DOMAIN www.$DOMAIN;

    root $DEPLOY_PATH;
    index index.html;

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/javascript application/json;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    # Handle React Router - all routes serve index.html
    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Deny access to hidden files
    location ~ /\. {
        deny all;
    }

    access_log /var/log/nginx/${DOMAIN}_access.log;
    error_log /var/log/nginx/${DOMAIN}_error.log;
}
EOF

echo -e "${GREEN}✓ Nginx configuration created${NC}"
echo ""

echo -e "${YELLOW}Step 6: Enabling site...${NC}"
sudo ln -sf $NGINX_CONFIG $NGINX_ENABLED

echo -e "${GREEN}✓ Site enabled${NC}"
echo ""

echo -e "${YELLOW}Step 7: Testing Nginx configuration...${NC}"
sudo nginx -t

echo -e "${GREEN}✓ Nginx configuration is valid${NC}"
echo ""

echo -e "${YELLOW}Step 8: Reloading Nginx...${NC}"
sudo systemctl reload nginx

echo -e "${GREEN}✓ Nginx reloaded${NC}"
echo ""

echo "======================================"
echo -e "${GREEN}Deployment completed successfully!${NC}"
echo "======================================"
echo ""
echo "Your app is now live at: http://$DOMAIN"
echo ""
echo "Next steps:"
echo "1. Point your DNS A record for $DOMAIN to your droplet IP"
echo "2. Install SSL certificate with: sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN"
echo ""
echo "Useful commands:"
echo "  - View logs: sudo tail -f /var/log/nginx/${DOMAIN}_error.log"
echo "  - Reload Nginx: sudo systemctl reload nginx"
echo "  - Redeploy: ./deploy.sh"
echo ""
