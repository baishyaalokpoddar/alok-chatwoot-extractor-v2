const Core=(()=>{
 const text=x=>typeof x==='string'||typeof x==='number'?String(x):'';
 const date=x=>{if(!x)return '';const n=Number(x);const d=new Date(/^\d+(\.\d+)?$/.test(String(x))?n*(n>1e12?1:1000):x);return Number.isFinite(+d)?d.toISOString():'';};
 const platform=(type,name='',provider='')=>{const s=[type,provider,name].join(' ').toLowerCase();if(/whats[\s_-]*app|\bwa\b/.test(s))return 'WhatsApp';if(/facebook|messenger|\bfb\b/.test(s))return 'Messenger';if(/e[\s_-]*mail|\bsmtp\b|\bimap\b|gmail/.test(s))return 'Email';return 'Other / unverified';};
 const csv=(headers,rows)=>'\uFEFF'+[headers,...rows.map(r=>headers.map(k=>r[k]??''))].map(row=>row.map(v=>{let s=String(v??'');if(/^[\s\u0000-\u001f]*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}).join(',')).join('\r\n');
 const ch=['ID','Platform','Customer','Status','Assigned','History','Mobile Number','Email ID','Location','Chat Text','Message Count','Subject','Inbox','Labels','Created UTC','Last Activity UTC','Last Message','Chatwoot Link','History Details'];
 const mh=['ID','Message ID','Platform','Customer','Mobile Number','Email ID','Location','Date UTC','Direction','Sender','Subject','Chat Text','Content Type','Attachment Count'];
 const direction=x=>['0','incoming'].includes(String(x).toLowerCase())?'Incoming':['1','outgoing','3','template'].includes(String(x).toLowerCase())?'Outgoing':'';
 const transcript=rows=>rows.slice().sort((a,b)=>a['Date UTC'].localeCompare(b['Date UTC'])||Number(a['Message ID'])-Number(b['Message ID'])).map(m=>`[${m['Date UTC']||'Unknown date'}] ${m.Direction}${m.Sender?' · '+m.Sender:''}${m.Subject?' · '+m.Subject:''}\n${m['Chat Text']|| (m['Attachment Count']?'[Attachment]':'[No text available]')}`).join('\n\n');
 return {text,date,platform,csv,ch,mh,direction,transcript};
})();
if(typeof module!=='undefined')module.exports=Core;
