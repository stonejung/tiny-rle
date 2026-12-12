let f=require("fs"),p="/input/",[n]=f.readdirSync(p);
f.writeFileSync(`/output/${n.slice(0,-2)}out`,(f.readFileSync(p+n)+"").replace(/(\w)\1*/g,m=>m.length+m[0]).replace(/.*\n/,""))