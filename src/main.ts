import { chapters, questions, trueFalseItems, memoryPairs, matchPairs, relationPairs, wordSearchWords } from './content';
import { setAudioScene, playAnswerCue, playPairCue, unlockAudio } from './audio';
import './style.css';
import './mobile-android.css';

type Screen = 'home'|'study'|'chapter'|'review'|'games'|'difficulty'|'quiz'|'results'|'truefalse'|'memory'|'match'|'relations'|'wordsearch'|'crossword'|'progress'|'settings';
type Level = 'easy'|'normal'|'hard';
type Progress = { games:number; completed:number; correct:number; best:number; lastScore:number; byChapter:Record<string,number> };
const root = document.querySelector<HTMLDivElement>('#app')!;
window.addEventListener('pointerdown',()=>unlockAudio(),{once:true});
const levelConfig:Record<Level,{label:string;time:number;lives:number;hint:number}> = {
  easy:{label:'Fácil',time:90,lives:3,hint:3}, normal:{label:'Normal',time:60,lives:3,hint:2}, hard:{label:'Difícil',time:35,lives:2,hint:1}
};
const icon = (name:string) => ({home:'⌂',book:'▤',game:'◈',chart:'▥',trophy:'✦',settings:'⚙',back:'←',arrow:'→',clock:'◷',heart:'♥',bulb:'✧',check:'✓',close:'×'} as Record<string,string>)[name]||'•';
let screen:Screen='home', selectedChapter=0, selectedSection=0, selectedLevel:Level='normal', sourceScreen:Screen='home';
let quiz:{items:number[];index:number;score:number;lives:number;time:number;hintLeft:number;hintShown:boolean;answered:boolean;selected:number|null;timer:number|null;log:{q:number;ok:boolean}[]} | null=null;
let tfIndex=0, tfScore=0, tfSelected:boolean|null=null;
let memoryDeck:{id:number;label:string;pair:number;kind:number;matched:boolean;flipped:boolean}[]=[], memoryOpen:number[]=[];
let matchIndex=0, matchSelected:number|null=null, matchScore=0;
let relationSelected:string[]=[];
let wordSelection:string[]=[];
const defaultProgress:Progress={games:0,completed:0,correct:0,best:0,lastScore:0,byChapter:{}};
let progress:Progress=loadProgress();
function loadProgress():Progress{try{return {...defaultProgress,...JSON.parse(localStorage.getItem('educamov-progress')||'{}')};}catch{return {...defaultProgress};}}
function saveProgress(){localStorage.setItem('educamov-progress',JSON.stringify(progress));}
function esc(s:string){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));}
function go(next:Screen){stopTimer();screen=next;render();}
function stopTimer(){if(quiz?.timer!==null&&quiz?.timer!==undefined){window.clearInterval(quiz.timer);if(quiz)quiz.timer=null;}}
function navItem(id:Screen,label:string,ico:string){return `<button class="nav-item ${screen===id?'active':''}" data-screen="${id}"><span>${ico}</span><b>${label}</b></button>`;}
function header(kicker:string,title:string,subtitle=''){return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1>${subtitle?`<p>${subtitle}</p>`:''}</div><button class="icon-button back-button" data-action="back" aria-label="Voltar">←</button></div>`;}
function home(){return `
<section class="home-screen">
  <div class="hero-panel">
    <div class="hero-text"><span class="eyebrow">MOVIMENTO E APRENDIZAGEM · 6º ANO</span>
      <h1>Aprender também<br><em>é se movimentar.</em></h1>
      <p>Seu caderno de Educação Física para revisar os capítulos 7 a 12 e chegar mais confiante à prova de recuperação.</p>
      <div class="hero-actions"><button class="btn btn-green" data-screen="study">Começar a estudar <span>→</span></button><button class="btn btn-light" data-action="quick-quiz">Fazer um quiz</button></div>
    </div>
    <div class="hero-art"><img src="/brand/icon-1024.png" alt="Ícone Educação Física"/></div>
    <div class="hero-foot"><span>6 capítulos</span><span>60 questões</span><span>7 jogos educativos</span><span>Progresso salvo no aparelho</span></div>
  </div>
  <div class="home-lower">
    <div class="section-top"><div><span class="eyebrow">SUA JORNADA</span><h2>Escolha por onde começar</h2></div><button class="text-link" data-screen="progress">Ver progresso →</button></div>
    <div class="feature-grid">
      <button class="feature-card study-feature" data-screen="study"><span class="feature-icon">▤</span><b>Caderno de estudos</b><small>Leia os seis capítulos completos, com explicações e comparações.</small><span class="feature-bottom">Abrir matéria →</span></button>
      <button class="feature-card quiz-feature" data-action="quick-quiz"><span class="feature-icon">✦</span><b>Quiz principal</b><small>60 perguntas com níveis de dificuldade, tempo, vidas e dicas.</small><span class="feature-bottom">Treinar agora →</span></button>
      <button class="feature-card games-feature" data-screen="games"><span class="feature-icon">◈</span><b>Jogos educativos</b><small>Pratique associando termos, memória, palavras e conceitos.</small><span class="feature-bottom">Ver jogos →</span></button>
    </div>
  </div>
</section>`;}
function study(){return `${header('CADERNO DE ESTUDOS','Escolha um capítulo','Os seis capítulos estão organizados em dois livros. Selecione um módulo para abrir o conteúdo.')}
<div class="study-book-label">LIVRO 1 · CAPÍTULOS 7 A 9</div><div class="chapter-grid study-overview-grid">${chapters.slice(0,3).map((c,i)=>chapterCard(c,i)).join('')}</div>
<div class="study-book-label">LIVRO 2 · CAPÍTULOS 10 A 12</div><div class="chapter-grid study-overview-grid">${chapters.slice(3).map((c,i)=>chapterCard(c,i+3)).join('')}</div>
<div class="study-footer-note">6 módulos · ${chapters.reduce((n,c)=>n+c.sections.length,0)} tópicos de estudo · navegação lateral por tópico</div>`;}
function chapterCard(c:any,i:number){return `<button class="chapter-card" data-chapter="${i}"><div class="chapter-card-top"><span class="chapter-icon">${c.icon}</span><span>CAPÍTULO ${c.number}</span></div><h3>${esc(c.title)}</h3><p>${esc(c.intro)}</p><div class="chapter-card-foot"><span>${c.sections.length} tópicos</span><b>Estudar →</b></div></button>`;}
function chapter(){const c=chapters[selectedChapter];const special=selectedSection>=c.sections.length;const title=special?(selectedSection===c.sections.length?'Comparações importantes':'O que memorizar'):c.sections[selectedSection]?.[0]||c.sections[0][0];
const body=special?(selectedSection===c.sections.length?(c.comparisons?.length?`<div class="chapter-compare-list">${c.comparisons.map((p:any)=>`<article class="chapter-compare"><b>${esc(p[0])}</b><p>${esc(p[1])}</p></article>`).join('')}</div>`:'<p>Este capítulo não possui comparações adicionais no resumo.</p>'):`<div class="chapter-remember"><span>✦ O QUE PRECISA MEMORIZAR</span><p>${esc(c.remember)}</p></div>`):`<ul class="chapter-topic-list">${(c.sections[selectedSection]?.[1]||[]).map((p:string)=>`<li>${esc(p)}</li>`).join('')}</ul>`;
return `${header(`CAPÍTULO ${c.number} · ${c.book.toUpperCase()}`,c.title,c.intro)}
<div class="chapter-workspace"><aside class="chapter-module-nav"><div class="chapter-module-heading">MÓDULOS</div>${c.sections.map((item:any,i:number)=>`<button class="chapter-module-button ${selectedSection===i?'active':''}" data-section="${i}"><span>${String(i+1).padStart(2,'0')}</span><b>${esc(item[0])}</b></button>`).join('')}
<button class="chapter-module-button ${selectedSection===c.sections.length?'active':''}" data-section="${c.sections.length}"><span>✦</span><b>Comparações</b></button><button class="chapter-module-button ${selectedSection===c.sections.length+1?'active':''}" data-section="${c.sections.length+1}"><span>✓</span><b>Memorizar</b></button></aside>
<section class="chapter-reading-panel"><div class="chapter-reading-top"><span class="eyebrow">CAPÍTULO ${c.number} · MÓDULO</span><span class="chapter-topic-count">${Math.min(selectedSection+1,c.sections.length)} / ${c.sections.length}</span></div><h2>${esc(title)}</h2>${body}
<div class="chapter-reading-controls"><button class="btn btn-outline" data-action="chapter-topic-prev" ${selectedSection===0?'disabled':''}>← Anterior</button><button class="btn btn-green" data-action="chapter-topic-next">${selectedSection>=c.sections.length+1?'Concluir':'Próximo tópico →'}</button></div></section></div>
<div class="chapter-bottom-controls"><button class="btn btn-outline" data-action="chapter-prev" ${selectedChapter===0?'disabled':''}>← Capítulo anterior</button><button class="btn btn-green" data-action="chapter-quiz">Revisar capítulo →</button><button class="btn btn-outline" data-action="chapter-next" ${selectedChapter===5?'disabled':''}>Próximo capítulo →</button></div>`;}
function review(){return `${header('REVISÃO GERAL','O que não pode esquecer','Revise as diferenças que costumam confundir e os nomes e datas mais importantes.')}
<div class="review-grid">
${[
['Atividade física × exercício físico','Atividade física é qualquer movimento que aumenta o gasto de energia. Exercício físico é planejado, organizado e repetitivo.'],
['Aeróbio × anaeróbio','Aeróbio geralmente tem maior duração e utiliza oxigênio. Anaeróbio é curto e intenso.'],
['Locking × popping','Locking usa travamentos e paradas repentinas. Popping usa contração e relaxamento muscular.'],
['Capoeira Angola × Regional','Angola é associada ao Mestre Pastinha; Regional foi sistematizada pelo Mestre Bimba.'],
['Luta × briga','Luta tem regras, técnicas e controle. Briga não possui a mesma organização.'],
['Capoeira × huka-huka','Capoeira mistura luta, dança, música e ritmo. Huka-huka é luta indígena de agarramento e desequilíbrio.'],
['Speed × freestyle','No parkour, speed busca menor tempo; freestyle valoriza criatividade e execução.'],
['Modalidades do slackline','Highline: altura; trickline: manobras; longline: fita longa; speedline: tempo; waterline: água; yogaline: yoga; rodeoline: maior balanço.']
].map((x,i)=>`<article class="review-card"><span>0${i+1}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></article>`).join('')}
</div>
<section class="dates-card"><span class="eyebrow">DATAS E NOMES HISTÓRICOS</span><div class="date-list">${[
['Década de 1970','Hip-hop surge no Bronx, Nova York.'],['1969','Surgimento do locking, associado a Don Campbell.'],['Década de 1970','Popping se desenvolve na Califórnia, associado a Boogaloo Sam.'],['1989','Lançamento de Funk Brasil, de DJ Marlboro.'],['1980','Alvaro Romano cria a ginástica natural.'],['Por volta de 1980','Parkour surge na França, desenvolvido por David Belle.'],['Década de 1980','Slackline surge entre escaladores de Yosemite.']
].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>`;}
function games(){const items=[['Verdadeiro ou falso','Avalie afirmações e aprenda com a explicação.','✓','truefalse'],['Jogo da memória','Encontre pares de conceitos e definições.','▦','memory'],['Associar pergunta e resposta','Ligue cada pergunta à resposta correta.','↔','match'],['Relacionar colunas','Associe termos às suas definições.','⇄','relations'],['Caça-palavras','Encontre palavras-chave da matéria.','⌕','wordsearch'],['Palavras cruzadas','Complete conceitos com as pistas.','▤','crossword']];return `${header('APRENDER JOGANDO','Jogos educativos','Pratique a matéria de um jeito diferente.')}
<div class="games-grid">${items.map((x,i)=>`<button class="game-tile" data-game="${x[3]}"><span class="game-number">JOGO 0${i+1}</span><span class="game-emoji">${x[2]}</span><h3>${x[0]}</h3><p>${x[1]}</p><b>Jogar →</b></button>`).join('')}</div>
<div class="callout"><b>Quiz principal</b><p>São 60 questões dos seis capítulos, com escolha de capítulo e nível de dificuldade.</p><button class="btn btn-green" data-action="quick-quiz">Iniciar quiz →</button></div>`;}
function difficulty(){return `${header('QUIZ PRINCIPAL','Escolha a dificuldade','As perguntas são embaralhadas e vêm dos capítulos selecionados.')}
<div class="difficulty-grid">${(['easy','normal','hard'] as Level[]).map(l=>`<button class="difficulty-card ${selectedLevel===l?'chosen':''}" data-level="${l}"><span>${l==='easy'?'✧':l==='normal'?'✦✦':'✦✦✦'}</span><small>NÍVEL</small><h2>${levelConfig[l].label}</h2><p>${levelConfig[l].time} segundos por pergunta</p><div>${'♥'.repeat(levelConfig[l].lives)}<small> ${levelConfig[l].lives} vidas</small></div></button>`).join('')}</div>
<div class="quiz-start"><p>Escolha um capítulo ou pratique todos os seis.</p><div class="select-row"><label for="quiz-chapter">Conteúdo</label><select id="quiz-chapter"><option value="all">Todos os capítulos · 60 questões</option>${chapters.map((c,i)=>`<option value="${c.number}" ${selectedChapter===i?'selected':''}>Capítulo ${c.number} · ${esc(c.title)}</option>`).join('')}</select></div><button class="btn btn-green btn-wide" data-action="start-quiz">Começar quiz →</button></div>`;}
function startQuiz(chapterNumber:number|null=null){stopTimer();const list=questions.filter(q=>chapterNumber===null||q.chapter===chapterNumber).map(q=>q.id);shuffle(list);quiz={items:list,index:0,score:0,lives:levelConfig[selectedLevel].lives,time:levelConfig[selectedLevel].time,hintLeft:levelConfig[selectedLevel].hint,hintShown:false,answered:false,selected:null,timer:null,log:[]};screen='quiz';render();startTimer();}
function startTimer(){if(!quiz||quiz.answered)return;quiz.timer=window.setInterval(()=>{if(!quiz)return;quiz.time--;if(quiz.time<=0){quiz.time=0;answer(-1);}else updateQuizStatus();},1000);}
function currentQuestion(){return quiz?questions.find(q=>q.id===quiz!.items[quiz!.index])!:undefined;}
function quizScreen(){if(!quiz)return '';const q=currentQuestion()!;const pct=(quiz.index/quiz.items.length)*100;return `<div class="quiz-stage"><div class="quiz-top"><div><span class="eyebrow">CAPÍTULO ${q.chapter} · ${esc(q.topic.toUpperCase())}</span><h1>Hora de praticar!</h1></div><button class="icon-button" data-action="quit-quiz">×</button></div>
<div class="quiz-metrics"><span>QUESTÃO <b>${quiz.index+1}</b> / ${quiz.items.length}</span><span>⏱ <b id="timer">${quiz.time}</b>s</span><span>♥ <b>${quiz.lives}</b></span><span>✦ <b>${quiz.score}</b> pts</span></div>
<div class="progress-track"><i style="width:${pct}%"></i></div><div class="question-card"><span class="eyebrow">ESCOLHA A MELHOR RESPOSTA</span><h2>${esc(q.question)}</h2>
<div class="answers">${q.options.map((o,i)=>`<button class="answer ${quiz!.selected===i?'selected':''} ${quiz!.answered&&i===q.answer?'correct':''} ${quiz!.answered&&quiz!.selected===i&&i!==q.answer?'wrong':''}" data-answer="${i}" ${quiz!.answered?'disabled':''}><span>${String.fromCharCode(65+i)}</span>${esc(o)}</button>`).join('')}</div>
${quiz.hintShown?`<div class="hint-box">Dica: ${esc(q.hint)}</div>`:''}
${quiz.answered?`<div class="explanation ${quiz.selected===q.answer?'good':'bad'}"><b>${quiz.selected===q.answer?'Muito bem!':'Vamos aprender com essa.'}</b><p>${esc(q.explanation)}</p><button class="btn btn-green" data-action="next-question">${quiz.index===quiz.items.length-1?'Ver resultado':'Próxima pergunta →'}</button></div>`:''}</div>
<div class="quiz-tools"><button class="tool-button" data-action="hint" ${quiz.hintLeft<=0||quiz.answered?'disabled':''}>✧ Dica (${quiz.hintLeft})</button><button class="tool-button" data-action="skip" ${quiz.answered?'disabled':''}>Pular questão →</button></div></div>`;}
function answer(choice:number){if(!quiz||quiz.answered)return;stopTimer();const q=currentQuestion()!;quiz.selected=choice;quiz.answered=true;const ok=choice===q.answer;playAnswerCue(ok,'quiz');quiz.log.push({q:q.id,ok});if(ok)quiz.score+=10;else quiz.lives--;render();if(quiz.lives<=0&&!ok){/* explanation remains visible; next button ends game */}}
function nextQuestion(){if(!quiz)return;if(quiz.index>=quiz.items.length-1||quiz.lives<=0){finishQuiz();return;}quiz.index++;quiz.time=levelConfig[selectedLevel].time;quiz.hintShown=false;quiz.answered=false;quiz.selected=null;render();startTimer();}
function finishQuiz(){if(!quiz)return;stopTimer();const qz=quiz;const correct=qz.log.filter(x=>x.ok).length;progress.games++;progress.completed+=qz.log.length;progress.correct+=correct;progress.lastScore=correct;progress.best=Math.max(progress.best,correct);qz.log.forEach((r)=>{if(r.ok){const ch=String(questions.find(q=>q.id===r.q)?.chapter);progress.byChapter[ch]=(progress.byChapter[ch]||0)+1;}});saveProgress();screen='results';render();}
function results(){const total=quiz?.log.length||0,ok=quiz?.log.filter(x=>x.ok).length||0;return `${header('RESULTADO DO TREINO','Você está evoluindo!','Veja como foi sua rodada e revise as respostas.')}
<div class="result-card"><div class="result-score">${ok}<small>/${total}</small></div><h2>${ok===total?'Excelente trabalho!':ok>=total/2?'Bom esforço! Continue praticando.':'Cada tentativa ensina algo novo.'}</h2><p>${total?Math.round(ok/total*100):0}% de acertos nesta rodada</p><div class="result-actions"><button class="btn btn-green" data-action="play-again">Jogar novamente</button><button class="btn btn-outline" data-screen="study">Voltar a estudar</button></div></div>`;}
function tfScreen(){const item=trueFalseItems[tfIndex];return `${header('JOGO 01 · VERDADEIRO OU FALSO',`Afirmação ${tfIndex+1} de ${trueFalseItems.length}`,'Leia com atenção e escolha se está correta ou incorreta.')}
<div class="game-question-card"><p>${esc(item.text)}</p><div class="tf-actions"><button class="btn btn-green" data-tf="true" ${tfSelected!==null?'disabled':''}>✓ Verdadeiro</button><button class="btn btn-brown" data-tf="false" ${tfSelected!==null?'disabled':''}>✕ Falso</button></div>${tfSelected!==null?`<div class="explanation ${tfSelected===item.answer?'good':'bad'}"><b>${tfSelected===item.answer?'Acertou!':'Vamos corrigir.'}</b><p>${esc(item.why)}</p><button class="btn btn-green" data-action="tf-next">${tfIndex===trueFalseItems.length-1?'Ver resultado':'Próxima →'}</button></div>`:''}<div class="game-progress">Acertos nesta rodada: ${tfScore}</div></div>`;}
function startTF(){tfIndex=0;tfScore=0;tfSelected=null;screen='truefalse';render();}
function nextTF(){if(tfSelected===trueFalseItems[tfIndex].answer)tfScore++;tfIndex++;tfSelected=null;if(tfIndex>=trueFalseItems.length){progress.games++;progress.completed+=trueFalseItems.length;progress.correct+=tfScore;progress.best=Math.max(progress.best,tfScore);saveProgress();screen='games';alert(`Você acertou ${tfScore} de ${trueFalseItems.length} afirmações!`);}render();}
function startMemory(){memoryOpen=[];memoryDeck=[];memoryPairs.forEach((p,i)=>{memoryDeck.push({id:i*2,label:p[0],pair:i,kind:0,matched:false,flipped:false},{id:i*2+1,label:p[1],pair:i,kind:1,matched:false,flipped:false});});shuffle(memoryDeck);screen='memory';render();}
function memoryScreen(){return `${header('JOGO 02 · MEMÓRIA','Encontre os pares','Toque em duas cartas para combinar o conceito e sua definição.')}
<div class="memory-grid">${memoryDeck.map((c,i)=>`<button class="memory-card ${c.flipped?'flipped':''} ${c.matched?'matched':''}" data-memory="${i}">${c.flipped||c.matched?esc(c.label):'?'}</button>`).join('')}</div><div class="game-progress">${memoryDeck.filter(c=>c.matched).length/2} de ${memoryPairs.length} pares encontrados</div>`;}
function flipMemory(i:number){const c=memoryDeck[i];if(c.flipped||c.matched||memoryOpen.length>=2)return;c.flipped=true;memoryOpen.push(i);if(memoryOpen.length===2){const [a,b]=memoryOpen.map(x=>memoryDeck[x]);if(a.pair===b.pair){playPairCue(true);a.matched=b.matched=true;memoryOpen=[];}else{playPairCue(false);window.setTimeout(()=>{a.flipped=b.flipped=false;memoryOpen=[];render();},750);}}render();}
function startMatch(){matchIndex=0;matchScore=0;matchSelected=null;screen='match';render();}
function matchScreen(){const p=matchPairs[matchIndex];return `${header('JOGO 03 · ASSOCIAR','Pergunta e resposta',`Par ${matchIndex+1} de ${matchPairs.length}. Escolha a resposta correta.`)}
<div class="game-question-card"><span class="eyebrow">PERGUNTA</span><h2>${esc(p[0])}</h2><div class="match-options">${shuffleCopy(matchPairs.map(x=>x[1])).slice(0,4).concat(p[1]).filter((x,i,a)=>a.indexOf(x)===i).sort(()=>Math.random()-.5).map((x,i)=>`<button class="answer" data-match="${esc(x)}">${esc(x)}</button>`).join('')}</div><div class="game-progress">Acertos: ${matchScore}</div></div>`;}
function chooseMatch(value:string){const correct=value===matchPairs[matchIndex][1];playAnswerCue(correct,'match');if(correct)matchScore++;matchIndex++;if(matchIndex>=matchPairs.length){progress.games++;progress.completed+=matchPairs.length;progress.correct+=matchScore;progress.best=Math.max(progress.best,matchScore);saveProgress();alert(`Você acertou ${matchScore} de ${matchPairs.length}!`);screen='games';}render();}
function startRelations(){relationSelected=[];screen='relations';render();}
function relationsScreen(){const terms=shuffleCopy(relationPairs.map(x=>x[0]));const defs=shuffleCopy(relationPairs.map(x=>x[1]));return `${header('JOGO 04 · RELACIONAR COLUNAS','Conecte os conceitos','Selecione um termo e depois sua definição.')}
<div class="relations-layout"><div><span class="eyebrow">TERMOS</span>${terms.map((x,i)=>`<button class="relation-item ${relationSelected[0]===x?'chosen':''}" data-term="${esc(x)}">${esc(x)}</button>`).join('')}</div><div><span class="eyebrow">DEFINIÇÕES</span>${defs.map((x,i)=>`<button class="relation-item" data-definition="${esc(x)}">${esc(x)}</button>`).join('')}</div></div><div class="game-progress">Conecte cada par. A validação aparece ao selecionar os dois lados.</div>`;}
function startWord(){wordSelection=[];screen='wordsearch';render();}
function wordScreen(){return `${header('JOGO 05 · CAÇA-PALAVRAS','Encontre as palavras','Marque as palavras abaixo no quadro. Nesta versão, selecione a palavra encontrada na lista.')}
<div class="word-grid">${wordSearchWords.map((w,i)=>`<button class="word-chip ${wordSelection.includes(w)?'found':''}" data-word="${w}">${w}</button>`).join('')}</div><div class="game-progress">${wordSelection.length} de ${wordSearchWords.length} palavras encontradas</div>`;}
function startCross(){screen='crossword';render();}
function crosswordScreen(){const prompts=[['Movimento fundamental da capoeira','GINGA'],['Estilo de dança com travamentos','LOCKING'],['Luta indígena do Alto Xingu','HUKAHUKA'],['Prática corporal sobre fita flexível','SLACKLINE'],['Praticante masculino de parkour','TRACEUR']];return `${header('JOGO 06 · PALAVRAS CRUZADAS','Complete os conceitos','Digite a palavra que corresponde à pista.')}
<div class="cross-list">${prompts.map((p,i)=>`<label class="cross-item"><span>${i+1}. ${p[0]}</span><input data-cross="${i}" placeholder="Sua resposta" autocomplete="off" /></label>`).join('')}</div><button class="btn btn-green" data-action="check-crossword">Conferir respostas</button>`;}
function progressScreen(){const pct=progress.completed?Math.round(progress.correct/progress.completed*100):0;return `${header('SEU DESEMPENHO','Acompanhe seu progresso','Os dados ficam salvos somente neste aparelho.')}
<div class="stats-grid"><div><b>${progress.games}</b><span>partidas</span></div><div><b>${progress.completed}</b><span>respostas</span></div><div><b>${progress.correct}</b><span>acertos</span></div><div><b>${progress.best}</b><span>melhor rodada</span></div></div><div class="progress-card"><div><b>Taxa de acertos</b><strong>${pct}%</strong></div><div class="progress-track"><i style="width:${pct}%"></i></div><p>${progress.completed?'Continue praticando para melhorar seu resultado.':'Seu primeiro treino ainda está esperando por você!'}</p></div><div class="chapter-progress">${chapters.map(c=>`<div><span>Cap. ${c.number} · ${esc(c.title)}</span><b>${progress.byChapter[String(c.number)]||0} acertos</b></div>`).join('')}</div><button class="btn btn-outline" data-action="reset-progress">Zerar progresso deste aparelho</button>`;}
function settings(){return `${header('PREFERÊNCIAS','Configurações','Informações e opções do aplicativo.')}<div class="settings-card"><h2>EducaMov 6</h2><p>Movimento e Aprendizagem · Educação Física · 6º ano do Ensino Fundamental.</p><p>O conteúdo, as perguntas e o progresso funcionam localmente. Depois que o aplicativo é instalado, as áreas textuais e os jogos podem ser usados sem conta.</p><a href="/credits.txt" target="_blank" rel="noreferrer">Créditos e fontes de imagem</a><p class="small-muted">Versão inicial de desenvolvimento · 0.1.0</p></div>`;}
function render(){const body=({home,study,chapter,review,games,difficulty,quiz:quizScreen,results,truefalse:tfScreen,memory:memoryScreen,match:matchScreen,relations:relationsScreen,wordsearch:wordScreen,crossword:crosswordScreen,progress:progressScreen,settings} as any)[screen]();
root.innerHTML=`<div class="app-shell"><aside class="sidebar"><button class="brand" data-screen="home"><img src="/brand/pwa-icon-192.png" alt=""/><span><b>EducaMov <i>6</i></b><small>MOVIMENTO E APRENDIZAGEM</small></span></button><div class="nav-label">APRENDER</div>${navItem('study','Estudar matéria','▤')}${navItem('review','Revisão geral','✧')}${navItem('games','Jogos educativos','◈')}<div class="nav-label">ACOMPANHAR</div>${navItem('progress','Meu progresso','▥')}${navItem('settings','Configurações','⚙')}<div class="sidebar-note">EDUCAÇÃO FÍSICA<br/><b>6º ANO · RECUPERAÇÃO</b></div></aside><main class="main-area"><header class="mobile-top"><button data-screen="home"><img src="/brand/pwa-icon-192.png" alt=""/> EducaMov 6</button><span>EDUCAÇÃO FÍSICA</span></header><div class="content-area ${screen==='chapter'?'reading-area':''}">${body}</div></main><nav class="mobile-nav">${navItem('home','Início','⌂')}${navItem('study','Estudar','▤')}${navItem('games','Jogos','◈')}${navItem('progress','Progresso','▥')}</nav></div>`;
bindEvents(); setAudioScene(screen); if(screen==='quiz')updateQuizStatus();}
function updateQuizStatus(){const el=document.querySelector('#timer');if(el&&quiz)el.textContent=String(quiz.time);}
function shuffle<T>(a:T[]){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function shuffleCopy<T>(a:T[]){return shuffle([...a]);}
function bindEvents(){
root.querySelectorAll<HTMLElement>('[data-screen]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.screen as Screen)));
root.querySelectorAll<HTMLElement>('[data-chapter]').forEach(el=>el.addEventListener('click',()=>{selectedChapter=Number(el.dataset.chapter);selectedSection=0;go('chapter');}));
root.querySelectorAll<HTMLElement>('[data-section]').forEach(el=>el.addEventListener('click',()=>{selectedSection=Number(el.dataset.section);render();}));
root.querySelectorAll<HTMLElement>('[data-level]').forEach(el=>el.addEventListener('click',()=>{selectedLevel=el.dataset.level as Level;go('difficulty');}));
root.querySelectorAll<HTMLElement>('[data-game]').forEach(el=>el.addEventListener('click',()=>startGame(el.dataset.game!)));
root.querySelectorAll<HTMLElement>('[data-answer]').forEach(el=>el.addEventListener('click',()=>answer(Number(el.dataset.answer))));
root.querySelectorAll<HTMLElement>('[data-tf]').forEach(el=>el.addEventListener('click',()=>{tfSelected=el.dataset.tf==='true';playAnswerCue(tfSelected===trueFalseItems[tfIndex].answer,'truefalse');render();}));
root.querySelectorAll<HTMLElement>('[data-memory]').forEach(el=>el.addEventListener('click',()=>flipMemory(Number(el.dataset.memory))));
root.querySelectorAll<HTMLElement>('[data-match]').forEach(el=>el.addEventListener('click',()=>chooseMatch(el.dataset.match!)));
root.querySelectorAll<HTMLElement>('[data-term]').forEach(el=>el.addEventListener('click',()=>{relationSelected[0]=el.dataset.term!;render();}));
root.querySelectorAll<HTMLElement>('[data-definition]').forEach(el=>el.addEventListener('click',()=>{const term=relationSelected[0],def=el.dataset.definition!;if(!term){alert('Primeiro selecione um termo.');return;}const found=relationPairs.some(p=>p[0]===term&&p[1]===def);playAnswerCue(found,'relations');alert(found?'Par correto!':'Esse par não corresponde. Tente novamente.');if(found)relationSelected=[];}));
root.querySelectorAll<HTMLElement>('[data-word]').forEach(el=>el.addEventListener('click',()=>{const w=el.dataset.word!;if(!wordSelection.includes(w)){wordSelection.push(w);playAnswerCue(true,'wordsearch');}render();}));
root.querySelectorAll<HTMLElement>('[data-action]').forEach(el=>el.addEventListener('click',()=>action(el.dataset.action!)));
}
function startGame(id:string){if(id==='truefalse')startTF();else if(id==='memory')startMemory();else if(id==='match')startMatch();else if(id==='relations')startRelations();else if(id==='wordsearch')startWord();else if(id==='crossword')startCross();}
function action(a:string){switch(a){
case 'back':go(screen==='chapter'?'study':screen==='quiz'?'difficulty':screen==='results'?'games':'home');break;
case 'quick-quiz':selectedLevel='normal';go('difficulty');break;
case 'start-quiz':{const v=(document.querySelector('#quiz-chapter') as HTMLSelectElement)?.value||'all';startQuiz(v==='all'?null:Number(v));break;}
case 'chapter-quiz':startQuiz(chapters[selectedChapter].number);break;
case 'chapter-prev':selectedChapter=Math.max(0,selectedChapter-1);selectedSection=0;render();break;
case 'chapter-next':selectedChapter=Math.min(5,selectedChapter+1);selectedSection=0;render();break;
case 'chapter-topic-prev':selectedSection=Math.max(0,selectedSection-1);render();break;
case 'chapter-topic-next':if(selectedSection>=chapters[selectedChapter].sections.length+1){go('study');}else{selectedSection++;render();}break;
case 'hint':if(quiz&&quiz.hintLeft>0&&!quiz.answered){quiz.hintLeft--;quiz.hintShown=true;render();}break;
case 'skip':if(quiz&&!quiz.answered){stopTimer();quiz.log.push({q:currentQuestion()!.id,ok:false});quiz.lives--;if(quiz.lives<=0){quiz.answered=true;render();}else nextQuestion();}break;
case 'next-question':nextQuestion();break;
case 'quit-quiz':if(confirm('Deseja encerrar esta rodada?')){stopTimer();go('games');}break;
case 'play-again':startQuiz();break;
case 'tf-next':nextTF();break;
case 'check-crossword':{const inputs=Array.from(root.querySelectorAll<HTMLInputElement>('[data-cross]'));const ans=['GINGA','LOCKING','HUKAHUKA','SLACKLINE','TRACEUR'];const n=inputs.filter((x,i)=>x.value.trim().toUpperCase().replace(/[^A-Z]/g,'')===ans[i]).length;alert(`Você acertou ${n} de ${ans.length} pistas.`);break;}
case 'reset-progress':if(confirm('Zerar todo o progresso salvo neste aparelho?')){progress={...defaultProgress};saveProgress();render();}break;
}}
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));}
render();
