// Task 1: Decode the Following Reversed Messages
const message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
const message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
const message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
const message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";

const decodeMessage = (message) => {
  return message.split('').reverse().join('');
};
console.log(decodeMessage(message1));
console.log(decodeMessage(message2));
console.log(decodeMessage(message3));
console.log(decodeMessage(message4));
// Task 2: Write your own reverse messages
const myMessage1 = "Believe in yourself and all that you are.";
const myMessage2 = "The only way to do great work is to love what you do.";
const myMessage3 = "Success is not final, failure is not fatal: It is the courage to continue that counts.";
const myMessage4 = "Don't watch the clock; do what it does. Keep going.";
console.log(decodeMessage(myMessage1));
console.log(decodeMessage(myMessage2));
console.log(decodeMessage(myMessage3));
console.log(decodeMessage(myMessage4));