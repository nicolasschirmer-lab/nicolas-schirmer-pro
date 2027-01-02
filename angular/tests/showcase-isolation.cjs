const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../src/showcase');
const ts=require('typescript');
const allowed=new Set(['@angular/core','@angular/platform-browser','@angular/router']);
const files=fs.readdirSync(root,{withFileTypes:true});
for(const entry of files){
 assert(entry.isFile()&&!entry.isSymbolicLink(),'Unexpected directory or link: '+entry.name);
 if(!entry.name.endsWith('.ts')){assert.equal(entry.name,'index.html');continue;}
 const source=fs.readFileSync(path.join(root,entry.name),'utf8');
 const ast=ts.createSourceFile(entry.name,source,ts.ScriptTarget.Latest,true);
 assert.equal(ast.parseDiagnostics.length,0);
 function visit(node){
 if(ts.isImportDeclaration(node)||ts.isExportDeclaration(node)){
 const spec=node.moduleSpecifier;
 if(spec){assert(ts.isStringLiteral(spec));const name=spec.text;
 assert(allowed.has(name)||(/^\.\/[a-z][a-z0-9-]*$/.test(name)&&fs.existsSync(path.join(root,name+'.ts'))),'Forbidden import: '+name);}
 }
 assert(!ts.isImportEqualsDeclaration(node),'Import equals forbidden');
 if(ts.isCallExpression(node))assert(node.expression.kind!==ts.SyntaxKind.ImportKeyword&&node.expression.getText(ast)!=='require','Dynamic import forbidden');
 ts.forEachChild(node,visit);
 }
 visit(ast);
 assert(!/\b(fetch|HttpClient|XMLHttpRequest|WebSocket|localStorage|sessionStorage|sendBeacon|EventSource)\b/.test(source),'Network/storage marker: '+entry.name);
 console.log('PASS source policy '+entry.name);
}
