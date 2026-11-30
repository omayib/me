// Pre-render contents/*.md and contents/config.yml into index.html so the page
// is readable without JavaScript (crawlers, link previews, AI tools).
// Usage: node scripts/build.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const { marked } = require(path.join(root, 'static/js/marked.min.js'));
const yaml = require(path.join(root, 'static/js/js-yaml.min.js'));

marked.use({ mangle: false, headerIds: false });

const indexPath = path.join(root, 'index.html');
let html = fs.readFileSync(indexPath, 'utf8');

const inject = (key, content) => {
    const re = new RegExp(`(<!-- build:${key} -->)[\\s\\S]*?(<!-- /build:${key} -->)`);
    if (!re.test(html)) throw new Error(`Missing marker build:${key} in index.html`);
    html = html.replace(re, (_, open, close) => `${open}${content}${close}`);
};

const config = yaml.load(fs.readFileSync(path.join(root, 'contents/config.yml'), 'utf8'));
for (const [key, value] of Object.entries(config)) {
    if (key === 'title') {
        html = html.replace(/<title id="title">[\s\S]*?<\/title>/, `<title id="title">${value}</title>`);
    } else {
        inject(key, value);
    }
}

const sections = [...html.matchAll(/<!-- build:([\w-]+)-md -->/g)].map(m => m[1]);
for (const name of sections) {
    const md = fs.readFileSync(path.join(root, 'contents', `${name}.md`), 'utf8');
    inject(`${name}-md`, '\n' + marked.parse(md));
}

fs.writeFileSync(indexPath, html);
console.log(`Rendered config + ${sections.length} sections: ${sections.join(', ')}`);
