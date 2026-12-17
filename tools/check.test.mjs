import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';

test('Oito páginas, idioma, título, navegação e arquivos locais',()=>{
  for (const page of ['index','galeria','categorias','jogo','jogar','cursos','sobre','contato']) {
    const html=readFileSync(page+'.html','utf8');
    for(const key of ['lang="pt-BR"','viewport','<title>','<main','<nav','tokens.css','global.css'])
      assert.ok(html.includes(key),page+' precisa de '+key);
    for(const [,path] of html.matchAll(/(?:href|src)=["']([^"'?#]+)["'?#]/g))
      if(!/^(?:https?:|mailto:|tel:|data:)/.test(path)) assert.ok(existsSync(path),page+' → '+path);
  }
});

test('Configuração e servidor MCP local sem acesso externo',()=>{
  const config=JSON.parse(readFileSync('opencode.json'));
  JSON.parse(readFileSync('.devcontainer/devcontainer.json'));
  const req=[
    ['initialize',{protocolVersion:'2025-03-26'}],['tools/list',{}],
    ['tools/call',{name:'ler_frame',arguments:{url:'https://example.org/?node-id=1-1'}}]
  ].map(([method,params],id)=>JSON.stringify({jsonrpc:'2.0',id,method,params})).join('\n');
  const [cmd,...args]=config.mcp.figma.command;
  const p=spawnSync(cmd,args,{input:req+'\n',encoding:'utf8',env:{PATH:process.env.PATH},timeout:4000});
  assert.equal(p.status,0,p.stderr);
  const replies=p.stdout.trim().split('\n').map(s=>JSON.parse(s)).sort((a,b)=>a.id-b.id);
  assert.equal(replies[0].result.protocolVersion,'2025-03-26');
  assert.deepEqual(replies[1].result.tools.map(t=>t.name),['ler_frame']);
  assert.equal(replies[2].result.isError,true);
});
