// MCP stdio. Apenas leitura de um nó do projeto. stdout é reservado ao JSON-RPC.
import {createInterface} from 'node:readline';
import {createHash} from 'node:crypto';

const tool = {
  name: 'ler_frame',
  description: 'Lê estrutura, texto, medidas e estilos de um frame do Senac Games. Informe o link com node-id.',
  inputSchema: {type:'object', properties:{url:{type:'string'}}, required:['url'], additionalProperties:false}
};
const result = (text, isError=false) => ({content:[{type:'text',text}],isError});

async function readFrame(link) {
  let url;
  try { url = new URL(link); } catch { return result('Link inválido.',true); }
  const [,type,file] = url.pathname.split('/');
  const id = url.searchParams.get('node-id')?.replace('-',':');
  if (!['https://www.figma.com','https://figma.com'].includes(url.origin) ||
      !['file','design'].includes(type) || !file ||
      createHash('sha256').update(file).digest('hex') !== '13f1bbf0ac5f3dba5f3453ace847da4a7ad0b76f369c2895c88b52e36b7afb17' ||
      !/^\d+:\d+$/.test(id || '')) return result('Use um frame do projeto com node-id.',true);
  const token = process.env.FIGMA_API_KEY;
  if (!token) return result('Configure FIGMA_API_KEY nos secrets do Codespaces e reinicie o ambiente.',true);
  const endpoint = new URL('https://api.figma.com/v1/files/'+file+'/nodes');
  endpoint.search = new URLSearchParams({ids:id,depth:'4'});
  const response = await fetch(endpoint, {headers:{'X-Figma-Token':token},redirect:'error',signal:AbortSignal.timeout(15000)});
  if (!response.ok) return result('Figma HTTP '+response.status+'. Confira o acesso e a cota.',true);
  const root = (await response.json()).nodes?.[id]?.document;
  if (!root || ['CANVAS','DOCUMENT'].includes(root.type)) return result('Selecione um frame menor.',true);
  const nodes = [];
  function visit(n,parent) {
    if (nodes.length>=60 || n.visible===false) return;
    const {id,type,name,characters,absoluteBoundingBox,cornerRadius,layoutMode,itemSpacing,style}=n;
    const colors = n.fills?.filter?.(f=>f.visible!==false && f.type==='SOLID').map(f=>f.color);
    nodes.push({id,parent,type,name,text:characters?.slice(0,180),box:absoluteBoundingBox,colors,
      cornerRadius,layoutMode,itemSpacing,font:style?.fontFamily,size:style?.fontSize,weight:style?.fontWeight,
      padding:[n.paddingTop,n.paddingRight,n.paddingBottom,n.paddingLeft]});
    n.children?.forEach(child=>visit(child,id));
  }
  visit(root);
  return result(JSON.stringify({depth:4,limit:60,nodes}));
}

async function handle({id,method,params}) {
  if (id===undefined) return;
  const reply = {jsonrpc:'2.0',id};
  try {
    switch(method) {
      case 'initialize':
        reply.result={protocolVersion:params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:'senac-figma',version:'1.0.0'}};
        break;
      case 'ping': reply.result={}; break;
      case 'tools/list': reply.result={tools:[tool]}; break;
      case 'tools/call':
        reply.result=params.name===tool.name ? await readFrame(params.arguments?.url) : result('Ferramenta desconhecida.',true);
        break;
      default: reply.error={code:-32601,message:'Método desconhecido'};
    }
  } catch { reply.result=result('Falha na consulta. Confira a conexão e o frame.',true); }
  console.log(JSON.stringify(reply));
}

createInterface({input:process.stdin}).on('line',line=>{
  try { void handle(JSON.parse(line)); }
  catch { console.log(JSON.stringify({jsonrpc:'2.0',id:null,error:{code:-32700,message:'JSON inválido'}})); }
});
