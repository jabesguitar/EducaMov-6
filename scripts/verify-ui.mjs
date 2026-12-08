import {readFileSync,existsSync} from 'node:fs';
const main=readFileSync(new URL('../src/main.ts',import.meta.url),'utf8');
const css=readFileSync(new URL('../src/style.css',import.meta.url),'utf8');
const sw=readFileSync(new URL('../public/sw.js',import.meta.url),'utf8');
const failures=[];
const has=(s,t,l)=>{if(!s.includes(t))failures.push(`${l}: ausente ${t}`);};
for(const s of ['home','study','chapter','review','games','difficulty','quiz','results','truefalse','memory','match','relations','wordsearch','crossword','progress','settings'])has(main,`'${s}'`,`tela ${s}`);
for(const a of ['start-quiz','hint','skip','next-question','reset-progress','check-crossword'])has(main,`case '${a}'`,`ação ${a}`);
has(main,'localStorage.setItem','persistência local');has(main,'navigator.serviceWorker.register','registro service worker');has(css,'--cream:#E9E0D0','paleta creme');has(css,'--brown:#4B342A','paleta marrom');has(css,'--green:#4C9A2A','paleta verde');has(css,'env(safe-area-inset-bottom)','safe area Android');has(sw,'caches.open','cache offline');
if(failures.length){console.error('UI checks failed:\n'+failures.map(x=>'- '+x).join('\n'));process.exit(1);}
console.log('OK: navegação, ações do quiz, paleta, armazenamento local, service worker e estilos responsivos encontrados.');
