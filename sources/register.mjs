export const bundle={version:'FTL-RPC11-2026-12-06',verifiedAt:'2026-12-06',maxAgeDays:30,
 sources:[
 {id:'S1',title:'Fort Lauderdale Roof Permit Checklist',revision:'RPC Rev 11, 2024-02-22',url:'https://www.fortlauderdale.gov/files/assets/public/v/1/development-services/documents/roof_permit_checklist_r11.pdf',locator:'Page 1, Minimum Plan Submittal / Re-roofs',note:'Checklist is expressly non-exhaustive.'},
 {id:'S2',title:'Fort Lauderdale Permitting Services FAQ',revision:'Retrieved 2026-12-06',url:'https://www.fortlauderdale.gov/Government/Departments/Development-Services/Permitting-Services',locator:'What is a Notice of Commencement?',note:'Boundary language differs from S1 at exactly $5,000.'}
 ]};
export const requirements=[
 {id:'R1',category:'roofing',name:'Completed roofing application packet',basis:'S1',locator:'p1, Minimum Plan Submittal, roofing packet'},
 {id:'R2',category:'product',name:'Product approval / Notice of Acceptance',basis:'S1',locator:'p1, Minimum Plan Submittal, Miami-Dade NOA'},
 {id:'R3',category:'asbestos',name:'Asbestos responsibilities statement',basis:'S1',locator:'p1, Re-roofs (ALL), asbestos statement'},
 {id:'R4',category:'equipment',name:'Rooftop equipment affidavit',basis:'S1',locator:'p1, Re-roofs (ALL), equipment affidavit'},
 {id:'R5',category:'noc',name:'Notice of Commencement',basis:'S1',locator:'p1, Minimum Plan Submittal, cost condition',conditional:'cost'},
 {id:'R6',category:'valuation',name:'Assessed building valuation',basis:'S1',locator:'p1, Single-family assessed-value condition',conditional:'value'},
 {id:'R7',category:'mitigation',name:'Hurricane mitigation affidavit',basis:'S1',locator:'p1, Single-family assessed-value condition, options 1 and 2',conditional:'mitigation'}
];
