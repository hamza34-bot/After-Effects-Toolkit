// Random digits then final text
// Apply to: Source Text
var target="2026",d=3,rate=15;
var t=time-inPoint,s="";
seedRandom(Math.floor(t*rate),true);
for(var i=0;i<target.length;i++) s+=Math.floor(random(0,10));
t<d?s:target;
