export const resources = [
 {id:'r1',name:'Insurance Claim Receipt',type:'Claim document',eligible:true},
 {id:'r2',name:'Chest X-Ray Report',type:'Diagnostic report',eligible:false},
 {id:'r3',name:'CBC Blood Test Report',type:'Laboratory report',eligible:false},
 {id:'r4',name:'Treatment summary',type:'Clinical summary',eligible:false},
 {id:'r5',name:'Insurance Claim Receipt (alternate)',type:'Claim document',eligible:true}
];
export const initial = {revoked:false,resource:null,token:null,status:'Pending',events:[{label:'Connection established',role:'System',at:null}]};
export function transition(state, action){
 if(state.revoked) return state;
 const record=(patch,label)=>({...state,...patch,events:[{label,role:action.role,at:action.at},...state.events]});
 if(action.type==='submit' && action.role==='Host' && resources.some(r=>r.id===action.resource&&r.eligible) && action.token && !state.token) return record({resource:action.resource,token:action.token,status:'Pending'},'Consent artefact submitted');
 if(action.type==='decide' && ['Host','Guest'].includes(action.role) && state.token && state.status==='Pending' && ['Approved','Rejected'].includes(action.status)) return record({status:action.status},`Consent ${action.status.toLowerCase()}`);
 if(action.type==='revoke' && ['Host','Guest'].includes(action.role)) return record({revoked:true},'Connection revoked');
 return state;
}
