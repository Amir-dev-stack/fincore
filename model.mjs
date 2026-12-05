// All monetary values are integer cents. Fictional company, fixed 13-week fixture.
export const reserve = 1500000;
export const opening = 4400000;
const dollars = [
  [29000, 34000, 22000],[36000, 28000, 18000],[51000, 37000, 18000],
  [32000, 35000, 18000],[56000, 31000, 18000],[38000, 30000, 18000],
  [59000, 33000, 18000],[42000, 34000, 18000],[60000, 29000, 18000],
  [48000, 33000, 18000],[63000, 32000, 18000],[52000, 35000, 18000],
  [67000, 34000, 18000]
];
export const fixture = Object.freeze(dollars.map(row => Object.freeze(row.map(x=>x*100))));
export const limits = Object.freeze({collections:40,cost:20,deferral:30});
export const baselinePolicy = Object.freeze({collections:0,cost:0,deferral:0});
const portion = (amount,pct) => Math.round(amount*pct/100);
export function simulate(policy=baselinePolicy){
  for(const [key,max] of Object.entries(limits)){
    if(!Number.isInteger(policy[key]) || policy[key]<0 || policy[key]>max) throw new RangeError(`Invalid ${key}`);
  }
  let cash=opening, pending=0, savings=0;
  const rows=fixture.map(([r,s,o],i)=>{
    const acceleratedOut=i===0?0:portion(r,policy.collections);
    const acceleratedIn=i===fixture.length-1?0:portion(fixture[i+1][0],policy.collections);
    const receipts=r-acceleratedOut+acceleratedIn;
    const deferred=portion(s,policy.deferral);
    const suppliers=s-deferred+pending;
    const saved=portion(o,policy.cost); const opex=o-saved;
    const start=cash; cash=start+receipts-suppliers-opex; pending=deferred; savings+=saved;
    return {week:i+1,opening:start,receipts,suppliers,opex,closing:cash};
  });
  return {rows,lowest:Math.min(...rows.map(r=>r.closing)),closing:cash,deferred:pending,savings,breaches:rows.filter(r=>r.closing<reserve).length};
}
export const invoices=Object.freeze([
  {id:'A01',vendor:'Northline Logistics',number:'INV-281',amount:420000,po:true},
  {id:'A02',vendor:'Atlas Packaging',number:'AP-109',amount:780000,po:true},
  {id:'A03',vendor:'Northline Logistics',number:' inv-281 ',amount:420000,po:true},
  {id:'A04',vendor:'Orion Supplies',number:'OR-044',amount:1980000,po:false},
  {id:'A05',vendor:'Meridian Energy',number:'ME-201',amount:310000,po:true},
  {id:'A06',vendor:'Atlas Packaging',number:'AP-110',amount:1250000,po:true}
].map(Object.freeze));
export function audit(items=invoices){
  const key=i=>`${i.vendor.trim().toLowerCase()}|${i.number.trim().toLowerCase()}`;
  const counts=new Map(); for(const i of items)counts.set(key(i),(counts.get(key(i))||0)+1);
  return items.map(i=>({...i,reasons:[...(counts.get(key(i))>1?['Duplicate vendor / invoice reference']:[]),...(!i.po?['Missing purchase order']:[]),...(i.amount>=1500000?['High-value review threshold']:[])]}));
}
export function findFeasiblePolicies({minimumReserve=reserve,maxCost=limits.cost,maxCollections=limits.collections,maxDeferral=limits.deferral}={}){
  for(const [name,value] of Object.entries({minimumReserve,maxCost,maxCollections,maxDeferral})){
    if(!Number.isInteger(value) || value<0) throw new RangeError(`Invalid ${name}`);
  }
  if(maxCost>limits.cost || maxCollections>limits.collections || maxDeferral>limits.deferral) throw new RangeError(`Decision search exceeds model limits`);
  const feasible=[];
  for(let collections=0;collections<=maxCollections;collections++)
    for(let cost=0;cost<=maxCost;cost++)
      for(let deferral=0;deferral<=maxDeferral;deferral++){
        const policy={collections,cost,deferral};
        const scenario=simulate(policy);
        if(scenario.lowest<minimumReserve) continue;
        feasible.push({policy,scenario,disruption:collections+deferral});
      }
  feasible.sort((a,b)=>a.disruption-b.disruption||b.scenario.lowest-a.scenario.lowest||a.scenario.deferred-b.scenario.deferred||a.policy.cost-b.policy.cost||a.policy.collections-b.policy.collections||a.policy.deferral-b.policy.deferral);
  return feasible;
}
