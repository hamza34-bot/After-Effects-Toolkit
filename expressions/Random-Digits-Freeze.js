// Random Digits Freeze
// Apply to Source Text in Adobe After Effects

var finalNumber = "2026";
var duration = 3;
var speed = 15;

var t = time - inPoint;
var result = "";

if (t < duration) {
    seedRandom(Math.floor(t * speed), true);

    for (var i = 0; i < finalNumber.length; i++) {
        result += Math.floor(random(0, 10));
    }
} else {
    result = finalNumber;
}

result;
