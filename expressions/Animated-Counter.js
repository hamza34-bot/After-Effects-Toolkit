// Animated Number Counter for Adobe After Effects
// Apply to Source Text

var startNumber = 0;
var endNumber = 100;
var duration = 3;
var decimals = 0;

var t = clamp(time - inPoint, 0, duration);
var value = ease(t, 0, duration, startNumber, endNumber);

value.toFixed(decimals);
