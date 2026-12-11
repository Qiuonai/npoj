SJUMT website v3 — upload instructions
=======================================
1. Log in to cPanel > File Manager. Go to public_html.
2. Upload sjumt-site-v3.zip and extract it INTO public_html
   (right-click the zip > Extract). It will add folders: about/, programs/,
   stories/, donate/, contact/, faq/, get-involved/, impact/, transparency/,
   bn/, privacy/, terms/, plus index.html, 404.html, assets/, img/, favicon
   files, og-image.png, sitemap.xml, robots.txt.
   Existing WordPress files (wp-admin, wp-content, ...) are untouched.
3. Make sure index.html in public_html is THIS new one (the zip overwrites it).
4. .htaccess (one line): cPanel File Manager > Settings > Show Hidden Files.
   Right-click .htaccess > Edit. Add as the VERY FIRST line:

   DirectoryIndex index.html

   Save. This makes https://www.sjumt.org/ show the new site instead of WordPress.
5. Optional (after WordPress is retired): add "ErrorDocument 404 /404.html"
   on a new line so the styled 404 page works.
6. Visit https://www.sjumt.org/ in an incognito window (Ctrl+F5 to bypass cache).
7. For Google Ad Grant review: submit the new sitemap in Google Search Console
   (https://www.sjumt.org/sitemap.xml).

Files that must sit in public_html together with the folders:
index.html, 404.html, assets/style.css, assets/main.js, img/ (folder),
favicon-48.png, favicon-512.png, favicon.ico, og-image.png, sitemap.xml, robots.txt.
