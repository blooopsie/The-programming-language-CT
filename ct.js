/* CT interpreter in JS
Example:
Program: 101;0;
Datastring: 110
1101
11010
110101
 10101
 101010
  01010
  01010
  01010
  01010
   1010
   10100
    0100
    0100
    0100
    0100
     100
     1000
      000
      000
      000
      000
       00
       00
        0
        0
        0
        0
*/
function falphanum(x) {
    for (const t of x) {
        if (t.match(/^[0-9A-Za-z]*$/u)) {
            return t;
        }
    }
}
function ct(d, cmd) {
    if (cmd == ";") {
        return d.replace(falphanum(d), " ");
    } else if ("01".includes(cmd) && falphanum(d) === "1") {
        return d + cmd;
    } else {
        return d;
    }
}
let p = prompt();
let d = prompt();
let t = 0;
while (d.trim().length !== 0;) {
    console.log(d = ct(d, p[t % p.length]));
    t += 1;
}
