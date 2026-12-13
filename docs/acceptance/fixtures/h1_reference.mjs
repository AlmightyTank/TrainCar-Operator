// H.1 independent reference, Node.js, no dependencies; not runtime gameplay.
const ceil=(a,b)=>(a+b-1n)/b;
const anchors=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n];
const goal=[450,2700,16200,64800,432000,1814400,3888000,6480000,9072000,15552000,27216000,38880000,63072000];
const names=["10","100","1000","10000","100000","Earth","Moon","Solar","Mars","Kuiper","Light year","Alpha","Galactic"];
const physical=[2000000n,20000000n,200000000n,2000000000n,20000000000n,40075000000n,384400000000n,4370000000000n,54600000000000n,300000000000000n,588000000000000n,1200000000000000n,2600000000000000n,4300000000000000n,7500000000000000n,9460730472580800000n,41343392165178096000n,9460730472580800000000n];
// Multipliers integer hundredths. Potential in cents for a nominal 20m acquisition unit.
// Cost function uses a weighted prefix sum; actual reference units are vehicles of 20m.
function potential(n,ms,kind="smooth"){if(kind==="constant"||kind==="revenue"||kind==="research")return n*100n;if(kind==="linear")return n*100n+n*(n-1n)/2n;if(kind==="poly")return n*100n+n*(n-1n)*(2n*n-1n)/600n;let total=0n;for(let i=0;i<anchors.length-1;i++){let a=anchors[i],b=anchors[i+1],w=b-a;if(n<=a)break;let k=n-a<w?n-a:w;let m=BigInt(ms[i]),delta=BigInt(ms[i+1])-m; // use signed floor at prefix, not JS truncation
let x=delta*k*(k-1n),d=2n*w;let q=x/d;if(x<0n&&x%d)q--;total+=m*k+q;if(n<=b)return total;}if(n>anchors.at(-1))total+=(n-anchors.at(-1))*BigInt(ms.at(-1));return total;}
function run(ms,{cad=10,late=3600,cap=null,util=10000n,resistance=20n,kind="smooth",max=900*86400,checkpoints=false}={}){let t=0,e=1n,c=1n,cash=100000n,coal=6000n,v=0n,ur=0n,gr=0n,wr=0n,issued=2n,gross=0n,expense=0n,spend=0n,hits=Array(13).fill(null),mh=Array(18).fill(null),notes=[],distance=0n;let Pn=potential(issued,ms,kind);
function price(q,B){return B*(potential(issued+q,ms,kind)-Pn)/100n;}
function blockPrice(q){return 750000n*(potential(issued+11n*q,ms,kind)-Pn)/1100n;}
function buy(){if(cap===0n)return;let reserve=e*600n+ceil((e*100n+c*20n)*60n,3600n),budget=cash>reserve?cash-reserve:0n;if(c<10n){let lo=0n;for(let q=1n;q<=10n-c;q++)if(price(q,25000n)<=budget)lo=q;let z=price(lo,25000n);cash-=z;spend+=z;c+=lo;issued+=lo;Pn=potential(issued,ms,kind);return}if(kind==="research"&&t<3600)return;let lo=0n,hi=budget/25000n+1n;if(cap!==null&&hi>cap+1n)hi=cap+1n;while(hi-lo>1n){let q=(lo+hi)/2n;if(blockPrice(q)+q*605n<=budget)lo=q;else hi=q;}if(lo){let z=blockPrice(lo);cash-=z;spend+=z;e+=lo;c+=10n*lo;issued+=11n*lo;Pn=potential(issued,ms,kind);}}
while(t<max){let p=t<3600?cad:late;if(t%p===0)buy();let n=t<3600?1:Math.min(p-t%p,3600-t%3600,max-t);let N=BigInt(n),M=e*80000n+c*(20000n+40000n*util/10000n),R=ceil(M*resistance,1000n),T=e*100000n,P=e*500000n,vt=P*1000n/R;if(vt>20000n)vt=20000n;if(T<R)vt=vt*(10000n*T/R)/10000n;let vv=v+500n*N;v=vv<vt?vv:vt;distance+=v*N;let demand=e*10n*N,paid=demand>coal?demand-coal:0n;coal=coal>demand?coal-demand:0n;let u=ur+(e*100n+c*20n)*N,ex=paid+u/3600n;ur=u%3600n;let den=100000000n*(kind==="revenue"?10n:1n),a=gr+c*511n*(v*10000n/20000n)*util*N,g=a/den;gr=a%den;wr+=N;ex+=(wr/3600n)*(e+c);wr%=3600n;if(cash+g<ex)return {hits,mh,t,stop:"negative interval net"};cash+=g-ex;gross+=g;expense+=ex;t+=n;for(let i=0;i<hits.length;i++)if(hits[i]===null&&e+c>=anchors[i+1])hits[i]=t;for(let i=0;i<mh.length;i++)if(mh[i]===null&&(e+c)*20000n>=physical[i])mh[i]=t;if(hits.at(-1)!==null||String(e).length>100)break;}
return {hits,mh,t,vehicles:String(e+c),engines:String(e),cash:String(cash),gross:String(gross),expense:String(expense),spend:String(spend),rp:String(BigInt(t)/60n),distance:String(distance),conserved:cash===100000n+gross-expense-spend};}
const seed=[100,500,100,2000,10000,50000,200000,500000,1000000,1500000,2000000,3000000,4000000,5000000];
// Earlier B step schedule is historical; seed uses same late multiplier order smoothed onto anchors.
// Coordinate search on positive anchors, finite number of deterministic trials, error uses integer relative deviation.
function error(x){return x.hits.reduce((s,t,i)=>s+Math.abs((t===null?900*86400:t)-goal[i])*10000/goal[i],0);}
function calibrate(){let m=seed.slice(),best=run(m),log=[{m:m.slice(),score:error(best),hits:best.hits}];for(let pass=0;pass<2;pass++){for(let i=1;i<m.length;i++){let local=m[i];for(let f of [50,75,125,150,200]){let trial=m.slice();trial[i]=Math.max(100,Math.floor(local*f/100));let x=run(trial);if(error(x)<error(best)){m=trial;best=x;}}}log.push({m:m.slice(),score:error(best),hits:best.hits});}return {m,best,log};}

const candidates=[[100,500,100,2000,10000,50000,200000,500000,1000000,1500000,2000000,3000000,4000000,5000000],[500,500,600,2200,12000,55000,230000,550000,700000,500000,700000,650000,1300000,1300000],[500,500,850,2600,16000,80000,300000,420000,550000,500000,600000,900000,1600000,1800000]];
const results=candidates.map(m=>({m,...run(m)}));
const score=x=>x.hits.reduce((s,t,i)=>s+Math.abs((t??900*86400)-goal[i])/goal[i],0);
const best=results.reduce((a,b)=>score(a)<score(b)?a:b);
const alternatives=["constant","linear","poly","revenue","research"].map(kind=>({kind,...run(seed,{kind,max:30*86400})}));
const sensitivity=[["active",{cad:10,late:3600}],["casual",{cad:600,late:28800}],["passive",{cap:0n}],["bounded expansion",{cad:10,late:3600,cap:1000n}],["75% load",{util:7500n}],["worst resistance",{resistance:30n}]].map(([name,opt])=>({name,...run(best.m,opt)}));
console.log(JSON.stringify({results,alternatives,sensitivity},null,2));
