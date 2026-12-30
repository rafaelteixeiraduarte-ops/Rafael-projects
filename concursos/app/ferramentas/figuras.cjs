// Gera figuras.webp (folha com as figuras dos mapas), icones.js e os ícones do app.
// Uso: node figuras.cjs figs.json pasta-do-phosphor
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const A=path.join(__dirname,'..'),figs=JSON.parse(fs.readFileSync(process.argv[2])),P=process.argv[3];
const N='calendar-check book-open-text pencil-line list-checks x check arrow-left arrow-right eye eye-slash timer cards notebook tree-structure exam copy caret-right grid-nine arrow-counter-clockwise'.split(' ');
const I={};for(const n of N)I[n]=fs.readFileSync(`${P}/assets/bold/${n}-bold.svg`,'utf8').replace(/^<svg[^>]*>|<\/svg>\s*$/g,'');
fs.writeFileSync(A+'/icones.js','// Ícones Phosphor (MIT)\nwindow.I='+JSON.stringify(I,null,1)+';\n');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1440,height:1440}});
await p.setContent('<style>body{margin:0;display:grid;grid-template-columns:repeat(15,96px);grid-auto-rows:96px}svg{width:88px;height:88px;margin:4px}</style>'+figs.map((s,i)=>s.replace(/id="([^"]+)"/g,`id="z${i}_$1"`).replace(/url\(#/g,`url(#z${i}_`).replace(/href="#/g,`href="#z${i}_`)).join(''));
await p.screenshot({path:'/tmp/figuras.png',omitBackground:true});execFileSync('ffmpeg',['-loglevel','error','-y','-i','/tmp/figuras.png','-c:v','libwebp','-quality','82',A+'/figuras.webp']);
const q=await b.newPage();for(const [n,s,r] of [['icone-512',512,0],['icone-192',192,0],['apple-touch-icon',180,0]]){await q.setViewportSize({width:s,height:s});
await q.goto('file://'+A+'/ferramentas/vazio.html');await q.setContent(`<base href="file://${A}/"><style>@font-face{font-family:G;src:url(data:font/woff2;base64,${fs.readFileSync(A+'/fontes/gabarito.woff2','base64')});font-weight:400 900}body{margin:0;background:#17233f;height:100vh;display:grid;place-items:center;color:#fff}b{font:800 ${s*.74}px/.7 G;position:relative;top:-${s*.03}px}b::before{content:"";position:absolute;left:.13em;top:-.1em;width:.34em;height:.115em;background:#ff6a4d;transform:rotate(-38deg);border-radius:.03em}</style><b>e</b>`);await q.evaluate(()=>document.fonts.ready);await q.waitForTimeout(150);await q.screenshot({path:`${A}/icones/${n}.png`})}
await b.close()})()
