"""
CT interpreter in Python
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
"""
def firstdigit(x):
    for t in x:
        if t.isdigit():
            return t
def ct(d, cmd):
    if cmd == ";":
        return d.replace(firstdigit(d), " ", 1)
    elif cmd.isdigit() and firstdigit(d) == "1":
        return d + cmd
    else:
        return d
p = input("Program: ")
d = input("Data-string: ")
t = 0
while not d.isspace():
    print(d := ct(d, p[t % len(p)]))
    t += 1
