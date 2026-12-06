// Upward drift with sideways sway
// Apply to: Position
var t=time-inPoint,p=value.slice();p[0]+=15*Math.sin(t*1.5);p[1]-=25*t;p;
