import {classify} from './model.mjs';
import {bundle,requirements} from './sources/register.mjs';
export const MAX_TEXT=100000, MAX_FILE=1048576;
export function projectDefaults(){return {name:'',address:'',contractor:'',jurisdiction:'Fort Lauderdale',permitType:'Residential re-roof',ownerBuilder:'no',buildingType:'single-family',lightweight:'no',jobCost:'',assessedValue:'',mitigationStage:'',notes:''};}
export function newState(){return {schema:1,project:projectDefaults(),documents:[],reviews:{},events:[],sourceVersion:bundle.version};}
export function inputErrors(p){
 const errors=[];for(const k of ['name','address','contractor'])if(!String(p[k]||'').trim())errors.push(`${k} is required`);
 for(const k of ['jobCost','assessedValue'])if(p[k]!==''&&(!Number.isFinite(Number(p[k]))||Number(p[k])<0))errors.push(`${k} must be a nonnegative number`);
 return errors;
}
export function scopeError(p){if(p.jurisdiction!=='Fort Lauderdale'||p.permitType!=='Residential re-roof')return 'Unsupported jurisdiction or permit type';if(p.ownerBuilder!=='no')return 'Owner-builder projects require a separate workflow';if(p.buildingType!=='single-family')return 'Only single-family re-roof work is supported';if(p.lightweight!=='no')return 'Lightweight concrete or unconfirmed deck scope requires a separate permit review';return null;}
export function evidenceText(text){if(typeof text!=='string'||text.length>MAX_TEXT)throw Error('Text must be at most 100,000 characters');return text;}
export function ingestText(name,text){evidenceText(text);if(!String(name).trim()||String(name).length>150)throw Error('Document name must contain 1-150 characters');if(!text.trim())throw Error('Document text is empty');return {id:crypto.randomUUID(),name:String(name),text,association:null,prediction:classify(text),addedAt:new Date().toISOString()};}
export function fingerprint(state,source=bundle){return JSON.stringify({project:state.project,documents:state.documents.map(d=>({id:d.id,text:d.text,association:d.association})),version:source.version});}
export function recordEvent(state,action,detail){state.events.push({id:crypto.randomUUID(),action,detail,time:new Date().toISOString()});}
export function amendProject(state,p){state.project={...projectDefaults(),...p};state.reviews={};recordEvent(state,'project_changed','All reviews invalidated');}
export function associate(state,docId,category,reason=''){if(!requirements.some(r=>r.category===category))throw Error('Unknown checklist category');const d=state.documents.find(d=>d.id===docId);if(!d)throw Error('Document not found');const prediction=classify(d.text);if(category!==prediction.label&&!String(reason).trim())throw Error('A reason is required when correcting or manually assigning an AI suggestion');const before=d.association||prediction.label;d.association=category;state.reviews={};recordEvent(state,'association_confirmed',`${d.name}: ${before} -> ${category}${reason?' | '+reason:''}`);}
export function sourceStatus(source=bundle,now=new Date()){const age=(now-new Date(source.verifiedAt+'T00:00:00Z'))/86400000;return !Number.isFinite(age)||age>source.maxAgeDays||age<0?'stale':'current';}
export function retrieve(query,source=bundle){const terms=String(query).toLowerCase().split(/\W+/).filter(t=>t.length>2);return source.sources.map(s=>({...s,score:terms.reduce((n,t)=>n+(JSON.stringify(s).toLowerCase().includes(t)?1:0),0)})).filter(s=>s.score>0).sort((a,b)=>b.score-a.score);}
export function documentFacts(text){
 const address=String(text).match(/^Project address:\s*(.+)$/mi)?.[1]?.trim();
 const cost=String(text).match(/^Job cost:\s*\$?([0-9,.]+)$/mi)?.[1];
 return {address,cost:cost===undefined?undefined:Number(cost.replaceAll(',',''))};
}
export function runPipeline(state,{source=bundle,now=new Date()}={}){
 const trace=[],blocked=scopeError(state.project),errors=inputErrors(state.project),stamp=fingerprint(state,source);
 trace.push({agent:'Intake agent',result:blocked||`${errors.length} input issues`});
 if(blocked)return {blocked,errors,items:[],trace,ready:false,sourceVersion:source.version};
 const freshness=sourceStatus(source,now);trace.push({agent:'Source retrieval agent',result:`${source.sources.length} registered sources; ${freshness}`});
 const predictions=state.documents.map(d=>({id:d.id,...classify(d.text)}));trace.push({agent:'Document classification agent',result:`${predictions.length} local model predictions; none auto-confirmed`});
 const p=state.project,hasCost=p.jobCost!=='',cost=Number(p.jobCost),hasValue=p.assessedValue!=='',value=Number(p.assessedValue);
 const items=requirements.map(rule=>{
  let applies=true,issue=null,deferred=false;
  if(rule.conditional==='cost'){if(!hasCost)applies=null;else if(cost===5000){applies=null;issue='Source conflict: S1 includes $5,000; S2 says above $5,000. Obtain authoritative clarification.';}else applies=cost>5000;}
  if(rule.conditional==='value'||rule.conditional==='mitigation'){applies=hasValue?value>=300000:null;}
  if(rule.conditional==='mitigation'&&applies){if(!['submission','before-final'].includes(p.mitigationStage)){applies=null;issue='Confirm mitigation delivery stage with the reviewer.';}else deferred=p.mitigationStage==='before-final';}
  const docs=state.documents.filter(d=>d.association===rule.category);
  const contradiction=docs.some(d=>{const f=documentFacts(d.text);return (f.address&&f.address.toLowerCase()!==String(p.address).trim().toLowerCase())||(f.cost!==undefined&&hasCost&&f.cost!==cost);});
  if(contradiction&&applies!==false)issue='Document conflict: explicit project address or job cost differs from intake.';
  const review=state.reviews[rule.id],validReview=Boolean(review&&review.fingerprint===stamp&&String(review.reviewer||'').trim()&&Number.isFinite(Date.parse(review.time)));
  const status=applies===false?'Not applicable':(issue?.startsWith('Source conflict')||issue?.startsWith('Document conflict'))?'Conflict':applies===null?'Indeterminate':deferred?(validReview?'Deferred / reviewed':'Deferred / needs review'):!docs.length?'Missing':validReview?'Reviewed':'Needs review';
  const condition=rule.conditional==='cost'?`Job cost: ${hasCost?'$'+cost:'unknown'}; compare S1 and S2 at the boundary`:rule.conditional?`Assessed building value: ${hasValue?'$'+value:'unknown'}; delivery stage: ${p.mitigationStage||'unconfirmed'}`:'Applies to the supported re-roof scope';
  return {...rule,condition,source:source.sources.find(s=>s.id===rule.basis),applies,deferred,issue,status,documents:docs.map(d=>({id:d.id,name:d.name})),review:validReview?{reviewer:review.reviewer,time:review.time,reason:review.reason}:null};
 });
 const outstanding=items.filter(i=>!['Reviewed','Not applicable','Deferred / reviewed'].includes(i.status));
 const extra=state.documents.filter(d=>!d.association).length;
 trace.push({agent:'Gap and conflict agent',result:`${outstanding.length} unresolved checklist items; ${extra} unassociated documents`});
 const ready=!errors.length&&!outstanding.length&&freshness==='current'&&state.sourceVersion===source.version;
 trace.push({agent:'Review gate agent',result:ready?'Internal review complete':'Human action required'});
 return {blocked:null,errors,items,trace,predictions,outstanding:outstanding.map(i=>i.id),unassociated:extra,ready,freshness,sourceChanged:state.sourceVersion!==source.version,sourceVersion:source.version,scope:'Candidate preparation checklist only; government approval is external.'};
}
export function reviewItem(state,id,reviewer,reason,{source=bundle,now=new Date()}={}){
 if(!String(reviewer||'').trim()||!String(reason||'').trim())throw Error('Reviewer name and review note are required');
 const result=runPipeline(state,{source,now}),item=result.items.find(i=>i.id===id);
 if(result.blocked||result.errors.length||result.freshness!=='current'||result.sourceChanged)throw Error('Fix scope, input, or source issues before review');
 if(!item||!['Needs review','Deferred / needs review'].includes(item.status))throw Error('Item cannot be reviewed until evidence or an allowed deferred stage exists');
 state.reviews[id]={reviewer:String(reviewer).trim(),reason:String(reason).trim(),time:now.toISOString(),fingerprint:fingerprint(state,source)};
 recordEvent(state,'item_reviewed',`${id} by ${reviewer}: ${reason}`);return state.reviews[id];
}
export function refreshSources(state){state.sourceVersion=bundle.version;state.reviews={};recordEvent(state,'source_bundle_acknowledged',bundle.version);}
export function exportState(state){return {exportedAt:new Date().toISOString(),disclosure:'Local coursework data; reviewer identity self-declared; no government submission or compliance determination.',state,result:runPipeline(state)};}
export function importState(raw){
 if(typeof raw!=='string'||raw.length>2000000)throw Error('Import exceeds 2 MB');
 const obj=JSON.parse(raw),s=obj.state||obj;
 if(s.schema!==1||!s.project||!Array.isArray(s.documents)||s.documents.length>100)throw Error('Unsupported project file');
 const clean=newState();const p=projectDefaults();for(const k of Object.keys(p)){if(typeof s.project[k]!=='string'||s.project[k].length>2000)throw Error('Invalid project field');p[k]=s.project[k];}clean.project=p;
 const ids=new Set();clean.documents=s.documents.map(d=>{if(typeof d.id!=='string'||ids.has(d.id)||typeof d.name!=='string'||d.name.length>150)throw Error('Invalid document identity');ids.add(d.id);const doc={id:d.id,name:d.name,text:evidenceText(d.text),association:null,prediction:classify(d.text)};if(d.association!==null&&!requirements.some(r=>r.category===d.association))throw Error('Invalid association');doc.association=d.association;return doc;});
 // Imported approvals are never trusted. The current operator must review again.
 clean.sourceVersion=typeof s.sourceVersion==='string'?s.sourceVersion:bundle.version;recordEvent(clean,'project_imported','Review history not trusted; all approvals reset');return clean;
}
export const escapeHtml = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
