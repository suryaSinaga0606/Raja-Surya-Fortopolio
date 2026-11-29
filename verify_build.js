const fs = require('fs');
const path = require('path');
const vm = require('vm');

console.log('====================================================');
console.log('   RAJA SURYA SINAGA PORTFOLIO — BUILD VERIFICATION ');
console.log('====================================================\n');

const baseDir = __dirname;
let errors = 0;

function pass(msg) {
    console.log(`  [PASS] ${msg}`);
}
function fail(msg) {
    console.error(`  [FAIL] ${msg}`);
    errors++;
}

// 1. Check index.html exists
const indexPath = path.join(baseDir, 'index.html');
if (fs.existsSync(indexPath)) {
    pass('index.html exists');
} else {
    fail('index.html not found');
}

const html = fs.readFileSync(indexPath, 'utf-8');

// 2. Check #root wrapper and script presence
if (html.includes('<div id="root">') && html.includes('</div><!-- /#root -->')) {
    pass('Application UI is cleanly wrapped in #root');
} else {
    fail('Missing #root wrapper in index.html');
}

if (html.includes('removeNetlifyBadge') && html.includes('MutationObserver')) {
    pass('Netlify Badge Removal IIFE script with MutationObserver is present');
} else {
    fail('Netlify Badge Removal script missing');
}

// 3. Check CSS files
const cssPath = path.join(baseDir, 'assets', 'css', 'style.css');
if (fs.existsSync(cssPath) && fs.statSync(cssPath).size > 0) {
    const cssContent = fs.readFileSync(cssPath, 'utf-8');
    if (cssContent.includes('.card-hairline') && cssContent.includes('.bento-card')) {
        pass(`assets/css/style.css exists (${fs.statSync(cssPath).size} bytes) & defines .card-hairline and .bento-card`);
    } else {
        fail('assets/css/style.css missing .card-hairline or .bento-card rules');
    }
} else {
    fail('assets/css/style.css not found or empty');
}

// 4. Validate JS files syntax
const jsFiles = [
    path.join(baseDir, 'assets', 'js', 'tailwind.config.js'),
    path.join(baseDir, 'assets', 'js', 'motion.js'),
    path.join(baseDir, 'assets', 'js', 'main.js')
];

for (const jsFile of jsFiles) {
    if (fs.existsSync(jsFile)) {
        const jsCode = fs.readFileSync(jsFile, 'utf-8');
        try {
            if (jsFile.includes('tailwind.config.js')) {
                new vm.Script('var tailwind = {}; ' + jsCode);
            } else {
                new vm.Script(jsCode);
            }
            pass(`${path.relative(baseDir, jsFile)} parsed with 0 syntax errors`);
        } catch (e) {
            fail(`${path.relative(baseDir, jsFile)} syntax error: ${e.message}`);
        }
    } else {
        fail(`${path.relative(baseDir, jsFile)} not found`);
    }
}

// 5. Validate inline scripts in index.html
const inlineScripts = [...html.matchAll(/<script\b(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)];
inlineScripts.forEach((m, idx) => {
    try {
        new vm.Script(m[1]);
        pass(`Inline <script> #${idx + 1} (Netlify Badge Remover) parsed with 0 syntax errors`);
    } catch (e) {
        fail(`Inline <script> #${idx + 1} syntax error: ${e.message}`);
    }
});

// 6. Check GSAP synchronized selectors
if (html.includes('id="experience-timeline"') && html.includes('id="timeline-cable-fill"') && html.includes('exp-card') && html.includes('contact-card')) {
    pass('GSAP motion selectors (experience-timeline, timeline-cable-fill, exp-card, contact-card) synchronized');
} else {
    fail('Missing synchronized GSAP selectors in index.html');
}

// 7. Check asset references resolve
const assetRefs = [...html.matchAll(/(?:src|href|data-src|content)=["'](assets\/[^"']+)["']/g)].map(m => m[1]);
let allAssetsFound = true;
for (const ref of assetRefs) {
    const cleanRef = ref.split('?')[0];
    const decoded = decodeURIComponent(cleanRef);
    const full = path.join(baseDir, decoded.replace(/\//g, '\\'));
    if (!fs.existsSync(full)) {
        allAssetsFound = false;
        fail(`Asset missing on disk: ${decoded}`);
    }
}
if (allAssetsFound) {
    pass(`All ${assetRefs.length} referenced assets resolve to files on disk`);
}

console.log('\n====================================================');
if (errors === 0) {
    console.log('>>> BUILD SUCCESS: Static portfolio verified with 0 errors! <<<');
    console.log('====================================================\n');
    process.exit(0);
} else {
    console.error(`>>> BUILD FAILED: ${errors} error(s) found! <<<`);
    console.log('====================================================\n');
    process.exit(1);
}
