import {newState,ingestText} from '../engine.mjs';
export function scenario(kind='normal'){
 const s=newState();s.project={...s.project,name:'Cypress Lane re-roof',address:'100 Example Lane (synthetic)',contractor:'Example Roofing',jobCost:'12000',assessedValue:'200000',mitigationStage:'submission',notes:'Synthetic coursework case; no real customer record.'};
 const texts=[
 ['packet.txt','Roofing application packet. Re-roof replacement scope, roof area, existing and proposed roof system. Contractor Example Roofing.'],
 ['approval.txt','Miami Dade product approval notice of acceptance. Manufacturer roof assembly specification and installation limits.'],
 ['environment.txt','Asbestos responsibilities statement. Responsible party acknowledges environmental notification and removal obligations.'],
 ['declaration.txt','Rooftop equipment affidavit. Contractor declaration of mechanical equipment mounted on roof and equipment supports.'],
 ['record.txt','Recorded notice of commencement. County clerk instrument number, owner, contractor and property description.']
 ];
 s.documents=texts.map(([name,text])=>ingestText(name,text+'\nProject address: '+s.project.address+'\nJob cost: '+s.project.jobCost));
 if(kind==='missing'){s.project.assessedValue='';s.documents=s.documents.slice(0,2);}
 if(kind==='conflict'){s.project.jobCost='5000';s.documents.forEach(d=>d.text=d.text.replace('Job cost: 12000','Job cost: 5000'));}
 return s;
}
