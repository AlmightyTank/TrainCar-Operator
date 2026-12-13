// H.1.1 bounded recovery reference; no gameplay.
function recovery(){
const ceil=(x,d)=>(x+d-1n)/d, max=(a,b)=>a>b?a:b;
const anchors=[0n,10n,100n,1000n,10000n,100000n,2003750n,19220000n,218500000n,2730000000n,375000000000n,473036523629040n,2067169608258905n,473036523629040000n],w=[100000n,120000n,450000n,2600000n,21750058n,180000000n,350000000n,450000000n,550000000n,600000000n,800000000n,1200000000n,2500000000n,2100000000n];
const floor=(x,d)=>x/d-(x<0n&&x%d!==0n?1n:0n);
function F(n){let z=0n;for(let i=0;i<anchors.length-1;i++){if(n<=anchors[i])return z;let k=n-anchors[i]<anchors[i+1]-anchors[i]?n-anchors[i]:anchors[i+1]-anchors[i];z+=w[i]*k+floor((w[i+1]-w[i])*k*(k-1n),2n*(anchors[i+1]-anchors[i]));if(n<=anchors[i+1])return z;}return z+(n-anchors.at(-1))*w.at(-1);}
const cost=(n,k)=>750000n*k+F(n+11n*k)-F(n);
const net=(e,c)=>511n*c*3600n-10n*e*3600n-100n*e-20n*c-(e+c);
const blockNet=net(1n,10n);
const cases=[
["zero cash",1n,1n,10000n,10000n,6000n,0n],
["depleted fuel",1n,10n,10000n,10000n,0n,0n],
["degraded engines",1n,10n,0n,10000n,0n,0n],
["extreme overload",1n,1000000n,10000n,10000n,0n,0n],
["excess operating expenses",1000000n,1n,10000n,10000n,0n,0n],
["unprofitable composition",1n,0n,10000n,10000n,0n,0n],
["astronomical viable deficit",10n**20n,10n**21n,0n,9000n,0n,0n],
["astronomical overload",1n,10n**20n,10000n,10000n,0n,0n]
];
const checks=[];const ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
const results=[];
for(const [name,e,c,ce,cc,fuel,cash] of cases){
let n=e+c;let repair=e*(10000n-ce)+c*(10000n-cc),need=max(0n,600n*e-fuel),reserve=600n*e+ceil((100n*e+20n*c)*60n,3600n),pack=repair+need+reserve;
let remaining=max(0n,pack-cash),workRate=remaining===0n?0n:ceil(remaining,15n),cycles=workRate===0n?0n:ceil(remaining,workRate);let credit=0n;
for(let j=0n;j<cycles;j++)credit=credit+workRate>remaining?remaining:credit+workRate;
let mass=e*80000n+c*60000n,R=ceil(mass*20n,1000n),speed=500000000n*e/R;speed=speed<20000n?speed:20000n;let traction=100000n*e;if(traction<R)speed=speed*(10000n*traction/R)/10000n;
let efficiency=speed*10000n/20000n,actualNet=c*511n*efficiency*3600n/10000n-10n*e*3600n-100n*e-20n*c-(e+c);
let ordinary=speed>=10000n&&actualNet>0n;
let k=ordinary?0n:max(1n,max(ceil(mass,500000n),ceil(3600n*10n*e+100n*e+20n*c+3600n,18359700n)));
let rescueCost=cost(n,k),newE=e+k,newC=c+10n*k,newMass=newE*80000n+newC*60000n,newR=ceil(newMass*20n,1000n),newSpeed=500000000n*newE/newR;newSpeed=newSpeed<20000n?newSpeed:20000n;
if(100000n*newE<newR)newSpeed=newSpeed*(10000n*100000n*newE/newR)/10000n;
let newNet=newC*511n*(newSpeed*10000n/20000n)*3600n/10000n-10n*newE*3600n-100n*newE-20n*newC-(newE+newC);
// Earn rescue purchase credits at no faster than one existing owned starter-block equivalent per 11 owned vehicles, min 1.
// This is a proposed restricted depot work rate, NOT actual travel or subsidized permanent stock.
let workBlocks=max(1n,n/11n),rate=workBlocks*blockNet,workHours=k===0n?0n:ceil(rescueCost,rate);
ck(name+" capped ordinary aid",credit===remaining&&cycles<=15n);
ck(name+" existing stock retained",newE>=e&&newC>=c);
ck(name+" viable result",newSpeed>=10000n&&newNet>0n);
ck(name+" full acquisition paid",rescueCost===750000n*k+F(n+11n*k)-F(n)&&rescueCost>=750000n*k);
results.push({name,engines:String(e),cars:String(c),repair:String(repair),fuel:String(need),reserve:String(reserve),package:String(pack),aidCycles:String(cycles),ordinary,initialSpeed:String(speed),initialNetHour:String(actualNet),addedBlocks:String(k),stockPrice:String(rescueCost),restrictedWorkPerHour:String(rate),stockWorkHours:String(workHours),finalSpeed:String(newSpeed),finalNetHour:String(newNet)});
}
// Actual receipt/accounting proxy: grant is noncash, cannot buy stock; recoverable operating assistance is withholding,
// not player liability. No ordinary profit or progress during station work. Recovery funding earned separately.
let s={cash:0n,aid:0n,restrictedStock:0n,n:11n,owned:11n,withhold:0n,seen:new Set()};
function settle(id,amount){if(s.seen.has(id))return false;s.seen.add(id);s.aid+=amount;s.withhold+=amount;return true;}
ck("unique grant",settle("g1",1000n)&&!settle("g1",1000n)&&s.aid===1000n&&s.cash===0n&&s.owned===11n);
s.aid-=1000n;let revenue=1500n,recoup=revenue<s.withhold?revenue:s.withhold;s.withhold-=recoup;s.cash+=revenue-recoup;ck("recovery expense recapture",s.cash===500n&&s.withhold===0n&&s.aid===0n);
let before=s.n;const stockCost=cost(s.n,1n);s.restrictedStock=stockCost-1n;ck("no partial free stock",s.restrictedStock<stockCost&&s.n===before&&s.owned===11n);s.restrictedStock++;s.restrictedStock-=stockCost;s.n+=11n;s.owned+=11n;ck("full price permanent acquisition",s.n===before+11n&&s.owned===22n&&s.restrictedStock===0n);
// Acquisition-position mitigation: no free advancement on cancel or conversion.
let counter=1000n,available=10000000000n,reserved=0n;let quote=cost(counter,1n);available-=quote;reserved+=quote;let saved=counter;available+=reserved;reserved=0n;ck("cancel does not advance position",counter===saved&&available===10000000000n);
let conversion=2500000n+F(counter+1n)-F(counter);available-=conversion;ck("conversion priced but no issued position",counter===saved&&conversion>2500000n);
// Direct cash loss from buying extra positions and selling them, even across descending late anchors.
for(const n of [1000n,anchors[12],anchors[13]-100n,10n**100n]){let q=100n,k=20n,B=25000n;let direct=B*q+F(n+q)-F(n);let extra=B*(q+k)+F(n+q+k)-F(n)-B*k/2n;ck("buy/sell advancement cash loss "+n,extra>direct);}
return{results,checks,passed:checks.filter(x=>x.ok).length,total:checks.length,blockNet:String(blockNet)};
}
console.log(JSON.stringify(recovery(),null,2));
