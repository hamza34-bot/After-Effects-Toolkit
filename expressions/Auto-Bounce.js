// Automatic Bounce Expression
// Apply to Position, Scale, or Rotation

var amplitude = 0.05;
var frequency = 3;
var decay = 5;

var n = 0;

if (numKeys > 0) {
    n = nearestKey(time).index;
    if (key(n).time > time) {
        n--;
    }
}

if (n > 0) {
    var t = time - key(n).time;
    var v = velocityAtTime(key(n).time - thisComp.frameDuration / 10);

    value + v * amplitude *
    Math.sin(frequency * t * 2 * Math.PI) /
    Math.exp(decay * t);
} else {
    value;
}
