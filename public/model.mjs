// Local extractive retrieval. Fit inverse document frequencies on the public corpus,
// then rank passages with cosine similarity over words and shared topic features.
const concepts=[
  'swift swiftui appkit native mac macos unchartedos desktop apple',
  'lyrics music playback audio stereo clocks clock speakers sound sync synchronization synchronized',
  'backend database data mongodb postgresql sql redis storage',
  'performance optimization batching batch indexes aggregation queries',
  'dcode github contributions contribution open-source contributor pull requests',
  'university student college studies study education school rishihood newton degree',
  'leadership general secretary devclub mentoring mentor community',
  'freelance commercial customer customers client clients',
  'work internship internships experience employed employer jobs career',
  'hire hiring reach contacting contact email availability',
  'ocr ai machine extraction recognition learning documents academic sortmyprep',
  'bookings booking payment payments checkout razorpay transaction',
  'dsa leetcode coding practice loveleetcode algorithms',
  'mips processor hardware verilog memory architecture',
  'test tests testing proof verified evidence',
  'network networking architecture tradeoff trade-offs design decisions',
  'challenges challenge issue error failure failures bugs bug troubleshoot fix',
  'profile background biography story about kevish sewliya who',
  'counter visitors views herocount svg',
  'tracking metrics monitoring observability infrastructure devops deployment'
].map(x=>new Set(x.split(' ')))
const skip=new Set('is do he she we they me any much get now him her their its it currently how why what where when can could please would my your you his the and are was does this that which for from have has did tell about some with into build built give show work one there'.split(' '))
const words=s=>(s.toLowerCase().replaceAll('open source','open-source').match(/[a-z0-9][a-z0-9.+#-]*/g)||[]).map(w=>w.replace(/[.-]+$/,'')).filter(w=>w.length>1&&!skip.has(w))
function vector(text){
  const counts=new Map()
  for(const word of words(text)){
    counts.set(word,(counts.get(word)||0)+1)
    concepts.forEach((set,i)=>{if(set.has(word))counts.set(i,(counts.get(i)||0)+0.7)})
  }
  return counts
}
export function train(rows){
  const freq=new Map()
  const raw=rows.map(r=>vector(r.title+' '+r.title+' '+r.prompt+' '+r.text))
  for(const v of raw)for(const k of v.keys())freq.set(k,(freq.get(k)||0)+1)
  function normalize(v){
    let sum=0
    for(const [k,x] of v){
      const weight=Math.log1p(x)*(1+Math.log((1+rows.length)/(1+(freq.get(k)||0))))
      v.set(k,weight);sum+=weight**2
    }
    for(const [k,x] of v)v.set(k,x/Math.sqrt(sum))
    return v
  }
  const model=raw.map(normalize)
  return (query,context='',limit=5)=>{
    const q=normalize(vector(query))
    const results=[]
    model.forEach((row,i)=>{
      let score=0
      for(const [k,x] of q)score+=(row.get(k)||0)*x
      if(score<0.035)return
      const item=rows[i]
      if(context&&item.path===context)score+=0.13
      if(item.prompt&&item.prompt.toLowerCase()===query.toLowerCase())score+=0.9
      results.push({...item,score})
    })
    return results.sort((a,b)=>b.score-a.score).slice(0,limit)
  }
}
export function matchJob(text,nodes){
  const tokens=' '+text.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' '
  const contains=name=>tokens.includes(' '+name.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' ')
  const names=Object.keys(nodes).filter(contains)
  const missing=['Kotlin','Kubernetes','Ruby','Java','Spring','Azure','C++','GraphQL','Scala','C#','Rust','PHP','Terraform','Flutter','Angular','Vue','Elixir'].filter(topic=>!nodes[topic]&&contains(topic))
  return {names,missing}
}
