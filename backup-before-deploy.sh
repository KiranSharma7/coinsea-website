#!/bin/bash

# Backup Script - Run this BEFORE deploying
# Creates a complete backup of Nginx configs and web files

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo "======================================"
echo "  PRE-DEPLOYMENT BACKUP SCRIPT"
echo "======================================"
echo ""

# Create backup directory with timestamp
BACKUP_DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/root/backups/${BACKUP_DATE}"

echo -e "${YELLOW}Creating backup directory...${NC}"
mkdir -p "$BACKUP_DIR"
echo -e "${GREEN}✓ Backup directory created: ${BACKUP_DIR}${NC}"
echo ""

# Backup Nginx configurations
echo -e "${YELLOW}Backing up Nginx configurations...${NC}"
if [ -d "/etc/nginx/sites-available" ]; then
    sudo cp -r /etc/nginx/sites-available "${BACKUP_DIR}/nginx-sites-available-backup"
    echo -e "${GREEN}✓ sites-available backed up${NC}"
else
    echo -e "${RED}✗ /etc/nginx/sites-available not found${NC}"
fi

if [ -d "/etc/nginx/sites-enabled" ]; then
    sudo cp -r /etc/nginx/sites-enabled "${BACKUP_DIR}/nginx-sites-enabled-backup"
    echo -e "${GREEN}✓ sites-enabled backed up${NC}"
else
    echo -e "${RED}✗ /etc/nginx/sites-enabled not found${NC}"
fi

if [ -f "/etc/nginx/nginx.conf" ]; then
    sudo cp /etc/nginx/nginx.conf "${BACKUP_DIR}/nginx.conf.backup"
    echo -e "${GREEN}✓ nginx.conf backed up${NC}"
else
    echo -e "${RED}✗ /etc/nginx/nginx.conf not found${NC}"
fi
echo ""

# Backup existing web files
echo -e "${YELLOW}Checking for existing web files...${NC}"
if [ -d "/var/www" ]; then
    sudo cp -r /var/www "${BACKUP_DIR}/www-backup"
    echo -e "${GREEN}✓ /var/www backed up${NC}"
else
    echo -e "${YELLOW}! /var/www not found (this is OK if it's a fresh server)${NC}"
fi
echo ""

# Backup SSL certificates (if any)
echo -e "${YELLOW}Checking for SSL certificates...${NC}"
if [ -d "/etc/letsencrypt" ]; then
    sudo cp -r /etc/letsencrypt "${BACKUP_DIR}/letsencrypt-backup"
    echo -e "${GREEN}✓ SSL certificates backed up${NC}"
else
    echo -e "${YELLOW}! No SSL certificates found (this is OK)${NC}"
fi
echo ""

# Create backup info file
echo -e "${YELLOW}Creating backup information file...${NC}"
cat > "${BACKUP_DIR}/BACKUP_INFO.txt" << EOF
=====================================
BACKUP INFORMATION
=====================================

Backup Date: $(date)
Backup Location: ${BACKUP_DIR}
Hostname: $(hostname)
Droplet IP: $(curl -4 -s ifconfig.me)

SYSTEM INFORMATION:
-------------------
OS: $(lsb_release -d | cut -f2)
Nginx Version: $(nginx -v 2>&1)
Node Version: $(node -v 2>/dev/null || echo "Not installed")
NPM Version: $(npm -v 2>/dev/null || echo "Not installed")

BACKUP CONTENTS:
----------------
- Nginx configurations (sites-available, sites-enabled, nginx.conf)
- Web files from /var/www
- SSL certificates (if present)

TO RESTORE FROM THIS BACKUP:
----------------------------
Run: sudo bash ${BACKUP_DIR}/restore.sh

