// World-gated mixed-fleet sensitivity, not gameplay.
function mixed(){
const a=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],w=[100000n,120000n,450000n,2600000n,21750058n,180000000n,350000000n,450000000n,550000000n,600000000n,800000000n,1200000000n,2500000000n,2100000000n],phys=[2000000n,20000000n,200000000n,2000000000n,20000000000n,40075000000n,384400000000n,4370000000000n,54600000000000n,300000000000000n,588000000000000n,1200000000000000n,2600000000000000n,4300000000000000n,7500000000000000n,9460730472580800000n,41343392165178096000n,9460730472580800000000n];
const ceil=(a,b)=>(a+b-1n)/b,floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n),prefix=[0n];for(let i=0;i<a.length-1;i++){let d=a[i+1]-a[i];prefix.push(prefix[i]+w[i]*d+floor((w[i+1]-w[i])*(d-1n),2n));}
function F(n){let i=a.length-1;while(i>0&&n<a[i])i--;let k=n-a[i];return prefix[i]+w[i]*k+(i===a.length-1?0n:floor((w[i+1]-w[i])*k*(k-1n),2n*(a[i+1]-a[i])));}
const cat={L01:[500000,20000,80000,0,100000,500000,20000,10,100,0],L02:[2500000,22000,100000,0,200000,1500000,30000,32,180,2],L03:[10000000,22000,90000,0,250000,3000000,50000,40,220,3],C01:[25000,20000,20000,40000,0,0,30000,0,20,0],C02:[45000,18000,24000,60000,0,0,30000,0,25,1],C03:[80000,20000,28000,50000,0,0,30000,0,30,2],C04:[100000,22000,22000,55000,0,0,40000,0,25,2],C05:[180000,24000,26000,70000,0,0,50000,0,35,3],C06:[300000,22000,30000,40000,0,0,50000,4,50,3],C07:[150000,24000,35000,8000,0,0,60000,0,45,2],C08:[500000,26000,40000,4000,0,0,60000,0,80,4],C09:[250000,20000,30000,0,0,0,60000,0,60,2],C10:[600000,22000,35000,0,0,0,80000,0,50,3],C11:[1500000,24000,40000,0,0,0,80000,0,90,4],C12:[5000000,30000,60000,0,0,0,80000,0,150,5]};
const rates={C01:511,C02:482,C03:551,C04:618,C05:686,C06:646,C07:662,C08:763};
const profiles={
steam:{L01:1,C01:10},
freight:{L01:1,C01:2,C02:2,C03:2,C04:2,C05:1,C06:1},
passenger:{L01:1,C07:5,C08:5},
diesel:{L02:1,C01:10,C04:10,C05:10,C07:10},
electric:{L03:1,C01:20,C04:20,C05:20,C06:20},
services:{L01:1,C01:7,C09:1,C11:1,C12:1},
balanced:{L01:1,C01:4,C04:2,C07:2,C09:1,C10:1}
};
function run(name,{util=10000n,r=30n,late=3600,max=1100*86400}={}){
let counts={L01:1n,C01:2n},n=3n,cash=75000n,gross=0n,expense=0n,spend=25000n,t=0,coalGrant=6000n,ur=0n,gr=0n,wr=0n,rpr=0n,rp=0n,workr=0n,work=0n,v=0n,mh=Array(18).fill(null),nh=Array(5).fill(null),world=0,firstMixed=null,upgraded=false;let pn=F(n);
function stats(lines){let mass=0n,len=0n,traction=0n,power=0n,vcap=20000n,fuel=0n,up=0n,rate=0n,lab=0n,factory=0n,maint=0n,total=0n;for(const [id,q] of Object.entries(lines)){if(q===0n)continue;let [b,l,m,p,tr,pw,sp,fu,u]=cat[id].map(BigInt);mass+=q*(m+p*util/10000n);len+=q*l;traction+=q*tr;power+=q*pw;if(sp<vcap)vcap=sp;fuel+=q*fu;up+=q*u;rate+=q*BigInt(rates[id]??0);total+=q;if(id==="C11")lab+=q*60n;if(id==="C12")factory+=q*50n;if(id==="C09")maint+=q*100n;}return{mass,len,traction,power,vcap,fuel,up,rate,lab,factory,maint,total};}
let st=stats(counts);
function buy(){let reserve=60n*st.fuel+ceil(st.up,60n),budget=cash>reserve?cash-reserve:0n;let lines;
if((counts.C01??0n)<10n)lines={C01:1};else if(Object.keys(profiles[name]).every(id=>cat[id][9]<=world))lines=profiles[name];else lines=profiles.steam;
let base=0n,q=0n;for(const [id,k] of Object.entries(lines)){base+=BigInt(k)*BigInt(cat[id][0]);q+=BigInt(k);}
function cost(k){return base*k+F(n+q*k)-pn;}
let l=0n,h=budget/(base+q*99999n)+1n;if(lines.C01===1&&q===1n&&h>11n-(counts.C01??0n))h=11n-counts.C01;
while(h-l>1n){let k=(h+l)/2n;if(cost(k)+k*60n*stats(Object.fromEntries(Object.entries(lines).map(([id,x])=>[id,BigInt(x)]))).fuel<=budget)l=k;else h=k;}
if(l){let z=cost(l);cash-=z;spend+=z;n+=q*l;pn=F(n);for(const [id,k] of Object.entries(lines))counts[id]=(counts[id]??0n)+BigInt(k)*l;st=stats(counts);if(lines!==profiles.steam&&q>1n&&firstMixed===null)firstMixed=t;}
}
while(t<max){let p=t<3600?10:late;if(t%p===0)buy();let d=t<3600?1:Math.min(p-t%p,3600-t%3600,max-t),N=BigInt(d),R=ceil(st.mass*r,1000n),vt=st.power*1000n/R;if(vt>st.vcap)vt=st.vcap;if(st.traction<R)vt=vt*(10000n*st.traction/R)/10000n;v=v+500n*N<vt?v+500n*N:vt;let coal=10n*(counts.L01??0n)*N,free=coal<coalGrant?coal:coalGrant;coalGrant-=free;let u=ur+st.up*N,ex=st.fuel*N-free+u/3600n;ur=u%3600n;let x=gr+st.rate*(v*10000n/st.vcap)*util*N,earn=x/100000000n;gr=x%100000000n;wr+=N;let wear=(wr/3600n)*st.total;let covered=(wr/3600n)*st.maint;ex+=wear>covered?wear-covered:0n;wr%=3600n;if(cash+earn<ex)return{name,stop:"negative interval net",mh,nh,t,conserved:false};cash+=earn-ex;gross+=earn;expense+=ex;t+=d;rpr+=(60n+st.lab)*N;rp+=rpr/3600n;rpr%=3600n;workr+=st.factory*N;work+=workr/3600n;workr%=3600n;for(let i=0;i<18;i++)if(mh[i]===null&&st.len>=phys[i]){mh[i]=t;world=i+1;}for(let i=0;i<5;i++)if(nh[i]===null&&st.total>=a[i+1])nh[i]=t;if(mh[17]!==null)break;}
return{name,mh,nh,t,firstMixed,cash:String(cash),gross:String(gross),expense:String(expense),spend:String(spend),issued:String(n),length:String(st.len),rp:String(rp),workPotential:String(work),counts:Object.fromEntries(Object.entries(counts).map(([id,q])=>[id,String(q)])),conserved:cash===100000n+gross-expense-spend};}
const cases=Object.keys(profiles).map(n=>run(n));return{cases,profiles,rates,allConserved:cases.every(x=>x.conserved)};
}
console.log(JSON.stringify(mixed(),null,2));
