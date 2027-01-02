const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve('dist/showcase/browser');
assert(fs.statSync(path.join(root,'index.html')).isFile());
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){
const p=path.join(dir,e.name);assert(!e.isSymbolicLink(),'Unexpected symlink '+p);
if(e.isDirectory()){walk(p);continue;}
assert(e.isFile()&&/\.(html|js|css|txt|json|woff2?)$/.test(e.name),'Unexpected artifact '+p);
const b=fs.readFileSync(p);
assert(!/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|github_pat_[A-Za-z0-9_]{20,}|ghp_[A-Za-z0-9]{30,}/.test(b.toString('utf8')),'Potential credential in '+p);
console.log(crypto.createHash('sha256').update(b).digest('hex')+' '+path.relative(root,p));
}}
walk(root);
