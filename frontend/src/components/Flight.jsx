import { memo, useId } from 'react'

// Each quill has its own camber and fine engraved barbs. The overlapping
// rows pivot at the shoulder so the wing tips travel furthest in flight.
function Quill({ x, y, tip, width, curve, shade, detail = true }) {
  const dx = tip[0] - x
  const dy = tip[1] - y
  const len = Math.hypot(dx, dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  const c = curve
  const w = width
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${len/100} 1)`}>
      <path fill={shade} stroke="#ab743b" strokeWidth=".52" vectorEffect="non-scaling-stroke"
        d={`M0 0 Q23 ${c-w} 59 ${c-w*.53} Q96 ${c*.56-w*.33} 100 0 C94 ${w*.64+c*.4} 60 ${w+c} 35 ${c+w*.66} Q5 ${w*.65} 0 0`}/>
      <path fill="var(--paper)" d={`M3 0 Q33 ${c-w*.88} 67 ${c*.97-w*.41} Q90 ${c*.6-w*.13} 99 0 Q64 ${c*1.8+w*.35} 3 0`}/>
      <path fill="none" stroke="#b8884c" strokeWidth=".75" vectorEffect="non-scaling-stroke"
        d={`M4 0 Q52 ${2*c} 97 0`}/>
      {detail && <path fill="none" stroke="#9d682f" opacity=".6" strokeWidth=".5" vectorEffect="non-scaling-stroke"
        d={Array.from({length: 21}, (_,i)=>{
          const p = .28+i*.028
          const z = 4*p*(1-p)
          return `M${100*p} ${c*z} q8 ${w*.5*z + c*(.32-.64*p)} 14 ${w*.51*z+c*(.48-.96*p)}`
        }).join(' ')}/>}
    </g>
  )
}

const outer = [[756,57],[751,95],[733,137],[711,178],[683,218],[646,256],[609,288],[570,313],[538,333],[507,349],[477,360],[446,363]]
const inner = [[225,34],[266,54],[302,81],[336,113],[363,144],[384,177],[397,209],[408,240],[416,270]]
const rudder = [[674,457],[707,489],[726,527],[724,562],[708,590],[682,613],[653,628],[622,631],[596,627]]
function Wing({ shade }) {
  return (
    <g className="wing near">
      <path fill={shade} d="M315 343 Q348 252 432 205 Q473 178 578 150 L697 98 Q624 315 435 362Z"/>
      {outer.map((tip,i)=> <Quill key={i} x={421-i*6} y={208+i*8} tip={tip} width={32-i*.8} curve={14-i*1.8} shade={shade}/>)}
      {[0,1,2].map(row=>(
        <g key={row}>
          {Array.from({ length: 12-row*2 },(_,i) => {
            const u = i/(11-row*2)
            return <Quill key={i} x={356+row*6-u*46} y={253+u*60+row*9}
              tip={[575-62*row-151*u+20*Math.sin(u*3), 150+row*29+(200-row*34)*u]}
              curve={6-15*u} width={20-row*3} shade={shade} detail={false}/>
          })}
        </g>
      ))}
      <path fill="var(--paper)" d="M291 363C343 330 319 267 413 211Q465 183 556 160Q460 194 422 233Q378 288 422 355Q361 384 291 363"/>
      {Array.from({length:13},(_,i)=><path key={i} fill="none" stroke="#b8884c" strokeWidth=".85" opacity=".86"
        d={`M${296+7*i} ${373-i*2} Q${366+i*2} ${322-i*4} ${391+i*3} ${245-i*1.8}`}/>)}
    </g>
  )
}

function Olive() {
  const leaves = [[61,267,-134,1.04],[76,286,-104,.9],[83,291,-165,1.1],[108,304,-95,1.12],[117,307,172,1.05],[144,315,-94,.86],[143,314,152,.85],[189,332,83,.8]]
  return (
    <g className="sprig" fill="var(--gold)">
      <path d="M60 266 Q83 296 134 310 Q184 328 213 351" fill="none" stroke="var(--gold)" strokeWidth="4"/>
      {leaves.map(([x,y,a,s],i)=><g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
        <path d="M0 0 Q17 -20 57 -4 Q32 8 0 0" />
        <path fill="var(--ink)" opacity=".6" d="M0 0Q16 -8 48 -4Q19 -6 0 0" />
      </g>)}
      <ellipse cx="94" cy="278" rx="6" ry="9" transform="rotate(-16 94 278)"/>
      <ellipse cx="115" cy="324" rx="9" ry="6" transform="rotate(-25 115 324)"/>
    </g>
  )
}

function Dove({ id }) {
  const shade = `url(#${id}-plume)`
  return (
    <g className="dove">
      <g className="wing far">
        <path d="M276 329Q277 218 252 139L335 187 414 340Z" fill="var(--paper)"/>
        {inner.map((tip,i)=><Quill key={i} tip={tip} x={316+i*5} y={323+i*3} curve={7} width={32} shade={shade}/>)}
        {inner.slice(0,8).map(([x,y],i)=><Quill key={i} tip={[x*.61+123,y*.65+122]} x={302+i*5} y={339} curve={2} width={21} shade={shade} detail={false}/>)}
      </g>
      <g className="tail">
        {rudder.map((tip,i)=><Quill key={i} x={411+i*3} y={371+i*4} tip={tip} curve={12-i*2.8} width={33} shade={shade}/>)}
      </g>
      <Olive/>
      <path d="M204 298Q184 298 150 318L199 327L212 306Z" fill="var(--gold)" stroke="var(--ink)" strokeWidth="1.5"/>
      <path d="M151 318L198 310" stroke="var(--ink)" fill="none" strokeWidth="2"/>
      <path d="M184 305C200 265 251 260 281 292C319 332 341 306 417 336Q491 366 559 459L511 438L540 471L490 451L504 469C404 442 296 479 245 404C221 371 232 339 191 324Q183 319 184 305Z" fill={`url(#${id}-breast)`}/>
      {Array.from({length: 21},(_,i)=><path key={i} d={`M${224+i*3} ${363-i*.95} Q${256+i*3} ${474-i*2.5} ${475+i*2} ${445-i*.6}`}
        stroke="#966630" strokeWidth=".85" opacity=".6" fill="none"/>)}
      <Wing shade={shade}/>
      <path fill="var(--paper)" d="M189 307C197 278 244 256 278 293Q310 322 352 303Q334 313 332 320L357 312Q325 336 320 344L351 329Q326 358 286 365L260 371Q244 335 191 321Z"/>
      <path d="M206 303Q223 290 245 303Q227 296 206 303" fill="#c79146"/>
      <circle cx="222" cy="305" r="7.8" fill="var(--gold)" />
      <circle cx="222" cy="305" r="5.7" fill="var(--ink)" />
      <circle cx="220" cy="303" r="1.8" fill="var(--paper)" />
      {Array.from({length: 7},(_,i)=><path key={i} fill="none" stroke="#b8884c" strokeWidth="1" d={`M${236+i*3} ${315+i*4} q20 20 ${64+i*4} ${9+i}`}/>)}
    </g>
  )
}

function Flight() {
  const id = useId()
  return (
    <svg className="flight" viewBox="0 0 800 700" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id+'-sun'} x2="0" y2="1">
          <stop stopColor="var(--saffron)"/><stop offset=".92" stopColor="var(--orange)"/>
        </linearGradient>
        <linearGradient id={id+'-plume'} x2=".9" y2=".1">
          <stop stopColor="#be8848"/><stop offset=".72" stopColor="var(--paper)"/>
        </linearGradient>
        <linearGradient id={id+'-breast'} x2=".24" y2="1">
          <stop offset=".5" stopColor="var(--paper)"/><stop offset=".92" stopColor="var(--gold)"/>
        </linearGradient>
      </defs>
      <g className="sun">
        <circle cx="405" cy="347" r="216" fill={`url(#${id}-sun)`}/>
        <circle cx="405" cy="347" r="225" stroke="var(--gold)" opacity=".85"/>
        <circle cx="405" cy="347" r="271" stroke="var(--gold)" strokeDasharray="1 6" strokeWidth="2"/>
        <g className="rays" stroke="var(--gold)" opacity=".82">
          {Array.from({length:180},(_,i)=>
            <path key={i} transform={`rotate(${i*2} 405 347)`} d={`M405 115v-${i%15===0?66:i%5===0?35:i%2===0?20:10}`}/>)}
        </g>
      </g>
      <Dove id={id}/>
    </svg>
  )
}

export default memo(Flight)
