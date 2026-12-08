type Scene = 'home'|'study'|'chapter'|'review'|'games'|'difficulty'|'quiz'|'results'|'truefalse'|'memory'|'match'|'relations'|'wordsearch'|'crossword'|'progress'|'settings';
type Track = { notes:number[]; bass:number[]; wave:OscillatorType; tempo:number };
const tracks:Record<Scene,Track>={
 home:{notes:[60,64,67,71,67,64,62,65],bass:[36,43,40,35],wave:'sine',tempo:720},
 study:{notes:[60,64,67,69,67,64,62,65],bass:[36,43,38,41],wave:'triangle',tempo:920},
 chapter:{notes:[62,65,69,72,69,65,64,67],bass:[38,45,41,36],wave:'sine',tempo:850},
 review:{notes:[64,67,71,74,71,67,65,69],bass:[40,47,43,38],wave:'triangle',tempo:760},
 games:{notes:[67,71,74,79,76,74,71,69],bass:[43,50,45,48],wave:'square',tempo:470},
 difficulty:{notes:[57,60,64,67,69,67,64,60],bass:[33,40,36,43],wave:'sawtooth',tempo:560},
 quiz:{notes:[64,67,69,72,69,67,65,69],bass:[40,45,41,36],wave:'triangle',tempo:620},
 results:{notes:[60,64,67,72,76,72,79,76],bass:[36,43,48,43],wave:'sine',tempo:430},
 truefalse:{notes:[65,69,72,76,72,69,67,71],bass:[41,48,43,47],wave:'square',tempo:560},
 memory:{notes:[60,67,64,72,69,76,72,79],bass:[36,43,40,47],wave:'sine',tempo:680},
 match:{notes:[62,66,69,74,71,69,66,64],bass:[38,45,42,47],wave:'triangle',tempo:540},
 relations:{notes:[64,69,71,76,73,71,68,66],bass:[40,47,44,49],wave:'triangle',tempo:590},
 wordsearch:{notes:[67,74,71,79,76,71,69,74],bass:[43,50,47,45],wave:'sine',tempo:520},
 crossword:{notes:[59,62,66,71,69,66,62,64],bass:[35,42,38,43],wave:'triangle',tempo:610},
 progress:{notes:[60,65,69,72,74,72,69,65],bass:[36,41,45,43],wave:'sine',tempo:820},
 settings:{notes:[55,59,62,67,64,62,59,57],bass:[31,38,35,40],wave:'sine',tempo:1000}
};
let ctx:AudioContext|null=null,master:GainNode|null=null,enabled=true,timer:number|null=null,step=0,active:Scene='home',started=false;
function ensure(){const AC=window.AudioContext||(window as any).webkitAudioContext;if(!enabled||!AC)return false;if(!ctx){ctx=new AC();master=ctx.createGain();master.gain.value=.085;master.connect(ctx.destination);}if(ctx.state==='suspended')void ctx.resume();started=true;return true;}
function hz(n:number){return 440*Math.pow(2,(n-69)/12);}
function tone(freq:number,duration:number,wave:OscillatorType,gain:number,delay=0){if(!ctx||!master)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain(),f=ctx.createBiquadFilter();o.type=wave;o.frequency.value=freq;f.type='lowpass';f.frequency.value=wave==='sawtooth'?1400:2400;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),t+.025);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.03);}
function stop(){if(timer!==null){window.clearInterval(timer);timer=null;}}
function tick(){if(!ctx||!enabled)return;const tr=tracks[active],i=step%tr.notes.length,n=tr.notes[i];tone(hz(n),.38,tr.wave,.105);if(step%2===0)tone(hz(tr.bass[(step/2|0)%tr.bass.length]),.65,'sine',.065);if(step%4===0){tone(hz(n+12),.20,'sine',.035,.08);tone(hz(n+19),.24,'triangle',.022,.14);}step++;}
export function unlockAudio(){if(ensure())setAudioScene(active);}
export function setAudioScene(scene:Scene){if(scene===active&&started&&timer!==null)return;active=scene;stop();step=0;if(!enabled||!started)return;if(!ensure())return;tick();timer=window.setInterval(tick,tracks[scene].tempo);}
export function playAnswerCue(correct:boolean,scene:Scene=active){if(!ensure())return;const base=scene==='quiz'?72:scene==='truefalse'?74:scene==='memory'?76:scene==='match'?69:71;if(correct){[0,4,7,12].forEach((x,i)=>tone(hz(base+x),.23,i===2?'sine':'triangle',.18,i*.075));tone(hz(base+19),.32,'sine',.07,.25);}else{tone(hz(base-12),.28,'triangle',.16);tone(hz(base-17),.34,'sawtooth',.07,.11);tone(hz(base-20),.28,'sine',.045,.22);}}
export function playPairCue(match:boolean){if(!ensure())return;(match?[67,74,79]:[52,49]).forEach((n,i)=>tone(hz(n),.22,match?'sine':'triangle',.14,i*.09));}
export function toggleAudio(){enabled=!enabled;if(!enabled)stop();else{ensure();setAudioScene(active);}return enabled;}
export function audioEnabled(){return enabled;}
