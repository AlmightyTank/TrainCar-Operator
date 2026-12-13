// Bounded cosmic reference; Node.js, no dependencies.
function refine(){
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],phys=[2000000n,20000000n,200000000n,2000000000n,20000000000n,40075000000n,384400000000n,4370000000000n,54600000000000n,300000000000000n,588000000000000n,1200000000000000n,2600000000000000n,4300000000000000n,7500000000000000n,9460730472580800000n,41343392165178096000n,9460730472580800000000n],goal=[45,75,105,180,315,450,730].map(x=>x*86400),ix=[6,7,8,14,15,16,17];
const floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n),ceil=(x,d)=>(x+d-1n)/d;
function run(m,{cad=10,late=3600,util=10000n,r=20n,cap=null,auto=false,max=1200*86400,frontiers=[1,2,10]}={}){
const w=m.map(BigInt),prefix=[0n];for(let i=0;i<a.length-1;i++){let d=a[i+1]-a[i];prefix.push(prefix[i]+w[i]*d+floor((w[i+1]-w[i])*(d-1n),2n));}
function F(n){let i=a.length-1;while(i>0&&n<a[i])i--;let k=n-a[i];return prefix[i]+w[i]*k+(i===a.length-1?0n:floor((w[i+1]-w[i])*k*(k-1n),2n*(a[i+1]-a[i])));}
let t=0,e=1n,c=2n,n=3n,cash=75000n,coal=6000n,v=0n,ur=0n,gr=0n,wr=0n,gross=0n,expense=0n,spend=25000n,hits=Array(18).fill(null),fh=frontiers.map(()=>null),epoch=-1,quota=0n,pn=F(n);
function price(b,q){return b+F(n+q)-pn;}
function buy(){if(cap===0n)return;let reserve=e*600n+ceil((e*100n+c*20n)*60n,3600n),budget=cash>reserve?cash-reserve:0n;if(auto){if(t<28800)return;let ep=Math.floor(t/3600);if(ep!==epoch){epoch=ep;quota=cash/2n;}if(budget>quota)budget=quota;}
if(c<10n){let q=0n;for(let j=1n;j<=10n-c;j++)if(price(25000n*j,j)<=budget)q=j;let z=price(25000n*q,q);cash-=z;spend+=z;c+=q;n+=q;pn=F(n);if(auto)quota-=z;return;}
let min=w.at(-1);for(let i=0;i<a.length-1;i++)if(a[i+1]>n&&w[i]<min)min=w[i];let l=0n,h=budget/(750000n+11n*(min-1n))+1n;if(cap!==null&&h>cap+1n)h=cap+1n;while(h-l>1n){let q=(l+h)/2n;if(price(750000n*q,11n*q)+605n*q<=budget)l=q;else h=q;}if(l){let z=price(750000n*l,11n*l);cash-=z;spend+=z;n+=11n*l;e+=l;c+=10n*l;pn=F(n);if(auto)quota-=z;}}
while(t<max){let p=t<3600?cad:late;if(t%p===0)buy();let d=t<3600?1:Math.min(p-t%p,3600-t%3600,max-t),N=BigInt(d),R=ceil((e*80000n+c*(20000n+40000n*util/10000n))*r,1000n),T=e*100000n,P=e*500000n,vt=P*1000n/R;if(vt>20000n)vt=20000n;if(T<R)vt=vt*(10000n*T/R)/10000n;v=v+500n*N<vt?v+500n*N:vt;let demand=e*10n*N,paid=demand>coal?demand-coal:0n;coal=coal>demand?coal-demand:0n;let u=ur+(e*100n+c*20n)*N,ex=paid+u/3600n;ur=u%3600n;let x=gr+c*511n*(v*10000n/20000n)*util*N,earn=x/100000000n;gr=x%100000000n;wr+=N;ex+=(wr/3600n)*(e+c);wr%=3600n;if(cash+earn<ex)return{hits,fh,t,stop:"negative interval net",conserved:false};cash+=earn-ex;gross+=earn;expense+=ex;t+=d;let len=(e+c)*20000n;for(let i=0;i<18;i++)if(hits[i]===null&&len>=phys[i])hits[i]=t;for(let i=0;i<fh.length;i++)if(fh[i]===null&&len>=phys.at(-1)*2n**BigInt(frontiers[i]))fh[i]=t;if(fh.at(-1)!==null)break;}
return{hits,fh,t,vehicles:String(e+c),engines:String(e),cash:String(cash),gross:String(gross),expense:String(expense),spend:String(spend),issued:String(n),conserved:cash===100000n+gross-expense-spend};}
const fixed=[100000,120000,450000,2600000,21750058,180000000,350000000];
// Seed 1 is retained; raise alpha anchor and offset galactic tail to keep overall duration.
const candidates=[[...fixed,450000000,550000000,600000000,800000000,1200000000,2500000000,2100000000],[...fixed,480000000,540000000,560000000,750000000,1050000000,3350000000,1400000000],[...fixed,480000000,540000000,560000000,750000000,1000000000,3600000000,1000000000],[...fixed,480000000,540000000,560000000,750000000,1200000000,3200000000,1300000000]];
const trials=candidates.map(m=>({m,...run(m,{frontiers:[1]})}));const score=x=>ix.reduce((s,i,j)=>s+Math.abs((x.hits[i]??1200*86400)-goal[j])/goal[j],0);const best=trials.reduce((x,y)=>score(x)<score(y)?x:y);
const scenarios=[["active",{}],["casual",{cad:600,late:28800}],["75% load",{util:7500n}],["r30",{r:30n}],["1000-block cap",{cap:1000n,max:1200*86400}],["budget proxy",{auto:true}],["passive",{cap:0n,max:45*86400}]].map(([name,o])=>({name,...run(best.m,o)}));
const windows=[[30,60],[60,90],[90,120],[120,240],[270,365],[360,540]];let passes=ix.slice(0,6).map((i,j)=>best.hits[i]!==null&&best.hits[i]>=windows[j][0]*86400&&best.hits[i]<=windows[j][1]*86400);
return{anchors:a.map(String),goal,ix,trials,best,score:score(best),scenarios,frontierTiers:[1,2,10],passes,conserved:[...trials,...scenarios].every(x=>x.conserved)};
}
console.log(JSON.stringify(refine(),null,2));
