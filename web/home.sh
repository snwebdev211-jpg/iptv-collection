cp web/logo.* web/home.js web/font-* public/
echo '<script src="home.js"></script>' >> public/index.html
echo '<script src="../home.js"></script>' >> public/mag/index.html
