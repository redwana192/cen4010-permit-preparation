import {training} from './data/training.mjs';
export const modelVersion='nb-doc-v1';
const stop=new Set('a an the and or of to for with in on is this that from by be as at'.split(' '));
export const tokenize = text => String(text).toLowerCase().match(/[a-z]{3,}/g)?.filter(t=>!stop.has(t)) || [];
// Multinomial Naive Bayes with Laplace smoothing. Parameters learned from training only.
export function train(corpus=training){
 const vocabulary=new Set(), classes={};let total=0;
 for(const [label,docs] of Object.entries(corpus)){
  const counts=Object.create(null);let words=0;
  for(const doc of docs)for(const token of tokenize(doc)){vocabulary.add(token);counts[token]=(counts[token]||0)+1;words++;}
  classes[label]={counts,words,documents:docs.length};total+=docs.length;
 }
 return {classes,vocabulary,total};
}
const model=train();
export function classify(text,trained=model){
 const tokens=tokenize(text),known=tokens.filter(t=>trained.vocabulary.has(t));
 if(known.length<2||known.length/Math.max(tokens.length,1)<.15)return {label:'unknown',confidence:0,reason:'Insufficient domain vocabulary',version:modelVersion,knownTokens:known.length};
 const scores=Object.entries(trained.classes).map(([label,c])=>({label,score:Math.log(c.documents/trained.total)+known.reduce((n,t)=>n+Math.log(((c.counts[t]||0)+1)/(c.words+trained.vocabulary.size)),0)}));
 scores.sort((a,b)=>b.score-a.score);const max=scores[0].score,den=scores.reduce((n,c)=>n+Math.exp(c.score-max),0);
 const confidence=1/den,margin=confidence-Math.exp(scores[1].score-max)/den;
 return {label:confidence>=.65&&margin>=.2?scores[0].label:'unknown',proposed:scores[0].label,confidence,margin,reason:confidence>=.65&&margin>=.2?'Candidate association; human confirmation required':'Ambiguous class scores',version:modelVersion,knownTokens:known.length};
}
