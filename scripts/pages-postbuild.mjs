// GitHub Pages helper: the site is a single-page app, so a deep link such as
// /mahoor-food-prototype/catalog/ has no file on disk. GitHub Pages serves
// 404.html for unknown paths -- a copy of index.html lets the router take over.
import { copyFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
copyFileSync(join(dist, 'index.html'), join(dist, '404.html'));
writeFileSync(join(dist, '.nojekyll'), '');
console.log('pages postbuild: dist/404.html and dist/.nojekyll written');
