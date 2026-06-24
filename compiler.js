const fs = require('fs');
const path = require('path');
const cheerio = require('cheerio');

const MIRROR_ROOT = path.join(__dirname, '3DDigitech12', 'SprintD', 'demo.awaikenthemes.com', 'rankio');
const SRC_APP_ROOT = path.join(__dirname, 'src', 'app');

console.log('Mirror Root:', MIRROR_ROOT);
console.log('Src App Root:', SRC_APP_ROOT);

function toRootRelative(url, fileDir) {
  if (!url) return url;
  if (url.startsWith('http:') || url.startsWith('https:') || url.startsWith('//') || url.startsWith('data:') || url.startsWith('#')) {
    return url;
  }
  // Remove leading query params if any
  const cleanUrl = url.split('?')[0];
  const query = url.includes('?') ? '?' + url.split('?').slice(1).join('?') : '';
  
  // Resolve path relative to the fileDir
  let resolved = path.posix.normalize(path.posix.join('/', fileDir, cleanUrl));
  
  // Convert mirror structure: check if we point to assets outside rankio
  // e.g. ../assets/js/theme-panel.js -> /assets/js/theme-panel.js
  if (resolved.startsWith('/../assets/')) {
    resolved = resolved.replace('/../assets/', '/assets/');
  }
  
  return resolved + query;
}

