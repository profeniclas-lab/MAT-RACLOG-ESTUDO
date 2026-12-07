/** F00 — sorteio por índice original; preserva ordem quando o enunciado exige. */
export function makeOptionOrder(q,random=Math.random){
 const out=q.options.map((_,i)=>i);
 if(q.type==='ce'||q.embaralharAlternativas===false)return out;
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
