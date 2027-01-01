#!/bin/bash
# CodeFox .deb post-install. Electron's SUID sandbox helper must be
# root-owned mode 4755 or Ubuntu/AppArmor aborts the app at launch with
# the SUID sandbox FATAL (same lesson as RHENDBrandt-L and Marketing HQ).
# productName CodeFox is space-free, so the install dir is /opt/CodeFox.
set -e
SANDBOX="/opt/CodeFox/chrome-sandbox"
if [ -f "$SANDBOX" ]; then
  chown root:root "$SANDBOX" || true
  chmod 4755 "$SANDBOX" || true
fi
# Refresh desktop/icon caches when the tools exist; never fail the install.
command -v update-desktop-database >/dev/null 2>&1 && update-desktop-database -q /usr/share/applications || true
command -v gtk-update-icon-cache >/dev/null 2>&1 && gtk-update-icon-cache -q -t -f /usr/share/icons/hicolor || true
exit 0
