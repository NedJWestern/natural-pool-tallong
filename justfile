# List recipes
help:
    @just --list

# Deploy the 3D model to https://littlegecko.party/natural-pool-tallong/
#
# Runs locally on the droplet (ssh alias `bluering`), like the other apps'
# recipes: `ssh bluering`, then `cd ~/repos/natural-pool-tallong && just deploy`.
# Run as root.
#
# Only the page itself (index.html + src/) is copied to /var/www/natural-pool-tallong,
# which Caddy serves directly (route in the little-gecko-party repo,
# setup/Caddyfile). The repo checkout under /root isn't readable by the
# unprivileged `caddy` user, and copying keeps the README, drawing and .git
# off the public site.
[doc("Deploy the page to /var/www/natural-pool-tallong (run as root on the droplet)")]
deploy:
    git pull --ff-only
    mkdir -p /var/www/natural-pool-tallong
    cp index.html /var/www/natural-pool-tallong/
    cp -r src /var/www/natural-pool-tallong/
