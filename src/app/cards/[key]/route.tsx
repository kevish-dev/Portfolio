import sharp from 'sharp'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'
import { posts } from '@/library/catalog.mjs'
import { projects } from '@/library/content.mjs'
import { SITE_NAME } from '@/data/site'

const cards = [
  ...projects.map(p => ({ key: p.slug, image: p.image, title: p.name, detail: p.summary, label: 'Project case study' })),
  ...Object.entries(posts).map(([key, p]) => ({ key, image: undefined, title: p.title, detail: p.topic, label: 'Engineering notes' })),
]

export const dynamic = 'force-static'
export const dynamicParams = false
export const generateStaticParams = () => cards.map(({ key }) => ({ key }))

export async function GET(_request: Request, { params }: { params: { key: string } }) {
  const card = cards.find(c => c.key === params.key)
  if (!card) return new Response(null, {status: 404})
  const shot = card.image && await sharp(join(process.cwd(),'public/images', card.image + '.webp'))
    .resize(590,365,{ fit:'contain', background:'#fff4eb' }).png().toBuffer()

  return new ImageResponse(
    <div style={{ display:'flex', flexDirection:'column', width:'100%', height:'100%', background:'white', color:'#1c1c1b', padding:72, borderTop:'16px solid #ff670d' }}>
      <div style={{display:'flex', justifyContent:'space-between', fontSize:32, color:'#b34400'}}>
        <span>{card.label}</span><span>kevish.dev</span>
      </div>
      <div style={{display:'flex', flex:1, alignItems:'center', gap:30}}>
        <div style={{display:'flex', flexDirection:'column', width:shot ? 456 : 1040}}>
          <div style={{fontSize:shot ? 57 : card.title.length > 30 ? 66 : 84, fontWeight:700, letterSpacing:-2, lineHeight:1.1}}>{card.title}</div>
          <div style={{fontSize:30, color:'#626260', marginTop:24}}>{card.detail}</div>
        </div>
        {shot && <img src={'data:image/png;base64,' + shot.toString('base64')} width={570} height={353} alt="" style={{borderRadius:18}} />}
      </div>
      <div style={{fontSize:30}}>{SITE_NAME + ' · Software Engineer'}</div>
    </div>, { width:1200, height:630 }
  )
}
