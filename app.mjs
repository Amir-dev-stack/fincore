import {simulate,audit,baselinePolicy,reserve} from './model.mjs';
const $=id=>document.getElementById(id);
const money=c=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(c/100);
const signed=c=>`${c>=0?'+':'−'}${money(Math.abs(c))}`;
const baseline=simulate(); const reviewed=new Set(); let latest=baseline;
const keys=Object.keys(baselinePolicy); const policy=()=>Object.fromEntries(keys.map(k=>[k,Number($(k).value)]));
function chart(s){
 const min=Math.min(0,...baseline.rows.map(r=>r.closing),...s.rows.map(r=>r.closing));
 const max=Math.max(reserve,...baseline.rows.map(r=>r.closing),...s.rows.map(r=>r.closing));
 const x=i=>62+i*43.8,y=v=>222-(v-min)/(max-min||1)*200;
 const grid=Array.from({length:5},(_,i)=>{const v=min+(max-min)*i/4,yy=y(v);return `<line x1="62" x2="588" y1="${yy}" y2="${yy}" stroke="#30465f"/><text x="56" y="${yy+4}" fill="#b2c2d4" text-anchor="end" font-size="11">${Math.round(v/100000)}k</text>`;}).join('');
 const line=(rows,color,dash='')=>`<polyline points="${rows.map((r,i)=>`${x(i)},${y(r.closing)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round" stroke-dasharray="${dash}"/>`;
 $('chart').innerHTML=grid+`<line x1="62" x2="588" y1="${y(reserve)}" y2="${y(reserve)}" stroke="#fbbf24" stroke-dasharray="5 5"/>`+line(baseline.rows,'#94a3b8','6 4')+line(s.rows,'#67e8c5')+Array.from({length:13},(_,i)=>`<text x="${x(i)}" y="245" text-anchor="middle" fill="#b2c2d4" font-size="11">${i+1}</text>`).join('');
}
function render(){
 const p=policy(); keys.forEach(k=>$(k+'-value').textContent=p[k]+'%'); const s=latest=simulate(p);
 $('low').textContent=money(s.lowest);$('lowdiff').textContent=signed(s.lowest-baseline.lowest)+' vs baseline';$('close').textContent=money(s.closing);$('closediff').textContent=signed(s.closing-baseline.closing)+' vs baseline';$('breaches').textContent=s.breaches;$('deferred').textContent=money(s.deferred);
 $('mission').textContent=s.breaches===0?'Reserve goal achieved in simulation. Review remaining liabilities.':`${s.breaches} week(s) below reserve — try a different strategy.`;
 $('summary').textContent=`Operating cost savings: ${money(s.savings)}. Closing cash less deferred supplier liability: ${money(s.closing-s.deferred)}. Timing changes are not new revenue.`;
 $('forecast').innerHTML=s.rows.map(r=>`<tr><td>${r.week}</td>${['opening','receipts','suppliers','opex','closing'].map(k=>`<td>${money(r[k])}</td>`).join('')}</tr>`).join(''); chart(s);
}
function renderAudit(){const rows=audit(); $('audit-summary').textContent=`${rows.filter(r=>r.reasons.length).length} flagged records · ${reviewed.size} reviewed`; const body=$('invoices');body.replaceChildren();for(const r of rows){const tr=document.createElement('tr');[`${r.vendor} / ${r.number}`,money(r.amount),r.reasons.join('; ')||'No rule triggered'].forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(i===2)td.className=r.reasons.length?'flag':'clear';tr.append(td)});const td=document.createElement('td');if(r.reasons.length){const b=document.createElement('button');b.textContent=reviewed.has(r.id)?'Reviewed ✓':'Mark reviewed';b.setAttribute('aria-pressed',String(reviewed.has(r.id)));b.setAttribute('aria-label',`${b.textContent}: ${r.id} ${r.vendor}`);b.addEventListener('click',()=>{if(reviewed.has(r.id))reviewed.delete(r.id);else reviewed.add(r.id);renderAudit();body.querySelector(`[data-id="${r.id}"]`)?.focus()});b.dataset.id=r.id;td.append(b)}else td.textContent='—';tr.append(td);body.append(tr)}}
keys.forEach(k=>$(k).addEventListener('input',render));$('reset').addEventListener('click',()=>{keys.forEach(k=>$(k).value=0);render()});$('export').addEventListener('click',()=>{const report={notice:'Fictional educational simulation; no financial advice. All monetary numbers in integer cents.',policy:policy(),baseline,scenario:latest,reviewedInvoiceIds:[...reviewed],assumptions:'Collections shift earlier; supplier payments shift later under hypothetical agreed terms; cost savings exclude operational trade-offs. Review flags are not confirmed fraud.'};const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='fincore-decision-brief.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});render();renderAudit();
