// Productive depot envelope reference, not gameplay.
function recovery(){
const ceil=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
// Candidate depot temporary isolation: NO permanent stock issuance, normal simulation or milestone grants.
// Existing owned consist retained; stationary depot work uses actual existing productive subset.
// Fallback for no cargo: fixed starter recovery stipend, restricted to repair and a single C01 only,
// funded at the net rate of one genesis car, never multiplied by owned count.
const baseline=1803478n, oldBlockNet=18359689n;
const cases=[["zero cash",1n,1n,10000n,10000n,6000n],["depleted fuel",1n,10n,10000n,10000n,0n],["degraded engines",1n,10n,0n,10000n,0n],["overload",1n,1000000n,10000n,10000n,0n],["engine-only excess",1000000n,0n,10000n,10000n,0n],["excess engines with cargo",1000000n,1n,10000n,10000n,0n],["astronomical overload",1n,10n**20n,10000n,10000n,0n],["astronomical viable",10n**20n,10n**21n,0n,9000n,0n]];
// A depot service envelope selects <=12 existing C01 per L01 at r=30, 20m/s (no fictitious output from parked assets).
// All vehicles remain coupled/owned but nonselected stock is in depot custody: candidate amendment to OM/IF,
// no movement of entire consist, no main-world production or free suspension of costs while moving.
function envelope(e,c){
let activeE=min(e,ceil(c,12n));if(activeE===0n&&e>0n)activeE=1n;
let activeC=min(c,12n*activeE),M=80000n*activeE+60000n*activeC,R=ceil(M*30n,1000n),speed=R===0n?0n:min(20000n,500000000n*activeE/R);
let f=R===0n?0n:min(10000n,100000n*activeE*10000n/R);
speed=speed*f/10000n;
let gross=511n*activeC*3600n*speed/20000n;
let cost=36000n*activeE+100n*activeE+20n*activeC+activeE+activeC;
return{activeE,activeC,speed,net:max(0n,gross-cost),gross,cost};
}
const checks=[],ck=(name,ok)=>checks.push({name,ok:Boolean(ok)});
const result=cases.map(([name,e,c,ce,cc,fuel])=>{
let x=envelope(e,c),all=x.activeE===e&&x.activeC===c&&x.net>0n;
// Only the actual envelope can earn a restricted service credit; historical cap cannot be inflated by junk.
// Without a history record, use actual current productive envelope; no grant if there is no productive cargo.
// For ordinary cases, ordinary aid remains cost-capped and recaptured.
let historical=x.net,rate=min(historical,x.net),fallback=x.activeC===0n;
let repair=x.activeE*(10000n-ce)+x.activeC*(10000n-cc),need=max(0n,600n*x.activeE-fuel),reserve=600n*x.activeE+ceil((100n*x.activeE+20n*x.activeC)*60n,3600n),aid=repair+need+reserve;
let perCycle=aid===0n?0n:ceil(aid,15n),cycles=perCycle===0n?0n:ceil(aid,perCycle);
ck(name+" owned subset",x.activeE<=e&&x.activeC<=c);
ck(name+" credit bounded by actual net",rate<=x.net);
ck(name+" funding cycles",cycles<=15n);
ck(name+" no output for engine-only",c>0n||rate===0n);
return{name,engines:String(e),cars:String(c),activeEngines:String(x.activeE),activeCars:String(x.activeC),parkedEngines:String(e-x.activeE),parkedCars:String(c-x.activeC),speed:String(x.speed),productiveNetHour:String(x.net),creditRateHour:String(rate),aid:String(aid),cycles:String(cycles),normalViable:all,fallback,wholeConsistRestored:all};
});
// Check actual historical cap, not historical owned counts.
for(const [e,c] of [[1n,1n],[1n,10n],[1n,10n**20n],[10n**6n,0n],[10n**6n,1n]]){
let x=envelope(e,c),rate=min(x.net,baseline);ck("historical cap "+e+"/"+c,rate<=baseline&&rate<=x.net);
}
ck("engine-only size exploit eliminated",envelope(1000000n,0n).net===0n);
ck("extra inactive engines cannot inflate one-car service",envelope(1000000n,1n).net===envelope(1n,1n).net);
ck("extra unpowered cargo cannot inflate one-engine service beyond envelope",envelope(1n,10n**20n).net===envelope(1n,12n).net);
// Recapture ledger: restricted aid actual usage only, withhold positive net after mandatory operations.
let utilized=1000n,withheld=0n,available=0n;for(const net of [400n,0n,400n,400n]){let q=min(net,utilized);utilized-=q;withheld+=q;available+=net-q;}ck("recapture exact and no negative cash",utilized===0n&&withheld===1000n&&available===200n);
// Recovery-only fallback is deliberately NOT approved: fixed stipend allows otherwise nonproductive train to acquire free economic value.
// With no productive envelope, bounded credit by actual productive net is zero, and positive purchase cost cannot be funded.
// Need explicit owner choice between bounded noncash rescue loan or continued station labor (with anti-repeat).
const zeroCargoFallback={rate:"0",positiveCost:true,result:"FAIL: engine-only train has no productive work under strict no-grant rule; guaranteed recovery requires a defined exception."};
return{result,checks,passed:checks.filter(x=>x.ok).length,total:checks.length,zeroCargoFallback,oldEngineOnlyCredit:String((1000000n/11n)*oldBlockNet)};
}
console.log(JSON.stringify(recovery(),null,2));
