from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
mp=ROOT/'src/main.ts'; cp=ROOT/'src/style.css'
s=mp.read_text(encoding='utf-8'); css=cp.read_text(encoding='utf-8')
def once(old,new,label):
    global s
    if new in s: print(label+': já aplicado')
    elif old in s: s=s.replace(old,new,1); print(label+': aplicado')
    else: raise SystemExit('Trecho não encontrado: '+label+'; build interrompido para evitar alteração parcial.')

old="import { chapters, questions, trueFalseItems, memoryPairs, matchPairs, relationPairs, wordSearchWords } from './content';"
once(old,old+"\nimport { setAudioScene, playAnswerCue, playPairCue, unlockAudio } from './audio';",'integração de áudio')
once("const root = document.querySelector<HTMLDivElement>('#app')!;","const root = document.querySelector<HTMLDivElement>('#app')!;\nwindow.addEventListener('pointerdown',()=>unlockAudio(),{once:true});",'desbloqueio de áudio')
once("let screen:Screen='home', selectedChapter=0, selectedLevel:Level='normal', sourceScreen:Screen='home';","let screen:Screen='home', selectedChapter=0, selectedSection=0, selectedLevel:Level='normal', sourceScreen:Screen='home';",'estado do tópico')
a=s.index('function study(){'); b=s.index('function chapterCard(',a)
study='''function study(){return `${header('CADERNO DE ESTUDOS','Escolha um capítulo','Os seis capítulos estão organizados em dois livros. Selecione um módulo para abrir o conteúdo.')}
<div class="study-book-label">LIVRO 1 · CAPÍTULOS 7 A 9</div><div class="chapter-grid study-overview-grid">${chapters.slice(0,3).map((c,i)=>chapterCard(c,i)).join('')}</div>
<div class="study-book-label">LIVRO 2 · CAPÍTULOS 10 A 12</div><div class="chapter-grid study-overview-grid">${chapters.slice(3).map((c,i)=>chapterCard(c,i+3)).join('')}</div>
<div class="study-footer-note">6 módulos · ${chapters.reduce((n,c)=>n+c.sections.length,0)} tópicos de estudo · navegação lateral por tópico</div>`;}
'''
s=s[:a]+study+s[b:]
print('grade com os seis capítulos: aplicada')
a=s.index('function chapter(){'); b=s.index('function review(){',a)
chapter='''function chapter(){const c=chapters[selectedChapter];const special=selectedSection>=c.sections.length;const title=special?(selectedSection===c.sections.length?'Comparações importantes':'O que memorizar'):c.sections[selectedSection]?.[0]||c.sections[0][0];
const body=special?(selectedSection===c.sections.length?(c.comparisons?.length?`<div class="chapter-compare-list">${c.comparisons.map((p:any)=>`<article class="chapter-compare"><b>${esc(p[0])}</b><p>${esc(p[1])}</p></article>`).join('')}</div>`:'<p>Este capítulo não possui comparações adicionais no resumo.</p>'):`<div class="chapter-remember"><span>✦ O QUE PRECISA MEMORIZAR</span><p>${esc(c.remember)}</p></div>`):`<ul class="chapter-topic-list">${(c.sections[selectedSection]?.[1]||[]).map((p:string)=>`<li>${esc(p)}</li>`).join('')}</ul>`;
return `${header(`CAPÍTULO ${c.number} · ${c.book.toUpperCase()}`,c.title,c.intro)}
<div class="chapter-workspace"><aside class="chapter-module-nav"><div class="chapter-module-heading">MÓDULOS</div>${c.sections.map((item:any,i:number)=>`<button class="chapter-module-button ${selectedSection===i?'active':''}" data-section="${i}"><span>${String(i+1).padStart(2,'0')}</span><b>${esc(item[0])}</b></button>`).join('')}
<button class="chapter-module-button ${selectedSection===c.sections.length?'active':''}" data-section="${c.sections.length}"><span>✦</span><b>Comparações</b></button><button class="chapter-module-button ${selectedSection===c.sections.length+1?'active':''}" data-section="${c.sections.length+1}"><span>✓</span><b>Memorizar</b></button></aside>
<section class="chapter-reading-panel"><div class="chapter-reading-top"><span class="eyebrow">CAPÍTULO ${c.number} · MÓDULO</span><span class="chapter-topic-count">${Math.min(selectedSection+1,c.sections.length)} / ${c.sections.length}</span></div><h2>${esc(title)}</h2>${body}
<div class="chapter-reading-controls"><button class="btn btn-outline" data-action="chapter-topic-prev" ${selectedSection===0?'disabled':''}>← Anterior</button><button class="btn btn-green" data-action="chapter-topic-next">${selectedSection>=c.sections.length+1?'Concluir':'Próximo tópico →'}</button></div></section></div>
<div class="chapter-bottom-controls"><button class="btn btn-outline" data-action="chapter-prev" ${selectedChapter===0?'disabled':''}>← Capítulo anterior</button><button class="btn btn-green" data-action="chapter-quiz">Revisar capítulo →</button><button class="btn btn-outline" data-action="chapter-next" ${selectedChapter===5?'disabled':''}>Próximo capítulo →</button></div>`;}
'''
s=s[:a]+chapter+s[b:]
print('navegação lateral por tópico: aplicada')
once("root.querySelectorAll<HTMLElement>('[data-chapter]').forEach(el=>el.addEventListener('click',()=>{selectedChapter=Number(el.dataset.chapter);go('chapter');}));",
"root.querySelectorAll<HTMLElement>('[data-chapter]').forEach(el=>el.addEventListener('click',()=>{selectedChapter=Number(el.dataset.chapter);selectedSection=0;go('chapter');}));\nroot.querySelectorAll<HTMLElement>('[data-section]').forEach(el=>el.addEventListener('click',()=>{selectedSection=Number(el.dataset.section);render();}));",'cliques dos módulos')
once("bindEvents(); if(screen==='quiz')updateQuizStatus();}","bindEvents(); setAudioScene(screen); if(screen==='quiz')updateQuizStatus();}",'trilha por tela')
once("const ok=choice===q.answer;quiz.log.push({q:q.id,ok});","const ok=choice===q.answer;playAnswerCue(ok,'quiz');quiz.log.push({q:q.id,ok});",'som do quiz')
once("tfSelected=el.dataset.tf==='true';render();","tfSelected=el.dataset.tf==='true';playAnswerCue(tfSelected===trueFalseItems[tfIndex].answer,'truefalse');render();",'som verdadeiro/falso')
once("if(a.pair===b.pair){a.matched=b.matched=true;memoryOpen=[];}else{","if(a.pair===b.pair){playPairCue(true);a.matched=b.matched=true;memoryOpen=[];}else{playPairCue(false);",'som da memória')
once("function chooseMatch(value:string){if(value===matchPairs[matchIndex][1])matchScore++;","function chooseMatch(value:string){const correct=value===matchPairs[matchIndex][1];playAnswerCue(correct,'match');if(correct)matchScore++;",'som de associação')
once("const found=relationPairs.some(p=>p[0]===term&&p[1]===def);alert(found?","const found=relationPairs.some(p=>p[0]===term&&p[1]===def);playAnswerCue(found,'relations');alert(found?",'som de relacionar')
once("if(!wordSelection.includes(w))wordSelection.push(w);render();","if(!wordSelection.includes(w)){wordSelection.push(w);playAnswerCue(true,'wordsearch');}render();",'som de caça-palavras')
once("case 'chapter-prev':selectedChapter=Math.max(0,selectedChapter-1);render();break;","case 'chapter-prev':selectedChapter=Math.max(0,selectedChapter-1);selectedSection=0;render();break;",'navegação entre capítulos')
once("case 'chapter-next':selectedChapter=Math.min(5,selectedChapter+1);render();break;","case 'chapter-next':selectedChapter=Math.min(5,selectedChapter+1);selectedSection=0;render();break;\ncase 'chapter-topic-prev':selectedSection=Math.max(0,selectedSection-1);render();break;\ncase 'chapter-topic-next':if(selectedSection>=chapters[selectedChapter].sections.length+1){go('study');}else{selectedSection++;render();}break;",'navegação entre tópicos')
mp.write_text(s,encoding='utf-8')

