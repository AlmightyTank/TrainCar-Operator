// Exact length-based reference, Node.js.
function lengthReference(){
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n].map(x=>x*20000n),w=[100000n,120000n,450000n,2600000n,21750058n,180000000n,350000000n,450000000n,550000000n,600000000n,800000000n,1200000000n,2500000000n,2100000000n],phys=[2000000n,20000000n,200000000n,2000000000n,20000000000n,40075000000n,384400000000n,4370000000000n,54600000000000n,300000000000000n,588000000000000n,1200000000000000n,2600000000000000n,4300000000000000n,7500000000000000n,9460730472580800000n,41343392165178096000n,9460730472580800000000n];
const ceil=(x,d)=>(x+d-1n)/d,floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n);
// Exact interpolation of old discrete 20m prefix at integer mm, not continuous integration.
// Guarantees exact old quotes for all 20m-aligned quantities and telescoping for any length.
const prefix=[0n];for(let i=0;i<a.length-1;i++){let d=(a[i+1]-a[i])/20000n;prefix.push(prefix[i]+w[i]*d+floor((w[i+1]-w[i])*(d-1n),2n));}
function oldS(n){let mm=n*20000n,i=a.length-1;while(i>0&&mm<a[i])i--;let k=(mm-a[i])/20000n;return prefix[i]+w[i]*k+(i===a.length-1?0n:floor((w[i+1]-w[i])*k*(k-1n),2n*((a[i+1]-a[i])/20000n)));}
function F(mm){let q=mm/20000n,r=mm%20000n,b=oldS(q);return b+(oldS(q+1n)-b)*r/20000n;}
const cat={L01:[500000,20000,80000,0,100000,500000,20000,10,100,0],L02:[2500000,22000,100000,0,200000,1500000,30000,32,180,2],L03:[10000000,22000,90000,0,250000,3000000,50000,40,220,3],C01:[25000,20000,20000,40000,0,0,30000,0,20,0],C02:[45000,18000,24000,60000,0,0,30000,0,25,1],C03:[80000,20000,28000,50000,0,0,30000,0,30,2],C04:[100000,22000,22000,55000,0,0,40000,0,25,2],C05:[180000,24000,26000,70000,0,0,50000,0,35,3],C06:[300000,22000,30000,40000,0,0,50000,4,50,3],C07:[150000,24000,35000,8000,0,0,60000,0,45,2],C08:[500000,26000,40000,4000,0,0,60000,0,80,4],C09:[250000,20000,30000,0,0,0,60000,0,60,2],C10:[600000,22000,35000,0,0,0,80000,0,50,3],C11:[1500000,24000,40000,0,0,0,80000,0,90,4],C12:[5000000,30000,60000,0,0,0,80000,0,150,5]};
// C12 rated speed corrected to 80000 below.
cat.C12[6]=80000;
const profiles={steam:{L01:1,C01:10},freight:{L01:1,C01:2,C02:2,C03:2,C04:2,C05:1,C06:1},passenger:{L01:1,C07:5,C08:5},diesel:{L02:1,C01:10,C04:10,C05:10,C07:10},electric:{L03:1,C01:20,C04:20,C05:20,C06:20},services:{L01:1,C01:7,C09:1,C11:1,C12:1},balanced:{L01:1,C01:4,C04:2,C07:2,C09:1,C10:1}};
const normalized={C01:511,C02:482,C03:551,C04:618,C05:686,C06:646,C07:662,C08:763};
function run(name,rates,{util=10000n,r=30n,max=1200*86400}={}){
let counts={L01:1n,C01:2n},n=60000n,cash=75000n,gross=0n,expense=0n,spend=25000n,t=0,coalGrant=6000n,ur=0n,gr=0n,wr=0n,rpr=0n,rp=0n,workr=0n,work=0n,v=0n,mh=Array(18).fill(null),nh=Array(5).fill(null),world=0,firstMixed=null,pn=F(n);
function stats(lines){let mass=0n,len=0n,traction=0n,power=0n,vcap=20000n,fuel=0n,up=0n,rate=0n,lab=0n,factory=0n,maint=0n,total=0n;for(const [id,q] of Object.entries(lines)){if(q===0n)continue;let [b,l,m,p,tr,pw,sp,fu,u]=cat[id].map(BigInt);mass+=q*(m+p*util/10000n);len+=q*l;traction+=q*tr;power+=q*pw;if(sp<vcap)vcap=sp;fuel+=q*fu;up+=q*u;rate+=q*BigInt(rates[id]??0);total+=q;if(id==="C11")lab+=q*60n;if(id==="C12")factory+=q*50n;if(id==="C09")maint+=q*100n;}return{mass,len,traction,power,vcap,fuel,up,rate,lab,factory,maint,total};}
let st=stats(counts);
function buy(){let reserve=60n*st.fuel+ceil(st.up,60n),budget=cash>reserve?cash-reserve:0n;let lines;if((counts.C01??0n)<10n)lines={C01:1};else if(Object.keys(profiles[name]).every(id=>cat[id][9]<=world))lines=profiles[name];else lines=profiles.steam;
let base=0n,len=0n,q=0n;for(const [id,k] of Object.entries(lines)){base+=BigInt(k)*BigInt(cat[id][0]);len+=BigInt(k)*BigInt(cat[id][1]);q+=BigInt(k);}
let min=2100000000n;for(let i=0;i<a.length-1;i++)if(a[i+1]>n&&w[i]<min)min=w[i];
const support=60n*stats(Object.fromEntries(Object.entries(lines).map(([id,x])=>[id,BigInt(x)]))).fuel;
function cost(k){return base*k+F(n+len*k)-pn;}
let l=0n,h=budget/(base+len*(min-1n)/20000n)+1n;if(lines.C01===1&&q===1n&&h>11n-(counts.C01??0n))h=11n-counts.C01;
while(h-l>1n){let k=(h+l)/2n;if(cost(k)+k*support<=budget)l=k;else h=k;}
if(l){let z=cost(l);cash-=z;spend+=z;n+=len*l;pn=F(n);for(const [id,k] of Object.entries(lines))counts[id]=(counts[id]??0n)+BigInt(k)*l;st=stats(counts);if(lines!==profiles.steam&&q>1n&&firstMixed===null)firstMixed=t;}}
while(t<max){let p=t<3600?10:3600;if(t%p===0)buy();let d=t<3600?1:Math.min(3600-t%3600,max-t),N=BigInt(d),R=ceil(st.mass*r,1000n),vt=st.power*1000n/R;if(vt>st.vcap)vt=st.vcap;if(st.traction<R)vt=vt*(10000n*st.traction/R)/10000n;v=v+500n*N<vt?v+500n*N:vt;let coal=10n*(counts.L01??0n)*N,free=coal<coalGrant?coal:coalGrant;coalGrant-=free;let u=ur+st.up*N,ex=st.fuel*N-free+u/3600n;ur=u%3600n;let x=gr+st.rate*(v*10000n/st.vcap)*util*N,earn=x/100000000n;gr=x%100000000n;wr+=N;let wear=(wr/3600n)*st.total,covered=(wr/3600n)*st.maint;ex+=wear>covered?wear-covered:0n;wr%=3600n;if(cash+earn<ex)return{name,stop:"negative interval net",mh,nh,t,conserved:false};cash+=earn-ex;gross+=earn;expense+=ex;t+=d;rpr+=(60n+st.lab)*N;rp+=rpr/3600n;rpr%=3600n;workr+=st.factory*N;work+=workr/3600n;workr%=3600n;for(let i=0;i<18;i++)if(mh[i]===null&&st.len>=phys[i]){mh[i]=t;world=i+1;}for(let i=0;i<5;i++)if(nh[i]===null&&st.total>=a[i+1]/20000n)nh[i]=t;if(mh[17]!==null)break;}
return{name,mh,nh,t,firstMixed,cash:String(cash),gross:String(gross),expense:String(expense),spend:String(spend),issuedMm:String(n),length:String(st.len),rp:String(rp),workPotential:String(work),counts:Object.fromEntries(Object.entries(counts).map(([id,q])=>[id,String(q)])),conserved:cash===100000n+gross-expense-spend};}
const cases=Object.keys(profiles).map(n=>run(n,normalized));
const checks=[],ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
for(const n of [...a,10n**100n]){ck("aligned old prefix "+n,F(n)===oldS(n/20000n));ck("positive mm "+n,F(n+1n)>F(n));ck("mixed split "+n,F(n+68000n)-F(n)===F(n+22000n)-F(n)+F(n+68000n)-F(n+22000n));}
ck("steam unchanged",cases[0].mh.join(",")==="2271,14400,64800,432000,1458000,1908000,3780000,6307200,9392400,11610000,12495600,13453200,14536800,15285600,16189200,29379600,34779600,63241200");
ck("cash ledgers",cases.every(x=>x.conserved));
return{cases,checks,passed:checks.filter(x=>x.ok).length,total:checks.length,rates:normalized,profiles};
}
console.log(JSON.stringify(lengthReference(),null,2));
