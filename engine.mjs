export const revision = 'DEMO-2026-11-22-v1';
export const sourceUrl = 'https://www.fortlauderdale.gov/Government/Departments/Development-Services/DSD-Documents-Forms';
// Synthetic teaching fixtures, not extracted or verified government requirements.
const rules = [
  {id:'R1',name:'Permit application',detail:'Example application associated with the project.',when:()=>true},
  {id:'R2',name:'Roof scope documentation',detail:'Example description of proposed re-roof work.',when:()=>true},
  {id:'R3',name:'Product documentation',detail:'Illustrative supporting product record.',when:()=>true},
  {id:'R4',name:'Owner-builder supporting record',detail:'Illustrative conditional rule triggered by owner-builder selection.',when:p=>p.ownerBuilder===''?null:p.ownerBuilder==='yes'}
];
export function evaluate(p, documents={}, reviewed={}) {
  if(p.jurisdiction!=='Fort Lauderdale'||p.permitType!=='Residential re-roof')return {blocked:true,reason:'This prototype supports only Fort Lauderdale residential re-roof projects.',items:[]};
  const items=rules.map(r=>{const applies=r.when(p);const review=reviewed[r.id];const validReview=Boolean(review&&String(review.reviewer||'').trim()&&Number.isFinite(Date.parse(review.time)));let status=applies===null?'Indeterminate':!applies?'Not applicable':!documents[r.id]?'Missing':validReview?'Reviewed':'Attached';return {...r,applies,status,document:documents[r.id]||null,review:validReview?review:null,revision};});
  const missingFields=['name','address','contractor'].filter(k=>!String(p[k]||'').trim());
  const outstanding=items.filter(i=>['Missing','Indeterminate','Attached'].includes(i.status));
  return {blocked:false,items,missingFields,outstanding,reviewable:outstanding.length===0&&missingFields.length===0,revision};
}
export function reviewRecord(reviewer){if(!String(reviewer||'').trim())throw Error('Enter a reviewer name.');return {reviewer:reviewer.trim(),time:new Date().toISOString()};}
