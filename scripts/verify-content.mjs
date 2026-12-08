import { chapters, questions, trueFalseItems, memoryPairs, matchPairs, relationPairs, wordSearchWords } from '../src/content.ts';
const fail=(m)=>{console.error(`FAIL: ${m}`);process.exitCode=1;};
const assert=(v,m)=>{if(!v)fail(m);};
assert(chapters.length===6,`esperados 6 capítulos; encontrados ${chapters.length}`);
assert(questions.length===60,`esperadas 60 questões; encontradas ${questions.length}`);
assert(new Set(questions.map(q=>q.id)).size===questions.length,'IDs das questões devem ser únicos');
const expected={7:10,8:10,9:9,10:11,11:10,12:10};
for(const [ch,count] of Object.entries(expected))assert(questions.filter(q=>q.chapter===Number(ch)).length===count,`distribuição incorreta no capítulo ${ch}`);
for(const q of questions){assert(q.options.length===4,`questão ${q.id} deve ter quatro alternativas`);assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4,`gabarito inválido na questão ${q.id}`);assert(q.question.trim().length>15,`enunciado curto na questão ${q.id}`);assert(q.hint.length>8,`dica ausente na questão ${q.id}`);assert(q.explanation.length>12,`explicação ausente na questão ${q.id}`);}
assert(trueFalseItems.length>=10,'jogo verdadeiro/falso precisa ter conteúdo');
assert(memoryPairs.length>=8,'jogo da memória precisa de pares');
assert(matchPairs.length>=8,'jogo de associação precisa de pares');
assert(relationPairs.length>=8,'jogo relacionar precisa de pares');
assert(wordSearchWords.length>=8,'caça-palavras precisa de termos');
if(!process.exitCode)console.log(`OK: ${chapters.length} capítulos, ${questions.length} questões, ${trueFalseItems.length} afirmações e datasets dos jogos verificados.`);
