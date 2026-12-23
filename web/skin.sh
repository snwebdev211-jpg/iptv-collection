cp web/skin.css web/skin.js web/keys.js web/logo.* public/
# Relative paths so the site works on Vercel and under a GitHub Pages subfolder
add() { echo "<link rel=\"stylesheet\" href=\"$2skin.css\"><script src=\"$2skin.js\"></script><script src=\"$2keys.js\"></script>" >> "$1"; }
add public/index.html ""
add public/mag/index.html "../"