function rewriteStringPaths(htmlStr, fileDir) {
  let s = htmlStr;
  
  // Replace relative wp-content/wp-includes/assets references with absolute ones
  s = s.replace(/(?:\.\.\/)+wp-content\//g, '/wp-content/');
  s = s.replace(/(?:\.\.\/)+wp-includes\//g, '/wp-includes/');
  s = s.replace(/(?:\.\.\/)+assets\//g, '/assets/');
  s = s.replace(/(?:\.\.\/)+wp-json\//g, '/wp-json/');
  
  // Also catch direct relatives (e.g. src="wp-content/...")
  s = s.replace(/(href|src|srcset)=["'](wp-content|wp-includes|assets|wp-json)\//g, '$1="/$2/');
  
  return s;
}

function processHtmlFile(filePath) {
  const relPath = path.relative(MIRROR_ROOT, filePath).replace(/\\/g, '/');
  const fileDir = path.dirname(relPath) === '.' ? '' : path.dirname(relPath).replace(/\\/g, '/');
  const fileBasename = path.basename(relPath);

  console.log(`Processing file: ${relPath} (dir: "${fileDir}", basename: "${fileBasename}")`);

  const htmlContent = fs.readFileSync(filePath, 'utf8');
  const $ = cheerio.load(htmlContent);

  // 1. Extract Title
  const title = $('title').first().text() || 'Rankio – SEO Agency WordPress Theme';

  // 2. Extract Meta tags
  let description = '';
  $('meta').each((i, el) => {
    if ($(el).attr('name') === 'description') {
      description = $(el).attr('content') || '';
    }
  });

  // 3. Extract Head Stylesheets and Style Blocks
  const headStyles = [];
  $('head link[rel="stylesheet"], head style').each((i, el) => {
    const $el = $(el);
    const id = $el.attr('id') ? `id="${$el.attr('id')}"` : '';
    const media = $el.attr('media') ? `media="${$el.attr('media')}"` : '';
    
    if (el.name === 'link') {
      const href = $el.attr('href');
      if (href) {
        const rootHref = toRootRelative(href, fileDir);
        headStyles.push(`<link rel="stylesheet" href="${rootHref}" ${id} ${media} />`);
      }
    } else {
      const inlineContent = $el.html() || '';
      const rewrittenContent = rewriteStringPaths(inlineContent, fileDir);
      headStyles.push(`<style ${id} ${media} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(rewrittenContent)} }} />`);
    }
  });

  // Remove styles from DOM so they aren't duplicated in the body
  $('link[rel="stylesheet"], style').remove();

  // 4. Extract and process scripts
  const scripts = [];
  $('script').each((i, el) => {
    const $el = $(el);
    const src = $el.attr('src');
    const id = $el.attr('id') ? `id="${$el.attr('id')}"` : '';
    const type = $el.attr('type') ? `type="${$el.attr('type')}"` : '';
    const defer = $el.attr('defer') !== undefined ? 'defer' : '';
    const async = $el.attr('async') !== undefined ? 'async' : '';

    if (src) {
      const rootSrc = toRootRelative(src, fileDir);
      scripts.push(`<script src="${rootSrc}" ${id} ${type} ${defer} ${async} />`);
    } else {
      const inlineContent = $el.html() || '';
      const rewrittenContent = rewriteStringPaths(inlineContent, fileDir);
      scripts.push(`<script ${id} ${type} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(rewrittenContent)} }} />`);
    }
  });

  // Remove scripts from DOM to keep page markup clean
  $('script').remove();

  // 5. Rewrite <a> link hrefs in the body
  $('a').each((i, el) => {
    const $a = $(el);
    let href = $a.attr('href');
    if (href && !href.startsWith('http') && !href.startsWith('//') && !href.startsWith('javascript:') && !href.startsWith('mailto:') && !href.startsWith('tel:') && !href.startsWith('#')) {
      // Resolve path
      let rootHref = toRootRelative(href, fileDir);
      // Clean up index.html or .html
      if (rootHref.endsWith('/index.html')) {
        rootHref = rootHref.slice(0, -11);
      } else if (rootHref.endsWith('.html')) {
        rootHref = rootHref.slice(0, -5);
      }
      if (rootHref.endsWith('/') && rootHref.length > 1) {
        rootHref = rootHref.slice(0, -1);
      }
      if (rootHref === '') {
        rootHref = '/';
      }
      $a.attr('href', rootHref);
    }
  });

  // 6. Rewrite paths in remaining body elements (img src/srcset, video, etc.)
  $('img, source').each((i, el) => {
    const $el = $(el);
    const src = $el.attr('src');
    if (src) $el.attr('src', toRootRelative(src, fileDir));

    const srcset = $el.attr('srcset');
    if (srcset) {
      const rewrittenSrcset = srcset.split(',').map(part => {
        const subParts = part.trim().split(/\s+/);
        if (subParts[0]) {
          subParts[0] = toRootRelative(subParts[0], fileDir);
        }
        return subParts.join(' ');
      }).join(', ');
      $el.attr('srcset', rewrittenSrcset);
    }
  });

  // 7. Extract body content and class
  const bodyClass = $('body').attr('class') || '';
  const bodyStyle = $('body').attr('style') || '';
  
  // Get body inner HTML, then replace remaining relatives with root relatives using string regex
  let bodyHtml = $('body').html() || '';
  bodyHtml = rewriteStringPaths(bodyHtml, fileDir);

  // 8. Determine target output path
  let targetRouteDir;
  let targetFileName = 'page.tsx';

  if (fileBasename === '404.html') {
    targetRouteDir = SRC_APP_ROOT;
    targetFileName = 'not-found.tsx';
  } else if (fileBasename === 'index.html') {
    if (fileDir === '') {
      targetRouteDir = SRC_APP_ROOT;
    } else {
      targetRouteDir = path.join(SRC_APP_ROOT, fileDir);
    }
  } else {
    // e.g. index1234.html -> /index1234
    const pageRouteName = fileBasename.replace('.html', '');
    targetRouteDir = path.join(SRC_APP_ROOT, fileDir, pageRouteName);
  }

  // Ensure output directory exists
  fs.mkdirSync(targetRouteDir, { recursive: true });

  const pageComponentContent = `import { Metadata } from "next";
import BodyClassSetter from "@/components/BodyClassSetter";

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
};

export default function Page() {
  return (
    <>
      <BodyClassSetter className=${JSON.stringify(bodyClass)} bodyStyle=${JSON.stringify(bodyStyle)} />
      
      {/* Styles hoisted to head by React */}
      ${headStyles.join('\n      ')}

      {/* Body content */}
      <div dangerouslySetInnerHTML={{ __html: ${JSON.stringify(bodyHtml)} }} />

      {/* Scripts */}
      ${scripts.join('\n      ')}
    </>
  );
}
`;

  fs.writeFileSync(path.join(targetRouteDir, targetFileName), pageComponentContent, 'utf8');
  console.log(`Generated ${path.join(targetRouteDir, targetFileName)}\n`);
}

function scanAndCompile(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const itemPath = path.join(dir, item);
    const stat = fs.statSync(itemPath);
    if (stat.isDirectory()) {
      // Exclude asset and system folders
      if (['wp-content', 'wp-includes', 'wp-json', 'assets', 'feed', 'comments', 'hts-cache'].includes(item)) {
        continue;
      }
      scanAndCompile(itemPath);
    } else if (stat.isFile() && item.endsWith('.html')) {
      processHtmlFile(itemPath);
    }
  }
}

console.log('Starting HTML-to-JSX Compilation...');
scanAndCompile(MIRROR_ROOT);
console.log('Compilation Complete!');