marker='/* EducaMov 6: fixed viewport and lateral study module navigation */'
if marker not in css:
    css += '\\n' + '''
/* EducaMov 6: fixed viewport and lateral study module navigation */
html,body,#app{height:100%;min-height:0;overflow:hidden}
.app-shell{height:100dvh;min-height:0;overflow:hidden}
.main-area{height:100dvh;min-height:0;overflow:hidden;display:flex;flex-direction:column}
.content-area{height:100%;min-height:0;overflow:hidden;padding:clamp(12px,2vh,24px) clamp(15px,3vw,38px);max-width:1440px;width:100%;display:flex;flex-direction:column}
.page-heading{flex:0 0 auto;margin-bottom:8px}
.home-screen{height:100%;min-height:0;gap:10px;overflow:hidden}
.hero-panel{min-height:0;flex:1 1 55%;padding:clamp(15px,2.5vh,30px) 30px 48px}
.home-lower{flex:0 0 auto;gap:8px;min-height:0}
.feature-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.feature-card{min-height:clamp(95px,16vh,145px);padding:11px}
.study-book-label{font-size:10px;font-weight:800;letter-spacing:.15em;color:var(--green-dark);margin:3px 0 6px}
.study-overview-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 6px;min-height:0}
.study-overview-grid .chapter-card{min-height:clamp(100px,17vh,150px);padding:10px}
.study-overview-grid .chapter-card h3{font-size:16px;margin:7px 0 4px}
.study-overview-grid .chapter-card p{font-size:12px;line-height:1.4}
.study-footer-note{margin-top:auto;padding:6px 9px;border-radius:8px;background:rgba(76,154,42,.08);font-size:10px;color:var(--brown-soft)}
.chapter-workspace{display:grid;grid-template-columns:minmax(185px,25%) minmax(0,1fr);gap:11px;flex:1;min-height:0;overflow:hidden}
.chapter-module-nav{min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:4px;padding:8px;background:rgba(246,241,232,.72);border:1px solid var(--line);border-radius:12px}
.chapter-module-heading{font-size:10px;font-weight:800;letter-spacing:.15em;color:var(--green-dark);padding:5px 7px}
.chapter-module-button{display:flex;align-items:center;gap:7px;text-align:left;padding:8px 7px;min-height:34px;border:1px solid transparent;border-radius:8px;background:transparent;color:var(--brown)}
.chapter-module-button span{flex:0 0 22px;color:var(--green-dark);font-size:10px;font-weight:800}
.chapter-module-button b{font-size:12px;line-height:1.2}
.chapter-module-button.active{background:var(--green-pale);border-color:rgba(76,154,42,.25)}
.chapter-reading-panel{min-width:0;min-height:0;overflow:hidden;display:flex;flex-direction:column;background:var(--cream-hi);border:1px solid var(--line);border-radius:14px;padding:clamp(11px,1.7vh,19px)}
.chapter-reading-top{display:flex;justify-content:space-between;gap:8px;align-items:center}
.chapter-topic-count{font-size:10px;color:var(--brown-soft)}
.chapter-reading-panel h2{font:800 clamp(19px,2.1vw,26px) Manrope;margin:8px 0 10px}
.chapter-topic-list{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:clamp(7px,1.1vh,12px);overflow:hidden}
.chapter-topic-list li{font-size:clamp(14px,1.2vw,16px);line-height:1.48;color:var(--brown-soft)}
.chapter-compare-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;overflow:hidden}
.chapter-compare{padding:9px;border-radius:9px;background:#f0eadf;border:1px solid var(--line)}
.chapter-compare b{font-size:13px;color:var(--green-dark)}
.chapter-compare p{font-size:12px;line-height:1.35;margin:4px 0 0;color:var(--brown-soft)}
.chapter-remember{padding:13px;border-radius:10px;background:var(--green-pale)}
.chapter-remember span{font-size:10px;font-weight:800;color:var(--green-dark);letter-spacing:.1em}
.chapter-remember p{font-size:14px;line-height:1.5;margin:7px 0 0}
.chapter-reading-controls{display:flex;justify-content:space-between;gap:7px;margin-top:auto;padding-top:9px}
.chapter-bottom-controls{display:flex;justify-content:space-between;gap:7px;flex:0 0 auto;padding-top:7px}
.chapter-bottom-controls .btn{padding:8px 10px;font-size:11px}
.question-card h2{font-size:clamp(20px,2vw,24px)}
.answer{font-size:14px;line-height:1.5;min-height:60px}
@media(max-width:700px){
.content-area{height:calc(100dvh - 58px - env(safe-area-inset-bottom));padding:7px 10px 4px;overflow:hidden}
.home-screen{gap:7px}
.hero-panel{flex:0 0 44%;padding:11px 13px 32px;border-radius:13px}
.hero-panel h1{font-size:clamp(23px,6vw,30px);letter-spacing:-.9px;margin:6px 0 5px}
.hero-panel p{font-size:10px;line-height:1.3;max-width:72%;margin-bottom:4px}
.hero-actions{margin-top:6px;gap:5px}
.hero-actions .btn{padding:7px 8px;font-size:9px}
.hero-art{width:102px;height:105px;right:-5px;bottom:18px}
.hero-foot{left:12px;right:12px;bottom:6px;font-size:7px;gap:6px}
.home-lower{flex:1;min-height:0;gap:5px}
.section-top h2{font-size:14px}
.feature-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.feature-card{display:flex;min-height:0;height:100%;padding:7px 5px;border-radius:9px}
.feature-icon{width:24px;height:24px;font-size:13px;margin-bottom:4px}
.feature-card b{font-size:9px;line-height:1.12}
.feature-card small{font-size:7px;line-height:1.18;margin-top:3px}
.feature-bottom{font-size:7px;padding-top:4px}
.page-heading{margin-bottom:6px}
.page-heading h1{font-size:18px;margin:2px 0}
.page-heading p{font-size:9px;line-height:1.2}
.study-book-label{margin:2px 0 4px;font-size:8px}
.study-overview-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin-bottom:4px}
.study-overview-grid .chapter-card{min-height:0;height:clamp(98px,16vh,122px);padding:7px;border-radius:9px}
.study-overview-grid .chapter-card h3{font-size:11px;margin:4px 0 2px}
.study-overview-grid .chapter-card p{font-size:8px;line-height:1.18;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.study-overview-grid .chapter-card-foot{font-size:7px;padding-top:3px}
.study-overview-grid .chapter-card-top{font-size:7px}
.study-overview-grid .chapter-icon{font-size:15px}
.study-footer-note{font-size:7px;padding:4px}
.chapter-workspace{grid-template-columns:108px minmax(0,1fr);gap:5px}
.chapter-module-nav{padding:4px;gap:2px;border-radius:8px}
.chapter-module-heading{font-size:7px;padding:3px}
.chapter-module-button{min-height:31px;padding:4px 3px;gap:3px;border-radius:6px}
.chapter-module-button span{flex-basis:14px;font-size:7px}
.chapter-module-button b{font-size:8px;line-height:1.08}
.chapter-reading-panel{padding:7px;border-radius:8px}
.chapter-reading-top .eyebrow{font-size:6px}
.chapter-topic-count{font-size:7px}
.chapter-reading-panel h2{font-size:14px;line-height:1.16;margin:5px 0}
.chapter-topic-list{padding-left:13px;gap:5px}
.chapter-topic-list li{font-size:10px;line-height:1.28}
.chapter-compare-list{grid-template-columns:1fr;gap:4px}
.chapter-compare{padding:5px}
.chapter-compare b,.chapter-compare p{font-size:8px;line-height:1.18}
.chapter-remember{padding:7px}
.chapter-remember span{font-size:7px}
.chapter-remember p{font-size:10px;line-height:1.28}
.chapter-reading-controls{padding-top:4px;gap:3px}
.chapter-reading-controls .btn{font-size:7px;padding:6px 3px}
.chapter-bottom-controls{padding-top:4px;gap:3px}
.chapter-bottom-controls .btn{font-size:7px;padding:6px 3px}
.question-card h2{font-size:18px;line-height:1.4}
.answer{font-size:12px;min-height:51px}
.study-block li{font-size:14px;line-height:1.48}
}
'''
    cp.write_text(css,encoding='utf-8')
else:
    print('CSS fix já estava presente.')
