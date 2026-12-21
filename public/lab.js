'use strict';
(()=>{
 const excludedRepo=new RegExp(document.currentScript?.dataset.excludedRepo || '(?!)','i')
 const scope=document.currentScript?.parentElement
 if(!scope?.isConnected)return
 const $=selector=>scope.querySelector(selector)
 const print=$('#print')
 if(print){print.hidden=false;print.onclick=()=>window.print()}
 const get=key=>{try{return localStorage.getItem(key)}catch{}}
 const save=(key,value)=>{try{localStorage.setItem(key,value)}catch{}}
async function readData(url){
  const cached=get(url)
  if(cached){
    try{
      const {time,data}=JSON.parse(cached)
      if(Date.now()-time<3600000)return data
    }catch{}
  }
  const response=await fetch(url,{signal:AbortSignal.timeout(9000),credentials:'omit'})
  if(!response.ok)throw new Error('Activity unavailable')
  const data=await response.json()
  save(url,JSON.stringify({time:Date.now(),data}))
  return data
}
function element(tag,text){
  const el=document.createElement(tag)
  if(text!==undefined)el.textContent=text
  return el
}
async function contributions(){
  const data=await readData('https://github-contributions-api.jogruber.de/v4/kevish-dev?y=last')
  const days=data.contributions.filter(d=>/^\d{4}-\d\d-\d\d$/.test(d.date) && Number.isInteger(d.count))
    .sort((a,b)=>a.date.localeCompare(b.date)).slice(-365)
  if(!days.length)return
  const grid=element('div')
  grid.className='calendar'
  const start=new Date(days[0].date).getUTCDay()
  let total=0
  const formatter=new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'})
  for(const [i,d] of days.entries()){
    const col=Math.floor((i+start)/7)+1
    if((i===0 || d.date.endsWith('-01')) && i<days.length-14 && (i===0 || i>20)){
      const label=element('span',formatter.format(new Date(d.date)))
      label.style.gridArea='1 / '+col
      grid.append(label)
    }
    const cell=element('i')
    cell.style.gridArea=((i+start)%7+2)+' / '+col
    cell.dataset.level=d.level
    cell.title=d.date+' · '+d.count+(d.count===1?' contribution':' contributions')
    grid.append(cell)
    total+=d.count
  }
  const stats=element('div')
  stats.className='stats'
  stats.append(element('span',total.toLocaleString()+' contributions in the last '+days.length+' days'),'Less')
  for(let i=0;i<=4;i++){
    const key=element('i')
    key.dataset.level=i
    stats.append(key)
  }
  stats.append('More')
  const container=$('#activity')
  container.replaceChildren(grid,stats)
  container.scrollLeft=container.scrollWidth
}
async function pullRequests(){
  const data=await readData('https://api.github.com/search/issues?q=is%3Apr+is%3Amerged+author%3Akevish-dev+-user%3Akevish-dev&sort=updated&order=desc&per_page=50')
  const rows = data.items.filter(p=>!excludedRepo.test(p.html_url) && p.pull_request?.merged_at && /^https:\/\/github\.com\/[^/]+\/[^/]+\/pull\/\d+$/.test(p.html_url))
    .sort((a,b)=>b.pull_request.merged_at.localeCompare(a.pull_request.merged_at))
    .slice(0,$('.hero')?8:50)
  if(!rows.length)return
  const list=element('div')
  for(const row of rows){
    const link=element('a')
    link.href=row.html_url
    link.className='pr'
    link.rel='noopener noreferrer'
    link.target='_blank'
    const repo=row.html_url.split('/').slice(3,5).join('/')
    const content=element('div')
    content.append(element('small',repo+' #'+row.number+' · Merged '+row.pull_request.merged_at.slice(0,10)),row.title)
    link.append($('#pulls .i-git-merge').cloneNode(true),content,$('#pulls .i-arrow-up-right').cloneNode(true))
    list.append(link)
  }
  $('#pulls').replaceChildren(list)
}
if($('#activity'))contributions().catch(()=>{})
if($('#pulls'))pullRequests().catch(()=>{})

 const tool=$('#tool')
 if(!tool)return
 const key=tool.dataset.tool
 const el=(tag,text,cls)=>{
   const e=document.createElement(tag)
   if(text!=null)e.textContent=text
   if(cls)e.className=cls
   return e
 }
 const safeURL=href=>{
   const u=new URL(href,location.href)
   return u.protocol==='https:'||u.origin===location.origin&&u.protocol===location.protocol ? u.href : '#'
 }
 const link=(title,href)=>{
   const a=el('a',title)
   a.href=safeURL(href)
   if(a.origin===location.origin && a.pathname!=='/')a.pathname=a.pathname.replace(/\/$/,'')
   if(a.protocol==='file:'&&a.pathname.endsWith('/'))a.pathname+='index.html'
   return a
 }
 const button=(title,fn)=>{
   const b=el('button',title)
   b.type='button';b.onclick=fn
   return b
 }
 const panel=(title='')=>{
   const p=el('div',null,'panel')
   if(title)p.append(el('h3',title))
   tool.append(p)
   return p
 }
 const status=()=>{const n=el('div',null,'result');n.setAttribute('role','status');return n}
 const tabs=(parent,labels,fn)=>{
   const row=el('div',null,'choices')
   function choose(i){
     Array.from(row.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
     fn(i)
   }
   labels.forEach((s,i)=>row.append(button(s,()=>choose(i))))
   parent.append(row)
   choose(0)
   return choose
 }
 const slider=(parent,title,min,max,value,fn)=>{
   const l=el('label'),s=el('span'),input=el('input')
   input.type='range';input.min=min;input.max=max;input.value=value
   const update=()=>s.textContent=title+' · '+input.value
   update();input.oninput=()=>{update();fn()}
   l.append(s,input);parent.append(l)
   return ()=>Number(input.value)
 }
 const bar=(name,percent,value)=>{
   const row=el('div',null,'bar-line'),meter=el('div'),fill=el('i')
   fill.style.width=Math.max(0,Math.min(100,percent))+'%'
   meter.append(fill);row.append(el('span',name),meter,el('span',value))
   return row
 }
 async function json(url,options={}){
   const res=await fetch(url,{signal:AbortSignal.timeout(11000),...options})
   if(!res.ok)throw Object.assign(Error('Unavailable'),{status:res.status})
   return res.json()
 }
 const urls=(parent,items)=>items.forEach(([title,url])=>parent.append(link(title,url)))
 const flows={
   UnchartedOS:[
     ['Audio tap','Core Audio captures the host system’s samples. The tap excludes the app’s own playback to avoid a feedback loop.'],
     ['Host clock','Each chunk receives a future playback time. The host also queues a copy for its own speakers.'],
     ['Direct connection','Bonjour discovers the host. Each paired guest receives a separate encrypted stream over TCP.'],
     ['Guest buffer','The guest converts the target into local time, subtracts speaker latency and reads due frames from the buffer.']
   ],
   DCODE:[
     ['GitHub','A repository and pull request number identify the work behind an activity update.'],
     ['Contribution processing','The backend associates updates with contributors. One pull request may change many times.'],
     ['MongoDB','Indexed lookups narrow the records. Aggregation groups activity before scheduled batch writes.'],
     ['Dashboard','The student sees summaries and streaks. The latest update can take time to appear.']
   ],
   HeroCount:[
     ['README','An image request reaches the counter endpoint unless an intermediary serves a cached response.'],
     ['Function','The routing layer selects the counter ID and checks whether the request should count.'],
     ['Redis','A counted view increments the value. A preview reads the current value without changing it.'],
     ['SVG','The renderer formats digits and returns an image that a README can display.']
   ]
 }
 function architecture(){
   const p=panel(),nodes=el('div',null,'flow'),info=status()
   tabs(p,Object.keys(flows),i=>{
     nodes.replaceChildren()
     const steps=Object.values(flows)[i]
     steps.forEach(([name,text],j)=>{
       if(j)nodes.append(el('span','→'))
       const b=button(name,()=>{
         for(const child of nodes.querySelectorAll('button'))child.setAttribute('aria-pressed',String(child===b))
         info.replaceChildren(el('strong',name),el('p',text))
       })
       nodes.append(b)
     })
     nodes.firstChild.click()
   })
   p.append(nodes,info)
 }
 function sync(){
   const p=panel('One chunk, two clocks'),out=status()
   const arrival=slider(p,'Packet arrives after (ms)',0,760,180,draw)
   const offset=slider(p,'Guest clock offset (ms)',-150,150,40,draw)
   const latency=slider(p,'Guest output latency (ms)',0,220,65,draw)
   const lead=slider(p,'Target playback delay (ms)',250,850,500,draw)
   function draw(){
     const deadline=lead()-latency(), margin=deadline-arrival()
     out.replaceChildren(bar('Arrival',arrival()/8.5,arrival()+' ms'),bar('Render by',deadline/8.5,deadline+' ms'),bar('Audible',lead()/8.5,lead()+' ms'),
       el('strong',margin>=0?'On time · '+margin+' ms to spare':'Missed by '+(-margin)+' ms · silence for this chunk'),
       el('p',`Guest clock target: ${lead()} + (${offset()}) = ${lead()+offset()} ms. Start rendering at ${deadline+offset()} ms on that clock. The bars use host time.`))
   }
   p.append(out);draw()
 }
 function trace(){
   const p=panel('Illustrative request · no live traffic'),rows=el('ol'),next=button('Next step',advance)
   let i=0,steps=[]
   function advance(){
     if(i===steps.length){i=0;rows.replaceChildren()}
     rows.append(el('li',steps[i++]))
     next.textContent=i===steps.length?'Replay':'Next step'
   }
   tabs(p,['Normal view','Preview','Storage failure'],mode=>{
     steps=['GET /c/example.svg'+(mode===1?'?peek=1':''),'Route → validate counter ID and request type',
       mode===1?'Read current value · 41':mode===2?'Redis unavailable · no value returned':'Increment stored value · 41 → 42',
       mode===2?'Return 503 · storage unavailable':'Render SVG → 200 OK · image/svg+xml']
     i=0;rows.replaceChildren();advance()
   })
   p.append(rows,next)
   const live=panel('Live trace · public profile search'),out=status()
   const run=button('Trace a search for Swift',async()=>{
     run.disabled=true
     out.textContent='Sending read-only request…'
     const start=performance.now()
     try{
       const response=await fetch('../mcp',{method:'POST',signal:AbortSignal.timeout(8000),
         headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},
         body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name:'search_portfolio',arguments:{query:'Swift'}}})})
       const first=performance.now(),result=await response.json()
       const hits=JSON.parse(result.result.content[0].text)
       const list=el('ol')
       list.append(el('li','POST /mcp → tools/call · search_portfolio'),
         el('li','Server · '+(response.headers.get('Server-Timing')||'timing unavailable')),
         el('li','HTTP '+response.status+' · headers in '+(first-start).toFixed(1)+' ms'),
         el('li',hits.length+' passages decoded in '+(performance.now()-start).toFixed(1)+' ms total'))
       out.replaceChildren(list)
       if(hits.length)out.append(link(hits[0].title,hits[0].url))
     }catch{out.textContent='Live tracing requires the Node server. The simulation above works offline.'}
     finally{run.disabled=false}
   })
   live.append(run,out)
 }
 function playground(){
   const p=panel(),code=el('pre'),input=el('input'),out=status(),l=el('label','Input')
   input.type='number';input.min=0;input.max=99999;l.append(input)
   const examples=[
     [255, function signedByte(n){ return (n & 255) >= 128 ? (n & 255)-256 : n & 255 }],
     [65, function renderAt(latency){ return 500 - latency + ' ms' }],
     [8, function audioBandwidth(guests){return 48000 * 2 * 32 * guests / 1e6 + ' Mbps'}]
   ]
   let run
   tabs(p,['Signed byte','Render time','PCM bandwidth'],i=>{
     const [value,fn]=examples[i]
     input.value=value;code.textContent=fn.toString();run=fn;out.textContent=''
   })
   p.append(code,l,button('Run snippet',()=>{out.textContent=input.value!==''&&input.checkValidity()?'→ '+run(input.valueAsNumber):'Use a whole number from 0 to 99999.'}),out)
 }
 function benchmark(){
   const p=panel('Repeated ID lookups'),out=status()
   const count=slider(p,'Records',1000,25000,10000,()=>{out.textContent='Run again for the new sample size.'})
   const run=button('Run comparison',()=>{
     const rows=Array.from({length:count()},(_,id)=>({id})),ids=Array.from({length:600},(_,i)=>i*7919%rows.length)
     const t=performance.now()
     const linear=ids.map(id=>rows.find(r=>r.id===id))
     const u=performance.now()
     const index=new Map(rows.map(r=>[r.id,r]))
     const v=performance.now()
     const matches=ids.map(id=>index.get(id))
     const w=performance.now()
     const max=Math.max(u-t,w-u,0.01)
     out.replaceChildren(...[['Linear',u-t],['Build map',v-u],['Map reads',w-v]].map(([label,ms])=>bar(label,100*ms/max,ms.toFixed(2)+' ms')),
       el('p',linear.every((r,i)=>r===matches[i])?'All 600 results match. Include the build cost if you only use the index once. Times below browser resolution may show zero.':'Results differ.'))
   })
   p.append(run,out)
 }
 function debug(){
   const p=panel(),prompt=el('pre'),answers=el('div',null,'choices'),out=status()
   const puzzles=[
     ['Config: example.test/rest/v1\nRequest: /rest/v1/rest/v1/messages\nResult: route not found',['Wrong HTTP method','Duplicated service path','Expired session'],1,'Normalize the configured origin before appending the REST path. Test both a bare origin and a full endpoint.'],
     ['GET counter → storage error\nRead works. Increment works.\nScript operation unavailable.',['Unsupported store command','Wrong image size','CSS animation failure'],0,'The storage backend did not support the script. HeroCount added a fallback with an existence check and an increment.']
   ]
   tabs(p,['Portfolio','HeroCount'],i=>{
     const [report,options,correct,why]=puzzles[i]
     prompt.textContent=report;out.textContent=''
     answers.replaceChildren(...options.map((option,j)=>button(option,()=>{out.textContent=j===correct?'Solved. '+why:'Try again. Check the request and the operation that failed.'})))
   })
   p.append(prompt,answers,out)
 }
 function variants(){
   const p=panel(),content=el('div'),example=el('pre')
   tabs(p,['Action','Disclosure','Status'],i=>{
     const control=[button('Copy link',async e=>{try{await navigator.clipboard.writeText(location.href);e.target.textContent='Copied'}catch{e.target.textContent=location.href}}),el('details'),el('progress')][i]
     if(i===1)control.append(el('summary','How does this open?'),el('p','Native disclosure with keyboard support.'))
     if(i===2){control.max=100;control.value=68}
     content.replaceChildren(control);example.textContent=control.outerHTML
   })
   p.append(content,example)
 }
 function compare(){
   const p=panel(),frame=el('div',null,'compare')
   for(const file of ['neutron','university-fest']){
     const img=el('img');img.src='../images/'+file+'.webp';img.alt=file==='neutron'?'Desktop festival layout':'Countdown layout';frame.append(img)
   }
   p.append(frame)
   const amount=slider(p,'Countdown design (%)',0,100,50,draw)
   function draw(){frame.lastChild.style.clipPath='inset(0 '+(100-amount())+'% 0 0)'}
   draw()
 }
 function timeline(){
   const data=[
     ['2024 · October','First archived portfolio','museum'],['2024','Freelance engineering','experience'],
     ['2025 · Spring','Neutron festival','projects/neutron-2025'],['2025 · Summer','Love LeetCode','projects/love-leetcode'],['2025 · Summer','DCODE','projects/dcode'],['2025 · October','Kixar internship','experience'],
     ['2026 · May','SortMyPrep internship','blog/academic-ocr'],['2026 · October','HeroCount','projects/herocount'],['2026 · December','UnchartedOS desktop player','projects/unchartedos']
   ]
   const p=panel(),list=el('div',null,'milestones')
   tabs(p,['All','2024','2025','2026'],i=>{
     list.replaceChildren()
     for(const [date,event,slug] of data)if(!i||date.startsWith(2023+i)){
       const row=el('div');row.append(el('small',date),link(event,'../'+slug+'/'));list.append(row)
     }
   })
   p.append(list)
 }
 function gallery(){
   const p=panel(),view=el('div',null,'scene')
   if(key==='workspace')tabs(p,['Mac','Windows','Production'],i=>{
     view.replaceChildren(el('h3',['macOS · development','Windows 11 · testing','Linux · deployments'][i]),
       el('p',['Xcode for Swift and AppKit. Terminal and Homebrew for local tools. The audio work also involves comparing playback on multiple Macs.','My Windows setup is where I troubleshoot desktop software and games. It gives me a different view of how installation and device behavior affect users.','I use Linux servers with Docker, Nginx and GitHub Actions. Logs and dashboards help follow a release after deployment.'][i]),link(['Explore macOS','See my tools','Explore a request'][i],'../'+['internals','stack','trace'][i]+'/'))
   })
   else tabs(p,['Oct 2024','Earlier 2026','Current'],i=>{
     view.className='scene era'+i
     view.replaceChildren(el('small',['Skills    Work    Education    Connect','Experience    Skills    Projects','Projects    Experience    Blog'][i]),el('h3',['I’m Kevish Sewliya','FULL STACK ENGINEER','Kevish Sewliya'][i]),
       el('p',['Separate HTML files and a work gallery.','A Next.js portfolio with a résumé viewer.','A Next.js portfolio with engineering tools.'][i]),link(['See early work','Explore the transition','Open homepage'][i],['../museum/','../graveyard/','../'][i]))
   })
   p.append(view)
 }
 function experiments(){
   const p=panel('Audio payload'),out=status()
   const guests=slider(p,'Guest Macs',1,8,3,draw)
   function draw(){out.replaceChildren(bar('Payload',guests()/8*100,(3.072*guests()).toFixed(3)+' Mbps'),el('p','48,000 × 2 channels × 32 bits × '+guests()+' guests per second'))}
   p.append(out);draw()
 }


 async function live(){
   const p=panel(),output=status()
   const show=(title,rows)=>{
     const box=el('div',null,'data-list')
     box.append(el('h3',title),...rows);output.append(box)
   }
   async function refresh(){
     retry.disabled=true;output.textContent=''
     const gh='https://api.github.com/users/kevish-dev'
     const jobs=[]
     function job(title,url,render){
       jobs.push(json(url).then(data=>{
         const rows=render(data)
         show(title,rows.length?rows:[el('p','No published items returned.')])
       }).catch(()=>show(title,[el('p','Data unavailable. Please try again later.')])))
     }
     if(key==='stats'){
       job('GitHub',gh,d=>[el('p',d.public_repos+' public repositories · '+d.followers+' followers')])
       job('LeetCode · public data via Alfa', 'https://alfa-leetcode-api.onrender.com/kevish-dev/solved',d=>{
         if(!Number.isInteger(d.solvedProblem))throw Error()
         return [el('p',d.solvedProblem+' solved · '+d.easySolved+' easy · '+d.mediumSolved+' medium · '+d.hardSolved+' hard')]
       })
       show('Portfolio',[el('p',catalog.projects.length+' project studies · '+catalog.projects.filter(x=>x.type==='Client').length+' client projects · '+catalog.articles.length+' articles')])
     }
     if(key==='activity')job('Public events',gh+'/events/public?per_page=20',items=>items.filter(e=>!excludedRepo.test(e.repo.name)).map(e=>link(e.created_at.slice(0,10)+' · '+e.type.replace(/Event$/,'')+' · '+e.repo.name,'https://github.com/'+e.repo.name)))
     if(key==='contributions')job('Merged pull requests','https://api.github.com/search/issues?q=is%3Apr+is%3Amerged+author%3Akevish-dev&per_page=60&sort=updated',data=>{
       const select=el('select'),list=el('div',null,'data-list')
       select.setAttribute('aria-label','Repository')
       const visible=data.items.filter(x=>!excludedRepo.test(x.html_url))
       const repo=x=>x.html_url.split('/').slice(3,5).join('/')
       for(const n of ['All repositories',...new Set(visible.map(repo))])select.add(new Option(n,n))
       select.onchange=()=>list.replaceChildren(...visible.filter(x=>!select.selectedIndex||repo(x)===select.value).map(x=>link(repo(x)+' #'+x.number+' · '+x.title,x.html_url)))
       select.onchange()
       return [select,list]
     })
     if(key==='releases')for(const item of catalog.projects.filter(p=>p.repository)){
       job(item.name,'https://api.github.com/repos/'+item.repository.split('github.com/')[1]+'/releases?per_page=3',items=>
         items.map(r=>link(r.published_at.slice(0,10)+' · '+(r.name||r.tag_name),r.html_url)))
     }
     if(key==='status')job('Latest check','../api/status',d=>[el('small',new Date(d.checked).toLocaleString()),...d.sites.map(s=>link(s.name+' · '+(s.code?'HTTP '+s.code+' · '+s.ms+' ms':'No response')+' · '+s.successes+'/'+s.samples+' successful',s.url)),el('p','On-demand samples from the last 24 hours since server start. HTTP 2xx and 3xx count as successful. Checks are cached for one minute.')])
     if(key==='listening')job('Spotify','../api/listening',d=>{
       if(!d.connected)return [el('p','Spotify sharing is off.')]
       return [d.current?link('Now · '+d.current.name,d.current.url):el('p','Nothing playing.'),el('small','Recently played'),...d.recent.map(t=>link(t.name,t.url))]
     })
     if(key==='guestbook')job('Approved notes','../api/guestbook',d=>{
       $('#guest').hidden=d.enabled===false
       return d.enabled===false ? [link('The guestbook is closed. Send a private message instead.','/contact')] : d.notes.map(n=>el('p',n.author+' · '+n.message))
     })
     await Promise.allSettled(jobs)
     retry.disabled=false
   }
   const retry=button('Refresh',refresh)
   p.append(retry,output)
   if(key==='guestbook'){
     const form=$('#guest')
     form.onsubmit=async e=>{
       e.preventDefault()
       const result=form.querySelector('output'),submit=form.querySelector('button')
       submit.disabled=true
       try{
         const data=await json('../api/guestbook',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))})
         if(!data.pending)throw Error()
         form.reset();result.textContent='Thanks. Your note is waiting for review.'
       }catch(error){
         result.textContent=error?.status===429
           ?'Please wait one minute before submitting another note.'
           :'Submission unavailable. Check your entry or try again later.'
       }
       finally{submit.disabled=false}
     }
   }
   await refresh()
 }
 function terminal(){
   const p=panel('kevish.dev · type help'),log=el('div',null,'console'),form=el('form'),input=el('input')
   input.setAttribute('aria-label','Command');input.autocomplete='off';input.placeholder='~ $ help'
   log.setAttribute('role','log')
   const commands=['help','ls','open <page>','whoami','projects','contact','random','clear']
   log.append(el('p',commands.join('  ·  ')))
   form.append(input,el('button','Run'));p.append(log,form)
   const history=[];let pos=0
   input.onkeydown=e=>{
     if(!['ArrowUp','ArrowDown'].includes(e.key))return
     e.preventDefault();pos=Math.min(history.length,Math.max(0,pos+(e.key==='ArrowUp'?-1:1)));input.value=history[pos]||''
   }
   form.onsubmit=e=>{
     e.preventDefault()
     const cmd=input.value.trim().toLowerCase()
     history.push(cmd);pos=history.length;input.value=''
     log.append(el('p','$ '+cmd))
     if(cmd==='clear')log.replaceChildren()
     else if(cmd==='help')log.append(el('p',commands.join(' · ')))
     else if(cmd==='ls')log.append(el('p',catalog.routes.map(r=>r.path||'home').join('  ')))
     else if(cmd==='sunset')window.dispatchEvent(new Event('sky'))
     else if(cmd==='whoami')log.append(el('p','Kevish Sewliya · Software Engineer'))
     else{
       const route=catalog.routes.find(r=>(r.path.replace(/\/$/,'')||'home')===cmd.replace(/^open +/,'').replace(/^\//,'').replace(/\/$/,''))
       if(route){link(route.title,'../'+route.path).click();return}
       log.append(el('p','Unknown command. Type help or ls.'))
     }
     log.scrollTop=log.scrollHeight
   }
 }
 function desktop(){
   const p=panel(),dock=el('div',null,'choices'),space=el('div',null,'desktop')
   p.append(dock,space)
   let z=1
   function open(title,path,body){
     const win=el('section',null,'window'),head=el('div',null,'row')
     const clamp=(v,max)=>Math.max(0,Math.min(v,max))
     const move=(x,y)=>{
       win.style.left=clamp(x,space.clientWidth-win.offsetWidth)+'px'
       win.style.top=clamp(y,space.clientHeight-win.offsetHeight)+'px'
     }
     head.tabIndex=0;head.title='Drag or use the arrow keys'
     const close=button('×',()=>win.remove());close.setAttribute('aria-label','Close '+title)
     head.append(el('strong',title),close)
     win.append(head,el('p',body),link('Open page →',path))
     space.append(win);win.style.zIndex=++z;move((z*27)%150,(z*17)%120)
     win.onpointerdown=()=>win.style.zIndex=++z
     win.onfocusin=()=>win.style.zIndex=++z
     head.onpointerdown=e=>{
       if(e.target===close)return
       head.setPointerCapture(e.pointerId)
       const dx=e.clientX-win.offsetLeft,dy=e.clientY-win.offsetTop
       head.onpointermove=ev=>move(ev.clientX-dx,ev.clientY-dy)
     }
     head.onlostpointercapture=()=>head.onpointermove=null
     head.onkeydown=e=>{
       const d={ArrowLeft:[-10,0],ArrowUp:[0,-10],ArrowDown:[0,10],ArrowRight:[10,0]}[e.key]
       if(d){e.preventDefault();move(win.offsetLeft+d[0],win.offsetTop+d[1])}
     }
   }
   for(const path of ['about/','projects/','blog/','contact/']){
     const r=catalog.routes.find(r=>r.path===path)
     dock.append(button(path.slice(0,-1),()=>open(r.title,'../'+path,r.description)))
   }
   new ResizeObserver(()=>{
     for(const win of space.children){
       win.style.left=Math.min(win.offsetLeft,space.clientWidth-win.offsetWidth)+'px'
       win.style.top=Math.min(win.offsetTop,space.clientHeight-win.offsetHeight)+'px'
     }
   }).observe(space)
   dock.firstChild.click()
 }
 function network(){
   const p=panel(),select=el('select'),graph=el('div',null,'graph'),center=el('strong')
   const data=catalog.nodes
   select.setAttribute('aria-label','Choose a skill')
   for(const name of Object.keys(data))select.add(new Option(name,name))
   function draw(){
     const name=select.value,items=data[name]
     center.textContent=name
     graph.replaceChildren(center)
     items.forEach((item,i)=>{
       const a=Math.PI*2*i/items.length-Math.PI/2,edge=el('i'),node=link(item.name,'../'+item.path)
       edge.dataset.angle=a
       node.style.left=(50+33*Math.cos(a))+'%';node.style.top=(50+38*Math.sin(a))+'%'
       graph.append(edge,node)
     })
     connect()
   }
   function connect(){
     for(const edge of graph.querySelectorAll('i')){
       const a=Number(edge.dataset.angle)
       const dx=graph.clientWidth*0.33*Math.cos(a),dy=graph.clientHeight*0.38*Math.sin(a)
       edge.style.width=Math.hypot(dx,dy)+'px'
       edge.style.transform='rotate('+Math.atan2(dy,dx)+'rad)'
     }
   }
   p.append(select,graph)
   new ResizeObserver(connect).observe(graph)
   select.onchange=draw;draw()
 }
 function random(){
   const p=panel(),out=status()
   let index=-1
   function pick(){
     const pool=catalog.routes.filter(r=>/^(projects|blog)\/.+/.test(r.path)||['experiments/','sync/','benchmarks/'].includes(r.path))
     index=(index+1+Math.floor(Math.random()*(pool.length-1)))%pool.length
     const r=pool[index]
     out.replaceChildren(link(r.title+' →','../'+r.path),el('p',r.description))
   }
   p.append(out,button('Draw another',pick));pick()
 }


 async function search(){
   const [{train,matchJob},rows]=await Promise.all([import('./model.mjs'),json('../search.json')])
   const rank=train(rows),p=panel(),form=el('form'),output=status(),input=el(key==='match'?'textarea':'input'),label=el('label',({ask:'Question',match:'Job description',interview:'Interview question',explore:'Search terms'})[key])
   input.required=true;input.maxLength=key==='match'?16000:350
   input.placeholder=({match:'Paste the role requirements here…',ask:'Who is Kevish Sewliya?',interview:'What did you build in Swift?',explore:'Try “speaker latency”'})[key]
   label.append(input);form.append(label,el('button',({match:'Find evidence',ask:'Ask',interview:'Ask a question',explore:'Search'})[key],'primary'))
   p.append(form,output)
   let context=''
   function run(query){
     const result=el('div',null,'data-list')
     if(key!=='interview')output.replaceChildren()
     output.prepend(result)
     if(key==='match'){
       const {names,missing}=matchJob(query,catalog.nodes)
       result.append(el('strong',names.length+' matching topics in the portfolio'))
       for(const term of names){
         const line=el('div',null,'resources')
         line.append(el('strong',term))
         urls(line,catalog.nodes[term].map(n=>[n.name,'../'+n.path]))
         result.append(line)
       }
       if(missing.length)result.append(el('p','No linked evidence for: '+missing.join(', ')))
       result.append(el('small','Matches use an explicit topic list. Unrecognized requirements are not assessed. This is not a hiring score.'))
       return
     }
     if(!query.trim())return
     if(key==='interview'){
       result.append(el('strong',query))
       if(context&&/\b(it|that|there|same|more|trade|challenge)\b/i.test(query))query+=' '+context.split('/').at(-2)
       else context=''
     }
     const matches=rank(query,context,20)
     if(!matches.length){result.append(el('p','I couldn’t find evidence for that. Try a project or skill, or ask Kevish directly.'));return}
     if(key==='interview')context=matches[0].path
     const seen=new Set()
     for(const m of matches){
       if(seen.has(m.path))continue
       seen.add(m.path)
       result.append(link(m.title+' →','../'+m.path),el('p',m.text))
       if(seen.size>=(key==='explore'?6:key==='ask'?2:1))break
     }
     if(key==='interview'){
       const follow=rows.filter(r=>r.path===context&&r.prompt!==matches[0].prompt&&r.prompt.endsWith('?'))[0]
       if(follow)result.append(button(follow.prompt,()=>run(follow.prompt)))
     }
   }
   form.onsubmit=e=>{e.preventDefault();run(input.value);if(key==='interview')input.value=''}
   if(key==='explore')input.oninput=()=>run(input.value)
   if(key!=='match'){
     const examples=el('div',null,'choices')
     for(const q of ['Who is Kevish Sewliya?','What was your role in DCODE?','How does audio sync work?'])examples.append(button(q,()=>{input.value=q;form.requestSubmit()}))
     p.insertBefore(examples,output)
   }
   if(key==='interview')p.append(button('Restart interview',()=>{output.replaceChildren();context='';input.value=''}))
 }
 function mcp(){
   const address=new URL('../mcp',location.href)
   $('#endpoint').textContent=address.href
   const p=panel(),out=status()
   p.append(button('List public resources',async()=>{
     out.textContent='Connecting…'
     try{
       const data=await json(address,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'resources/list'})})
       out.replaceChildren(...data.result.resources.map(r=>el('p',r.uri)))
     }catch{out.textContent='Server unavailable. Run the Node server or use the static downloads above.'}
   }),out)
 }
 let catalog
 const actions={architecture,sync,trace,playground,benchmarks:benchmark,debug,components:variants,'before-after':compare,timeline,workspace:gallery,'time-machine':gallery,experiments,terminal,desktop,network,random,ask:search,interview:search,explore:search,match:search,mcp}
 async function start(){
   if(['stats','terminal','desktop','network','random','releases','match'].includes(key))catalog=await json('../catalog.json')
   await (actions[key]||live)()
 }
 start().catch(()=>{tool.replaceChildren(el('p','This tool could not load. Open the portfolio through the Node server and refresh.'))})
})()

