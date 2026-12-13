// Standalone Node.js reference; not gameplay.
function reference(){
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n],g=[450,2700,16200,64800,432000,1814400],lo=[300,1800,10800,43200,259200,1209600],hi=[600,3600,21600,86400,604800,2592000],B=68182n;
const floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n),ceil=(x,d)=>(x+d-1n)/d;
function F(n,m){let z=0n;for(let i=0;i<a.length-1;i++){if(n<=a[i])return z;let w=a[i+1]-a[i],k=n-a[i]<w?n-a[i]:w;z+=BigInt(m[i])*k+floor(BigInt(m[i+1]-m[i])*k*(k-1n),2n*w);if(n<=a[i+1])return z;}return z+(n-a.at(-1))*BigInt(m.at(-1));}
function run(m,{cad=10,late=3600,util=10000n,r=20n,cap=null,passive=false,auto=false,max=45*86400}={}){
let t=0,e=1n,c=2n,n=3n,cash=75000n,coal=6000n,v=0n,ur=0n,gr=0n,wr=0n,gross=0n,expense=0n,spend=25000n,hits=Array(6).fill(null),mh=Array(6).fill(null),epoch=-1,quota=0n,peak=0n;
const targets=[2000000n,20000000n,200000000n,2000000000n,20000000000n,40075000000n];
function price(base,q){return base+F(n+q,m)-F(n,m)}
function buy(){if(passive)return;let reserve=e*600n+ceil((e*100n+c*20n)*60n,3600n),budget=cash>reserve?cash-reserve:0n;if(auto){if(t<28800)return;let ep=Math.floor(t/3600);if(ep!==epoch){epoch=ep;quota=cash/2n;}if(budget>quota)budget=quota;}
if(c<10n){let q=0n;for(let i=1n;i<=10n-c;i++)if(price(25000n*i,i)<=budget)q=i;let z=price(25000n*q,q);cash-=z;spend+=z;c+=q;n+=q;if(auto)quota-=z;return;}
let l=0n,h=budget/750000n+1n;if(cap!==null&&h>cap+1n)h=cap+1n;while(h-l>1n){let q=(h+l)/2n;if(price(750000n*q,11n*q)+605n*q<=budget)l=q;else h=q;}if(l){let z=price(750000n*l,11n*l);cash-=z;spend+=z;n+=11n*l;e+=l;c+=10n*l;if(auto)quota-=z;}
}
while(t<max){let p=t<3600?cad:late;if(t%p===0)buy();let d=t<3600?1:Math.min(p-t%p,3600-t%3600,max-t),N=BigInt(d);
let R=ceil((e*80000n+c*(20000n+40000n*util/10000n))*r,1000n),T=e*100000n,P=e*500000n,vt=P*1000n/R;if(vt>20000n)vt=20000n;if(T<R)vt=vt*(10000n*T/R)/10000n;v=v+500n*N<vt?v+500n*N:vt;
let demand=e*10n*N,paid=demand>coal?demand-coal:0n;coal=coal>demand?coal-demand:0n;let u=ur+(e*100n+c*20n)*N,ex=paid+u/3600n;ur=u%3600n;let x=gr+c*511n*(v*10000n/20000n)*util*N,earn=x/100000000n;gr=x%100000000n;wr+=N;ex+=(wr/3600n)*(e+c);wr%=3600n;if(cash+earn<ex)return{hits,mh,t,stop:"negative interval net",conserved:false};cash+=earn-ex;gross+=earn;expense+=ex;t+=d;if(cash>peak)peak=cash;
for(let i=0;i<6;i++){if(hits[i]===null&&e+c>=a[i+1])hits[i]=t;if(mh[i]===null&&(e+c)*20000n>=targets[i])mh[i]=t;}if(hits[5]!==null)break;}
return{hits,mh,t,vehicles:String(e+c),engines:String(e),cash:String(cash),gross:String(gross),expense:String(expense),spend:String(spend),peakCash:String(peak),issued:String(n),conserved:cash===100000n+gross-expense-spend};
}
const seed=[100000,100000,306819,1977278,21750058,143181518,443181318];
const candidates=[seed,[80000,90000,306819,1977278,21750058,143181518,443181318],[90000,90000,306819,1977278,21750058,143181518,443181318]];
const trials=candidates.map(m=>({m,...run(m)}));const score=x=>x.hits.reduce((s,t,i)=>s+Math.abs((t??45*86400)-g[i])/g[i],0);let best=trials.reduce((x,y)=>score(x)<score(y)?x:y);
for(const [i,vals] of [[1,[60000,120000]],[2,[200000,450000]],[3,[1500000,2600000]],[4,[16000000,28000000]],[5,[110000000,180000000]],[6,[350000000,530000000]]]){let local=best;for(const v of vals){let m=best.m.slice();m[i]=v;let x={m,...run(m)};trials.push(x);if(score(x)<score(local))local=x;}best=local;}
const sens=[["active",{}],["casual",{cad:600,late:28800}],["passive",{passive:true}],["75% utilization",{util:7500n}],["r30",{r:30n}],["1000 block cap",{cap:1000n}],["budget proxy",{auto:true}],["30min cadence",{late:1800}]].map(([name,o])=>({name,...run(best.m,o)}));
return{anchors:a.map(String),targets:g,windows:lo.map((x,i)=>[x,hi[i]]),trials,best,sensitivity:sens,windowsPassed:best.hits.filter((t,i)=>t!==null&&t>=lo[i]&&t<=hi[i]).length,conserved:[...trials,...sens].every(x=>x.conserved)};
}
console.log(JSON.stringify(reference(),null,2));
