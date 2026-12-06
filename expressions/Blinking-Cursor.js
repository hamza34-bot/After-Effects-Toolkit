// Append blinking cursor
// Apply to: Source Text
value.toString()+(Math.floor((time-inPoint)*2)%2===0?"|":"");
