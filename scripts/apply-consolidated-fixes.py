from pathlib import Path
import re
ROOT=Path(__file__).resolve().parents[1]
main_path=ROOT/"src/main.ts"
css_path=ROOT/"src/style.css"
s=main_path.read_text(encoding="utf-8")
if "unlockAudio()" not in s:
    s=s.replace("const root = document.querySelector<HTMLDivElement>('#app')!;", "const root = document.querySelector<HTMLDivElement>('#app')!;\nwindow.addEventListener('pointerdown',()=>unlockAudio(),{once:true});", 1)
if "from './audio'" not in s:
    s="import { setAudioScene, playAnswerCue, playPairCue, toggleAudio, audioEnabled, unlockAudio } from './audio';\n"+s
changes=[]
def replace_once(old,new,label):
    global s
    if old in s:
        s=s.replace(old,new,1); changes.append(label)
    elif label not in changes:
        print("AVISO: marcador não encontrado:",label)
replace_once("bindEvents(); if(screen==='quiz')updateQuizStatus();}",
             "bindEvents(); setAudioScene(screen); if(screen==='quiz')updateQuizStatus();}","música por tela")
replace_once("<span>EDUCAÇÃO FÍSICA</span></header>",
             "<span>EDUCAÇÃO FÍSICA</span><button class=\"audio-toggle\" data-audio-toggle aria-label=\"Ativar ou desativar música\">${audioEnabled()?'♫':'♪̸'}</button></header>","controle de áudio")
replace_once("root.querySelectorAll<HTMLElement>('[data-action]').forEach(el=>el.addEventListener('click',()=>action(el.dataset.action!)));",
             "root.querySelectorAll<HTMLElement>('[data-action]').forEach(el=>el.addEventListener('click',()=>action(el.dataset.action!)));\nroot.querySelectorAll<HTMLElement>('[data-audio-toggle]').forEach(el=>el.addEventListener('click',()=>{const on=toggleAudio();el.textContent=on?'♫':'♪̸';el.setAttribute('aria-pressed',String(on));}));","botão de áudio")
replace_once("if(ok)quiz.score+=10;else quiz.lives--;render();",
             "playAnswerCue(ok,'quiz');if(ok)quiz.score+=10;else quiz.lives--;render();","som de acerto/erro do quiz")
replace_once("tfSelected=el.dataset.tf==='true';render();",
             "tfSelected=el.dataset.tf==='true';playAnswerCue(tfSelected===trueFalseItems[tfIndex].answer,'truefalse');render();","som verdadeiro/falso")
replace_once("function chooseMatch(value:string){if(value===matchPairs[matchIndex][1])matchScore++;",
             "function chooseMatch(value:string){const ok=value===matchPairs[matchIndex][1];playAnswerCue(ok,'match');if(ok)matchScore++;","som associação")
replace_once("if(a.pair===b.pair){a.matched=b.matched=true;memoryOpen=[];}else{",
             "if(a.pair===b.pair){playPairCue(true);a.matched=b.matched=true;memoryOpen=[];}else{playPairCue(false);","som memória")
replace_once("const found=relationPairs.some(p=>p[0]===term&&p[1]===def);alert(found?",
             "const found=relationPairs.some(p=>p[0]===term&&p[1]===def);playAnswerCue(found,'relations');alert(found?","som relacionar colunas")
replace_once("const n=inputs.filter((x,i)=>x.value.trim().toUpperCase().replace(/[^A-Z]/g,'')===ans[i]).length;alert(",
             "const n=inputs.filter((x,i)=>x.value.trim().toUpperCase().replace(/[^A-Z]/g,'')===ans[i]).length;playAnswerCue(n===ans.length,'crossword');alert(","som palavras cruzadas")
replace_once("if(!wordSelection.includes(w))wordSelection.push(w);render();",
             "if(!wordSelection.includes(w)){wordSelection.push(w);playAnswerCue(true,'wordsearch');}render();","som caça-palavras")
replace_once("<div class=\"book-label\">LIVRO 1</div>",
             "<div class=\"chapter-count-strip\"><b>6 capítulos disponíveis</b><span>Livro 1 · 7–9 &nbsp; | &nbsp; Livro 2 · 10–12</span></div><div class=\"book-label\">LIVRO 1</div>","indicador dos seis capítulos")
main_path.write_text(s,encoding="utf-8")

css=css_path.read_text(encoding="utf-8")
css += """
/* EducaMov 6 — legibilidade e navegação mobile */
.content-area{padding-bottom:calc(145px + env(safe-area-inset-bottom))}
.chapter-count-strip{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 15px;margin:4px 0 15px;border:1px solid var(--line);border-radius:12px;background:rgba(246,241,232,.82);font-size:12px;color:var(--brown-soft)}
.chapter-count-strip b{color:var(--green-dark);font-weight:800}
.audio-toggle{border:1px solid rgba(233,224,208,.25);border-radius:10px;background:rgba(233,224,208,.1);color:#f6f1e8;min-width:38px;height:34px;font-size:19px}
.study-block li{font-size:15px;line-height:1.72}
.study-block h2{font-size:21px}
.study-hero p,.compare-card p,.remember-card p{font-size:14px;line-height:1.7}
.chapter-card p{font-size:12px;line-height:1.58}
.chapter-card h3{font-size:17px}
.question-card h2{font-size:23px;line-height:1.5}
.answer{font-size:14px;line-height:1.55;min-height:66px}
.hint-box,.explanation p{font-size:14px;line-height:1.6}
.quiz-metrics{font-size:12px}
.tool-button{font-size:13px}
@media(max-width:700px){
 .content-area{padding:18px 15px calc(155px + env(safe-area-inset-bottom))}
 .chapter-count-strip{align-items:flex-start;flex-direction:column;font-size:12px}
 .chapter-grid{row-gap:12px}
 .chapter-card{min-height:198px;padding:14px}
 .chapter-card h3{font-size:16px;line-height:1.28}
 .chapter-card p{font-size:12px;line-height:1.55}
 .study-hero p{font-size:13px;line-height:1.6}
 .study-block{grid-template-columns:29px minmax(0,1fr);gap:10px;padding:17px 0}
 .study-block h2{font-size:18px}
 .study-block li{font-size:14px;line-height:1.7}
 .compare-card p,.remember-card p{font-size:13px;line-height:1.65}
 .question-card h2{font-size:19px;line-height:1.48}
 .answer{font-size:13px;line-height:1.5;min-height:56px;padding:12px}
 .quiz-metrics{font-size:10px;gap:8px}
 .hint-box,.explanation p{font-size:13px;line-height:1.55}
 .tool-button{font-size:12px}
 .audio-toggle{min-width:34px;height:32px}
}
"""
css_path.write_text(css,encoding="utf-8")
print("Patch aplicado:",", ".join(changes))
