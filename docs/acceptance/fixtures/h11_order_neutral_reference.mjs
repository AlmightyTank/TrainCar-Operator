// Exact order-neutral pricing checks; Node.js, no dependencies.
function integrity(prices,anchorStrings,weights){
const a=anchorStrings.map(BigInt),m=weights.map(BigInt),floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n);
function F(n){if(n<0n)throw Error("negative acquisition counter");let z=0n;for(let i=0;i<a.length-1;i++){if(n<=a[i])return z;let w=a[i+1]-a[i],k=n-a[i]<w?n-a[i]:w;z+=m[i]*k+floor((m[i+1]-m[i])*k*(k-1n),2n*w);if(n<=a[i+1])return z;}return z+(n-a.at(-1))*m.at(-1);}
function Q(n,lines){let q=0n,b=0n;for(const [id,k] of Object.entries(lines)){if(!(id in prices)||k<0n)throw Error("invalid line");q+=k;b+=BigInt(prices[id])*k;}return b+F(n+q)-F(n);}
const checks=[];const ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
let pair=0;const ids=Object.keys(prices);
for(const n of [...a,100000000000000000000n])for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){
let x=ids[i],y=ids[j],z=Q(n,{[x]:20n,[y]:2n});
ck("permutation and partition "+n+" "+x+" "+y,z===Q(n,{[y]:2n,[x]:20n})&&z===Q(n,{[x]:20n})+Q(n+20n,{[y]:2n})&&z===Q(n,{[y]:2n})+Q(n+2n,{[x]:20n})&&z===Q(n,{[x]:10n,[y]:1n})+Q(n+11n,{[x]:10n,[y]:1n}));pair++;
}
for(const n of a){ck("positive boundary "+n,F(n+1n)>F(n));if(n>0n)ck("positive before "+n,F(n)>F(n-1n));}
let n=1000n,budget=100000000n,l=0n,h=budget/750000n+1n;while(h-l>1n){let k=(l+h)/2n;if(Q(n,{C01:10n*k,L01:k})<=budget)l=k;else h=k;}
ck("mixed max affordability",Q(n,{C01:10n*l,L01:l})<=budget&&Q(n,{C01:10n*(l+1n),L01:l+1n})>budget);
let a0=Q(n,{C01:20n,L01:2n}),b0=Q(n,{C01:10n,L01:1n})+Q(n+11n,{C01:10n,L01:1n});
ck("original discrepancy eliminated",a0===b0);
let kits=0;for(const id of ids)for(const n of a){let B=BigInt(prices[id]),kit=(3n*B+4n)/5n+F(n+1n)-F(n);ck("kit resale guard "+id+" "+n,kit>B/2n);kits++;}
return{total:checks.length,passed:checks.filter(x=>x.ok).length,pairChecks:pair,kitChecks:kits,example:{grouped:String(a0),split:String(b0),maxBlocks:String(l)},failed:checks.filter(x=>!x.ok)};
}
console.log(JSON.stringify(integrity({"L01":"500000","L02":"2500000","L03":"10000000","L04":"50000000","L05":"250000000","L06":"1000000000","L07":"10000000000","L08":"100000000000","L09":"1000000000000","C01":"25000","C02":"45000","C03":"80000","C04":"100000","C05":"180000","C06":"300000","C07":"150000","C08":"500000","C09":"250000","C10":"600000","C11":"1500000","C12":"5000000"},["0","10","100","1000","10000","100000","2003750"],[100000,120000,450000,2600000,21750058,180000000,350000000]),null,2));
