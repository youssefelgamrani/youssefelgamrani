// Image de partage LinkedIn (1200 × 630) d'un case study : « node conversation/images.js deux-pannes ». Demande Google Chrome.
const fs = require('fs'), os = require('os'), path = require('path'), { execFileSync } = require('child_process');
const id = process.argv[2], D = require('./cas/' + id + '.js'), svg = fs.readFileSync(path.join(__dirname, 'cas', id + '.svg'), 'utf8').replace('.d{animation', '.x{animation');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'partage-'));
for (const l of ['fr', 'en']) {
  const page = path.join(tmp, l + '.html'), png = path.join(tmp, l + '.png');
  fs.writeFileSync(page, `<!DOCTYPE html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..900&display=block" rel="stylesheet">
<style>*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#15114A;color:#fff;font-family:Archivo;display:grid;grid-template-columns:640px 1fr;gap:30px;padding:60px 56px;align-items:center;overflow:hidden}
h1{font-weight:800;font-stretch:112%;font-size:68px;line-height:1;letter-spacing:-.035em;text-wrap:balance}p{font-weight:700;font-size:26px}div{height:100%;display:flex;flex-direction:column;justify-content:space-between}.t{color:#FFB81C}svg{width:100%}</style>
<div><p class="t">Case study</p><h1>${D[l].title}</h1><p>Youssef El Gamrani, AI Architect</p></div>${svg}`);
  execFileSync(CHROME, ['--headless=new', '--hide-scrollbars', '--window-size=1200,630', '--virtual-time-budget=6000', '--user-data-dir=' + path.join(tmp, 'p'), '--screenshot=' + png, 'file://' + page], { stdio: 'ignore', timeout: 60000 });
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '88', png, '--out', path.join(__dirname, 'cas', `${id}-${l}.jpg`)], { stdio: 'ignore' });
  console.log(`cas/${id}-${l}.jpg`);
}
fs.rmSync(tmp, { recursive: true, force: true });
