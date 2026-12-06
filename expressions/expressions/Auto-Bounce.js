// Damped overshoot after keyframes
// Apply to: Position, Scale, Rotation
var n=0;
if(numKeys){n=nearestKey(time).index;if(key(n).time>time)n--;}
if(n>0){var t=time-key(n).time;var v=velocityAtTime(key(n).time-thisComp.frameDuration/10);value+v*0.05*Math.sin(6*Math.PI*t)/Math.exp(5*t);}else value;