Or manually:
1. sudo cp -r ${BACKUP_DIR}/nginx-sites-available-backup/* /etc/nginx/sites-available/
2. sudo cp -r ${BACKUP_DIR}/nginx-sites-enabled-backup/* /etc/nginx/sites-enabled/
3. sudo cp ${BACKUP_DIR}/nginx.conf.backup /etc/nginx/nginx.conf
4. sudo cp -r ${BACKUP_DIR}/www-backup /var/www
5. sudo nginx -t
6. sudo systemctl reload nginx

CURRENT NGINX SITES:
--------------------
$(ls -la /etc/nginx/sites-enabled/ 2>/dev/null || echo "None")

DISK USAGE BEFORE BACKUP:
--------------------------
$(df -h /)

=====================================
EOF

echo -e "${GREEN}✓ Backup info created${NC}"
echo ""

# Create restore script
echo -e "${YELLOW}Creating restore script...${NC}"
cat > "${BACKUP_DIR}/restore.sh" << 'RESTORE_SCRIPT'
#!/bin/bash

# Auto-generated restore script

set -e

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

BACKUP_DIR="$(dirname "$(readlink -f "$0")")"

echo ""
echo "======================================"
echo "  RESTORE FROM BACKUP"
echo "======================================"
echo ""
echo -e "${RED}WARNING: This will restore your system to the backup state!${NC}"
echo -e "${RED}This may overwrite current configurations!${NC}"
echo ""
read -p "Are you sure you want to continue? (type YES): " confirm

if [ "$confirm" != "YES" ]; then
    echo "Restore cancelled."
    exit 1
fi

echo ""
echo -e "${YELLOW}Restoring Nginx configurations...${NC}"

if [ -d "${BACKUP_DIR}/nginx-sites-available-backup" ]; then
    sudo cp -r ${BACKUP_DIR}/nginx-sites-available-backup/* /etc/nginx/sites-available/
    echo -e "${GREEN}✓ sites-available restored${NC}"
fi

if [ -d "${BACKUP_DIR}/nginx-sites-enabled-backup" ]; then
    sudo cp -r ${BACKUP_DIR}/nginx-sites-enabled-backup/* /etc/nginx/sites-enabled/
    echo -e "${GREEN}✓ sites-enabled restored${NC}"
fi

if [ -f "${BACKUP_DIR}/nginx.conf.backup" ]; then
    sudo cp ${BACKUP_DIR}/nginx.conf.backup /etc/nginx/nginx.conf
    echo -e "${GREEN}✓ nginx.conf restored${NC}"
fi

echo ""
echo -e "${YELLOW}Restoring web files...${NC}"
if [ -d "${BACKUP_DIR}/www-backup" ]; then
    sudo rm -rf /var/www
    sudo cp -r ${BACKUP_DIR}/www-backup /var/www
    echo -e "${GREEN}✓ /var/www restored${NC}"
fi

echo ""
echo -e "${YELLOW}Testing Nginx configuration...${NC}"
if sudo nginx -t; then
    echo -e "${GREEN}✓ Nginx configuration is valid${NC}"
    echo ""
    echo -e "${YELLOW}Reloading Nginx...${NC}"
    sudo systemctl reload nginx
    echo -e "${GREEN}✓ Nginx reloaded${NC}"
    echo ""
    echo -e "${GREEN}======================================"
    echo "  RESTORE COMPLETED SUCCESSFULLY"
    echo "======================================${NC}"
else
    echo -e "${RED}✗ Nginx configuration test failed!${NC}"
    echo -e "${RED}Please check the configuration manually.${NC}"
    exit 1
fi
RESTORE_SCRIPT

chmod +x "${BACKUP_DIR}/restore.sh"
echo -e "${GREEN}✓ Restore script created${NC}"
echo ""

# Display backup summary
echo ""
echo -e "${BLUE}======================================"
echo "  BACKUP COMPLETED SUCCESSFULLY"
echo "======================================${NC}"
echo ""
echo -e "${GREEN}Backup Location:${NC} ${BACKUP_DIR}"
echo ""
echo -e "${YELLOW}Backup Contents:${NC}"
echo "  - Nginx configurations"
echo "  - Web files (/var/www)"
echo "  - SSL certificates (if present)"
echo "  - System information"
echo "  - Restore script"
echo ""
echo -e "${YELLOW}Backup Size:${NC}"
du -sh "${BACKUP_DIR}"
echo ""
echo -e "${YELLOW}To restore from this backup:${NC}"
echo "  sudo bash ${BACKUP_DIR}/restore.sh"
echo ""
echo -e "${YELLOW}View backup info:${NC}"
echo "  cat ${BACKUP_DIR}/BACKUP_INFO.txt"
echo ""
echo -e "${GREEN}You can now safely proceed with deployment!${NC}"
echo ""
echo "======================================"
echo ""

# Save backup location for easy access
echo "${BACKUP_DIR}" > /root/last-backup-location.txt
echo -e "${BLUE}Tip: Latest backup location saved to /root/last-backup-location.txt${NC}"
echo ""
