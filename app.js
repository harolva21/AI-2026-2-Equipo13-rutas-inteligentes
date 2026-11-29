
const N=7, MIN_EDGE=.8;
const nodeName=([x,y])=>String.fromCharCode(65+x)+(y+1);
const key=([x,y])=>x+","+y;
function edgeCost(a,b){const [x1,y1]=a,[x2,y2]=b;const k=(x1*7+y1*3+x2*5+y2*11)%7;return +(MIN_EDGE*(1+k*.12)).toFixed(3)}
function neighbors(n){const [x,y]=n;return [[1,0],[0,1],[-1,0],[0,-1]].map(([dx,dy])=>[x+dx,y+dy]).filter(([a,b])=>a>=0&&a<N&&b>=0&&b<N).map(v=>[v,edgeCost(n,v)])}
function parseNode(s){return [s.charCodeAt(0)-65,Number(s.slice(1))-1]}
function routeCost(path){return path.slice(1).reduce((sum,n,i)=>sum+edgeCost(path[i],n),0)}
function baseline(s,g){let [x,y]=s,[ax,ay]=[6,0],p=[[x,y]];while(x!==ax){x+=ax>x?1:-1;p.push([x,y])}while(y!==ay){y+=ay>y?1:-1;p.push([x,y])}let [gx,gy]=g;while(x!==gx){x+=gx>x?1:-1;p.push([x,y])}while(y!==gy){y+=gy>y?1:-1;p.push([x,y])}return {path:p,expanded:0}}
function bfs(s,g){const q=[s],prev=new Map([[key(s),null]]);let head=0,expanded=0;while(head<q.length){const u=q[head++];expanded++;if(key(u)===key(g))break;for(const [v] of neighbors(u)){if(!prev.has(key(v))){prev.set(key(v),u);q.push(v)}}}return {path:rebuild(prev,g),expanded}}
function rebuild(prev,g){let cur=g,p=[];while(cur){p.push(cur);cur=prev.get(key(cur))}return p.reverse()}
function astar(s,g){const h=n=>(Math.abs(n[0]-g[0])+Math.abs(n[1]-g[1]))*MIN_EDGE;let open=[{n:s,g:0,f:h(s)}],came=new Map([[key(s),null]]),scores=new Map([[key(s),0]]),closed=new Set(),expanded=0;while(open.length){open.sort((a,b)=>a.f-b.f||a.g-b.g);const cur=open.shift(),u=cur.n;if(closed.has(key(u)))continue;closed.add(key(u));expanded++;if(key(u)===key(g))break;for(const [v,w] of neighbors(u)){const tentative=cur.g+w;if(tentative<(scores.get(key(v))??Infinity)){scores.set(key(v),tentative);came.set(key(v),u);open.push({n:v,g:tentative,f:tentative+h(v)})}}}return {path:rebuild(came,g),expanded}}
function timed(fn){const t=performance.now(),r=fn(),ms=performance.now()-t;return {...r,ms}}
function fmtPath(p){return p.map(nodeName).join(" → ")}
function renderMap(routes,s,g){const svg=document.getElementById("map"),pos=n=>[55+n[0]*98,45+n[1]*75];let out="";for(let x=0;x<N;x++)for(let y=0;y<N;y++){const a=[x,y];for(const [b] of neighbors(a)){if(b[0]>x||(b[0]===x&&b[1]>y)){const [x1,y1]=pos(a),[x2,y2]=pos(b);out+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#cbd5e1" stroke-width="3"/>`}}}
const draw=(p,color,width)=>{for(let i=1;i<p.length;i++){const [x1,y1]=pos(p[i-1]),[x2,y2]=pos(p[i]);out+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity=".9"/>`}};
draw(routes.base.path,"#f59e0b",5);draw(routes.bfs.path,"#2563eb",3.5);draw(routes.astar.path,"#0f766e",2.5);
for(let x=0;x<N;x++)for(let y=0;y<N;y++){const n=[x,y],[cx,cy]=pos(n),is=key(n)===key(s),ig=key(n)===key(g);out+=`<circle cx="${cx}" cy="${cy}" r="${is||ig?10:6}" fill="${is?"#16a34a":ig?"#dc2626":"#fff"}" stroke="#334155" stroke-width="1.5"/><text x="${cx}" y="${cy-12}" text-anchor="middle" font-size="11" fill="#334155">${nodeName(n)}</text>`}
svg.innerHTML=out}
function showResults(s,g,all){const rows=[["Base",all.base],["BFS",all.bfs],["A*",all.astar]];document.getElementById("results").innerHTML=rows.map(([n,r])=>`<tr><td><b>${n}</b></td><td>${routeCost(r.path).toFixed(2)}</td><td>${r.path.length-1}</td><td>${r.expanded}</td><td>${r.ms.toFixed(4)}</td></tr>`).join("");const bd=routeCost(all.base.path),ad=routeCost(all.astar.path);document.getElementById("bestDistance").textContent=ad.toFixed(2)+" km";document.getElementById("saving").textContent=((bd-ad)/bd*100).toFixed(1)+"%";document.getElementById("expanded").textContent=all.astar.expanded;document.getElementById("paths").innerHTML=rows.map(([n,r])=>`<p><b>${n}:</b> ${fmtPath(r.path)} <span class="badge">${routeCost(r.path).toFixed(2)} km</span></p>`).join("");renderMap(all,s,g)}
function compare(s,g){return {base:timed(()=>baseline(s,g)),bfs:timed(()=>bfs(s,g)),astar:timed(()=>astar(s,g))}}
const scenarios=[[ [0,0],[6,6] ],[[0,6],[6,0]],[[1,1],[5,5]],[[6,1],[0,5]],[[2,0],[4,6]]];
const o=document.getElementById("origin"),d=document.getElementById("destination");
for(let x=0;x<N;x++)for(let y=0;y<N;y++){const nm=nodeName([x,y]);o.add(new Option(nm,nm));d.add(new Option(nm,nm))}
o.value="A1";d.value="G7";
document.getElementById("run").onclick=()=>{const s=parseNode(o.value),g=parseNode(d.value);if(key(s)===key(g)){alert("El origen y el destino deben ser diferentes.");return}showResults(s,g,compare(s,g))};
document.getElementById("batch").onclick=()=>{const sums={base:{d:0,n:0,t:0},bfs:{d:0,n:0,t:0},astar:{d:0,n:0,t:0}};scenarios.forEach(([s,g])=>{const r=compare(s,g);for(const k of Object.keys(sums)){sums[k].d+=routeCost(r[k].path);sums[k].n+=r[k].expanded;sums[k].t+=r[k].ms}});const rows=[["Base",sums.base],["BFS",sums.bfs],["A*",sums.astar]];document.getElementById("batchResults").innerHTML=`<table><thead><tr><th>Método</th><th>Distancia media (km)</th><th>Nodos medios</th><th>Tiempo medio (ms)</th></tr></thead><tbody>${rows.map(([n,v])=>`<tr><td><b>${n}</b></td><td>${(v.d/5).toFixed(2)}</td><td>${(v.n/5).toFixed(1)}</td><td>${(v.t/5).toFixed(4)}</td></tr>`).join("")}</tbody></table><p class="muted">Promedios de cinco pares de origen y destino predefinidos. Los tiempos dependen del navegador y del equipo.</p>`};
document.getElementById("run").click();
