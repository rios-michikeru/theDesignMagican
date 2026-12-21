const annDemo=(()=>{
const aboutCopy=["Ann\u2019s Medicinal is the lifestyle collective for plant-powered wellness essentials designed to elevate your mind, nourish your body, and enhance your perception of beauty. It\u2019s an unadulterated celebration of life, happiness, and health. Through our holistic approach to a plant-powered lifestyle, we\u2019re here to help you make the most of the moments that matter", "An alternative to medicine. Not alternative medicine.\n\nWe\u2019re here to provide our patients with a better quality of life through plant-based ingredients and innovations. Merging modern technology with established horticulture practices allows for the easy integration of the therapeutic power of cannabis into one\u2019s daily routine.", "Distilling the wisdom of plants to help people reach the full potential of their bodies, minds and lives.\n\nOur expert scientists collaborate with some of the top physicians in their fields to develop innovative cannabis therapies that allow people to take control of their own wellness with highly targeted, results-driven methods. Our organic cannabis extract and advanced delivery systems are of the highest quality and standards, which means that we provide the most effective treatment and delivery combined with the best ingredients.", "Maximizing the benefits of natural plant nutrients with clean delivery methods.\n\nOur varied delivery methods offer a wide array of benefits, such as the elimination of smoking, dose control, continued release, convenience and systemic effects."]
const story="So by this time we\u2019re sure you\u2019ve heard \u2013 CBD may be your answer to those much needed Zzz\u2019s. Web articles, an influx of research and information, and so many products to choose from \u2013 quite frankly it\u2019s a little overwhelming to know exactly where to start or what is right for you. As we discussed in our previous article, poor sleep can be attributed to a number of things (or combinations of a few) such as:\n\n\u2022 Lack of exercise\n\u2022 Stress/Anxiety\n\u2022 Health conditions\n\u2022 Poor diet\n\u2022 Sleep environment\n\n"
const items=[
 ['Hemp Oil','Tincture','ann73','ax56'],['CBD Oil','Tincture','ann81','ax56'],['Panthère Oil','Tincture','ann89','ax34'],['Panthère CBD','Tincture','ann96','ax34'],
 ...['Bath Fizz · Blue','Bath Fizz · Orange','','Flower Salve','Flower Salve Duo','Flower Salve · Green','Flower Salve Set','Island Patch','Lip Balm · Purple','Mint Lip Balm','Lip Balm Set','Lip Balm Duo','Lip Balm · Yellow','Pain Salve','Pain Salve · White','Pain Salve · Green','Pain Salve Set','Pain Salve · Yellow','','Sweet Treats','Sweet Treats · Assorted','Tree Oil'].flatMap((name,i)=>name?[[name,i===21?'Tincture':i>=19?'Edibles':'Body care','ap'+i]]:[])]
const cats=['Tincture','Edibles','Body care'],money=n=>'$'+(n/100).toFixed(2),part=()=>Number(location.hash.split('/')[2])||0
let cart=[],shipping=995,discount=false,order='',logged=false,sort='',query='',page=0,category='',related=0
const link=(n,label,cls='')=>`<a class="${cls}" href="#ann${n?'/'+n:''}">${label}</a>`
const tabs=i=>group([[0,'Home'],[3,'Shop'],[6,'Cart'],[1,'Checkout'],[10,'Account'],[13,'About'],[14,'Blog'],[15,'Contact']],([n,t])=>`<a href="#ann/${n}" ${(i===n||n===3&&[4,5,16].includes(i)||n===1&&[7,8,9,17,2].includes(i)||n===10&&[11,12].includes(i))?'aria-current="page"':''}>${t}</a>`)
const nav=()=>`<div class="anav" data-active="${Number(location.hash.split('/')[1])||0}" id="top">${go('#ann','Home')}<div class="menu">${go('#ann/3','All Products ▾')}<div>${group(cats,(t,i)=>go('#ann/4/'+i,t))}</div></div>${go('#ann/13','About Us')}${go('#ann/14','Blog')}${art('ann144','Ann’s Medicinals')}<div class="icons"><button class="amenu" aria-label="Menu" aria-expanded="false">☰</button>${go('#ann/16',art('ann119','Search products'))}${go('#ann/10',art('ann142','Account'))}${go('#ann/6',art('ann121','Cart')+(cart.length?'<sup>'+cart.reduce((n,c)=>n+c.qty,0)+'</sup>':''))}</div><div class="adrawer">${group([[0,'Home'],[3,'All Products'],...cats.map((c,i)=>['4/'+i,c]),[13,'About Us'],[14,'Blog'],[15,'Contact Us']],([i,t])=>link(i,t))}</div></div>`
const footer=()=>`<footer>${art('ann5','Ann’s Medicinals')}<div>${link(10,'Member Login')}<br>${link(13,'About')}<br>${link(14,'Blog')}</div><div>${link(3,'All Products')}<br>${link(6,'Cart')}<br>${link(15,'Contact Us')}</div><div>Follow us<div class="medialinks">${group([12,17,10,11],i=>art('ann'+i))}</div></div></footer><div class="disclaimer">${a[3]}</div>`
const wrap=html=>nav()+'<div class="astore">'+html+'</div>'+footer()
const photo=i=>`<div class="apic ${i<4?'oilpic':''}">${art(items[i][2],items[i][0])}</div>`
const cards=ids=>`<div class="agrid">${group(ids,i=>link('5/'+i,`<div class="apreview">${photo(i)}<b>Buy now</b></div><div><strong>${items[i][0]}</strong><small>${items[i][1]}</small><del>$15.99 USD</del> <em>$9.99 Sale</em><b>Buy now</b></div>`,'acard'))}</div>`
const banner=(id,title,copy='')=>`<div class="abanner" style="background-image:linear-gradient(#0004,#0004),url(assets/parts/${id}.webp)"><div>${title}</div>${copy}</div>`
function results(){
 const ids=items.map((_,i)=>i).filter(i=>category?items[i][1]===category:items[i].slice(0,2).join(' ').toLowerCase().includes(query.toLowerCase()))
 if(sort)ids.sort((i,j)=>items[i][0].localeCompare(items[j][0])*(sort==='az'?1:-1))
 return cards(ids.slice(page*8,page*8+8))+(ids.length?'':'<p>No matching products. Try “oil” or “balm”.</p>')+`<div class="apages">${group(Array.from({length:Math.ceil(ids.length/8)}),(_,i)=>`<button data-pg="${i}" aria-pressed="${page===i}">${i+1}</button>`)}</div>`
}
function catalog(n){
 page=0;sort=query='';category=n===4?cats[part()]||cats[0]:''
 return wrap((category?banner('lx111',category):n===16?'<div class="aintro"><h2>Search products</h2><input type="search" placeholder="Search by name or category" aria-label="Search products"></div>':'<div class="aintro"><h2>Ann’s Medicinals Online Store</h2><p>Shop our full product line of oils, edibles and body care.</p></div>')+`<div class="ain"><div class="abar"><select aria-label="Product category"><option>All products</option>${group(cats,c=>`<option ${c===category?'selected':''}>${c}</option>`)}</select><span></span><select aria-label="Sort"><option value="">Sort by popularity</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></div><div id="aresults">${results()}</div></div>`)
}
const recs=()=>`<div class="arecs"><button data-move="-1" aria-label="Previous products">‹</button>${cards([0,1,2,3].map(i=>(related+i)%items.length))}<button data-move="1" aria-label="Next products">›</button></div>`
const panels=['Description','Additional information','Shipping','Reviews']
function product(){
 const i=items[part()]?part():0,[name,type,img,extra]=items[i];related=(i+1)%items.length
 return wrap(`<div class="atrail">${link(0,'Home')} › ${link('4/'+cats.indexOf(type),type)} › ${name}</div><div class="ain"><div class="apair"><div><button class="photo" aria-label="Enlarge product">${photo(i)}</button><div class="athumbs">${group([img,extra].filter(Boolean),n=>`<button data-img="${n}">${art(n,name)}</button>`)}</div></div><div class="abuy"><h2>${name}</h2>${link('4/'+cats.indexOf(type),type)}<p><del>$15.99 USD</del> <em>$9.99 USD Sale</em></p><label><input type="radio" name="plan" checked> One-time purchase · $9.99</label><label><input type="radio" name="plan"> Subscribe & save 10% · $8.99</label><select aria-label="Quantity">${group([1,2,3,4,5],q=>`<option value="${q}">Buy ${q}</option>`)}</select><button class="abtn outline" data-add="${i}">Add to cart</button><button class="abtn" data-add="${i}" data-now>Buy now</button></div></div><div class="atabs">${group(panels,(t,j)=>`<button data-panel="${j}" aria-pressed="${!j}">${t}</button>`)}</div><div class="apanel">${name} · ${type}</div><h2>Related products</h2>${recs()}</div>`)
}
const price=c=>c.sub?899:999
const subtotal=()=>cart.reduce((n,c)=>n+price(c)*c.qty,0)
const total=()=>subtotal()-(discount?Math.round(subtotal()/10):0)
const sums=ship=>`<div class="asums">Subtotal <span>${money(subtotal())}</span>${discount?'Discount <span>−'+money(subtotal()-total())+'</span>':''}${ship?'Shipping <span>'+money(shipping)+'</span>':''}<strong>Total</strong><strong>${money(total()+(ship?shipping:0))} USD</strong></div>`
const empty=()=>wrap(`<div class="ain"><h2>Your shopping cart is empty</h2>${link(3,'Shop now','abtn')}</div>`)
const lines=edit=>group(cart,(c,j)=>`<div class="aline">${link('5/'+c.i,photo(c.i))}<div><strong>${items[c.i][0]}</strong><br>${c.sub?'Subscription':'One-time purchase'}<br>${edit?`<button data-change="-1" data-row="${j}" aria-label="Decrease">−</button> ${c.qty} <button data-change="1" data-row="${j}" aria-label="Increase">+</button> <button data-change="0" data-row="${j}">Remove</button>`:'Qty '+c.qty}</div><em>${money(price(c)*c.qty)}</em></div>`)
function basket(){
 related=0
 return cart.length?wrap(banner('cx69','Shopping Cart')+`<div class="ain"><div class="acart">${lines(true)}${sums(false)}${link(1,'Checkout','abtn')} ${link(17,'One-page checkout','abtn dark')}</div><p>${art('cx168','Payment methods')}</p>${link(3,'Continue shopping','abtn dark')}<h2>Customers also bought</h2>${recs()}</div>`):empty()
}
const fields=names=>group(names.split('|'),n=>`<input autocomplete="off" aria-label="${n}" placeholder="${n}" ${n==='Password'?'type="password" readonly value="sample"':''}>`)
const note='<small>Portfolio demo · Use sample details only. Nothing is sent or saved.</small>'
const address='First name|Last name|Address|Apartment, suite, etc. (optional)|City|Country / Region|Postal code|Phone number'
const delivery=()=>`<section><strong>Shipping method</strong>${group([995,1695],(v,i)=>`<label><input type="radio" name="adelivery" value="${v}" ${shipping===v?'checked':''}> ${i?'Expedited international':'International'} shipping · ${money(v)}</label>`)}</section>`
const pay=()=>`<section class="apay">Payment option${art('ix102','Interac e-Transfer')}<small>Simulation only. No payment will be taken.</small></section>`
const customer=()=>`<section><strong>Contact information</strong>${link(10,'Log in')}${fields('Email')}Shipping address<div class="afields">${fields(address)}</div><label><input type="checkbox" id="asame" checked> My billing and shipping address are the same</label><div hidden id="abilling"><strong>Billing address</strong><div class="afields">${fields(address)}</div></div></section>`
const steps=n=>`<div class="asteps">${group(['Cart','Personal details','Shipping','Payment','Confirmation'],(t,i)=>`<span class="${i<=n?'done':''}">${i<n&&n!==4?link([6,1,7,8][i],'✓ '+t):t}</span>`)}</div>`
const summary=()=>`<section><strong>Order summary</strong>${lines(false)}<div class="acode"><input placeholder="Demo code · DEMO10" aria-label="Discount code"><button id="applycode">Apply</button></div><small role="status"></small><div id="asum">${sums(true)}</div></section>`
function checkout(n){
 if(!cart.length)return empty()
 const one=n===17
 return wrap((one?'<p>Please enter your details below to complete your purchase.</p>':steps(n))+`<div class="acheck ${one?'aone':''}">${note}<div class="acols"><div>${n===2?`<section>Contact <span id="acontact"></span> ${link(1,'Change')}<hr>Ship to <span id="aship"></span> ${link(1,'Change')}</section>`:customer()}${n!==1?delivery():''}</div><div>${summary()}${one?pay():''}</div></div><div class="anext">${link(n===2?1:6,n===2?'‹ Return to information':'‹ Return to cart')}${one?'<button class="abtn" id="place">Place demo order</button>':link(n===1?7:8,n===1?'Continue to shipping':'Continue to payment','abtn')}</div></div>`)
}
const confirmation=()=>wrap(steps(4)+`<div class="acheck"><div class="atick">✓</div><h2>Thank you</h2><p>${order||'Order confirmation preview'}</p><p>This was a demo. No order or payment was submitted.</p>${link(0,'Back to home','abtn')} ${link(2,'Preview email','abtn dark')}</div>`)
const account=signup=>wrap(`<div class="aform"><h2>${signup?'Create account':'Customer login'}</h2>${note}${fields((signup?'First name|Last name|':'')+'Email address|Password')}<button class="abtn dark" id="alog">${signup?'Create account':'Sign in'}</button>${link(signup?10:11,signup?'Already have an account? Sign in':'Click here to sign up')}</div>`)
const profile=()=>wrap(`<div class="ain aprofile"><h2>My account</h2><strong>Account information</strong><div class="apair"><div>Contact information<p>Demo customer<br>customer@example.com</p><button id="alogout">Sign out</button></div><div>Newsletters<label><input type="checkbox"> Subscribe to updates</label></div></div><strong>Address book</strong><div class="apair">${group(['Billing','Shipping'],t=>`<details><summary>Default ${t} address · Edit</summary>${fields(address)}</details>`)}</div><strong>My orders</strong><p>${order||'No demo orders yet.'}</p>${link(3,'Continue shopping')}</div>`)
const about=()=>wrap(banner('cx69','Welcome to Ann’s Medicinals')+'<div class="ain">'+group(['About Us','Our Purpose','Our Mission','Our Products'],(t,i)=>`<h2>${t}</h2><div class="apair aabout"><div><p>${aboutCopy[i]}</p>${link(i===0?15:3,i===0?'Contact us':'Shop now','abtn dark')}</div>${art(['ax56','ax35','ax39','ax34'][i],t)}</div>`)+'</div>')
const articles=[
 ['bx63','Resting in bed','CBD may be your answer to those much needed Zzz’s',story],
 ['ann52','Oil dropper and bottle',a[68],a[69]],
 ['ann56','Hemp leaves and oil bottles',a[23],a[24]]
]
function blog(){
 const active=[1,2].includes(part())?part():0
 const [image,alt,title,body]=articles[active]
 const previews=group(articles,([src,description,name],i)=>i===active?'':link(i?'14/'+i:14,
  `<strong>${name}</strong>${art(src,description)}<span>Read article →</span>`,'apost-link'))
 return wrap(`<article class="ain ablog">${art(image,alt)}<h2>${title}</h2><p>${body}</p>
 <section class="arelated" aria-labelledby="related-title"><h2 id="related-title">Related posts</h2>
 <div class="apair">${previews}</div></section></article><section class="science"><h4>${a[68]}</h4><p>${a[69]}</p>${link(13,'Learn more','abtn')}</section><div class="ain"><h2>Featured products</h2>${cards([0,1,2,3])}</div>`)
}
const contact=()=>wrap(banner('tx53','Got a Question?','We’re here to help and answer any questions you might have.')+`<div class="aform contactform">${fields('Name|Email address|Phone number (optional)')}<textarea aria-label="Message" placeholder="Message" rows="6"></textarea>${note}<button id="asend" class="abtn dark">Send message</button><p role="status"></p></div>`)
Object.assign(pages.ann,{Home:annPage,Checkout:()=>checkout(1),Email:()=>wrap(`<div class="aform"><h2>Order & shipping info</h2>${order||'Demo order preview'}${pay()}${link(0,'Back to home')}</div>`),Shop:()=>catalog(3),Category:()=>catalog(4),Product:product,Cart:basket,Shipping:()=>checkout(2),Payment:()=>cart.length?wrap(steps(3)+'<div class="acheck">'+pay()+sums(true)+'<button class="abtn" id="place">Place demo order</button></div>'):empty(),Confirmation:confirmation,Login:()=>logged?profile():account(false),Register:()=>account(true),Profile:profile,About:about,Blog:blog,Contact:contact,Search:()=>catalog(16),Express:()=>checkout(17)})
let details=[]
const slides=[
 ['ann101',a[107],'Full Spectrum CBD &amp; Essential Oils.<br>No Unnecessary Additives.','3'],
 ['ann-CBD-oil-banner','Tinctures','Explore Ann’s oils and<br>Panthère CBD tinctures.','4/0'],
 ['ann-edibles-banner','Edibles','Browse the Sweet Treats<br>collection.','4/1'],
 ['ann-topicals-2','Body care','Discover flower salves, lip balms<br>and bath fizz.','4/2']
]
const carousel=()=>`<section class="oils" aria-label="Featured collections" aria-roledescription="carousel">
${group(slides,([image,title,text,url],i)=>`<div class="ann-slide" style="background-image:linear-gradient(#0005,#0005),url(assets/parts/${image}.webp)" ${i?'inert hidden':''}><b>${title}</b><div>${text}</div>${go('#ann/'+url,'Shop now','buy')}</div>`)}
<div class="dots">${group(slides,([,title],i)=>`<button aria-label="Show ${title}" aria-pressed="${!i}"></button>`)}</div>
<button class="arotate" aria-label="Pause slideshow">
 <svg viewBox="0 0 24 24" aria-hidden="true"><path class="pause-mark" d="M5 4h5v16H5zM14 4h5v16h-5z"/><path class="play-mark" d="M6 3v18l15-9z"/></svg>
</button></section>`
let dispose=()=>{}
function startSlides(root){
 const panels=[...root.querySelectorAll('.ann-slide')],dots=[...root.querySelectorAll('.dots button')],pause=root.querySelector('.arotate')
 let current=0,paused=reduce.matches,timer,x,y
 function schedule(){
  clearTimeout(timer)
  if(!paused&&!document.hidden)timer=setTimeout(()=>show(current+1,1),6500)
 }
 function show(n,dir=Math.sign(n-current)){
  n=(n+slides.length)%slides.length
  if(n===current)return
  panels.forEach((p,i)=>{
   p.getAnimations().forEach(anim=>anim.cancel())
   p.inert=i!==n;p.hidden=i!==n&&i!==current
   dots[i].setAttribute('aria-pressed',i===n)
   if(p.hidden)return
   if(reduce.matches){p.hidden=i!==n;return}
   const frame=(x,blur)=>({
    transform:`translateX(${x*dir}%) scale(${1+blur*.008})`,filter:`blur(${blur}px)`
   })
   const anim=p.animate(i===n
    ?[frame(100,0),frame(50,6),frame(0,0)]
    :[frame(0,0),frame(-50,6),frame(-100,0)],
    {duration:760,easing:'cubic-bezier(.58,0,.22,1)'})
   anim.onfinish=()=>{if(i!==current)p.hidden=true}
  })
  current=n;schedule()
 }
 function playback(stop){
  paused=stop
  pause.classList.toggle('paused',stop)
  pause.setAttribute('aria-label',(stop?'Play':'Pause')+' slideshow');schedule()
 }
 dots.forEach((b,i)=>b.onclick=()=>show(i))
 pause.onclick=()=>playback(!paused)
 root.onfocusin=e=>{if(e.target!==pause)playback(true)}
 root.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(current+(e.key==='ArrowRight'?1:-1),e.key==='ArrowRight'?1:-1);dots[current].focus()}}
 root.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 root.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)){playback(true);show(current+Math.sign(dx),Math.sign(dx))}}
 document.addEventListener('visibilitychange',schedule)
 dispose=()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',schedule)}
 playback(paused)
}

function bind(view){
 if(view.querySelector('.oils'))startSlides(view.querySelector('.oils'))
 const q=s=>view.querySelector(s),all=s=>Array.from(view.querySelectorAll(s))
 q('.anav>img').onclick=()=>location.hash='ann'
 if(q('.anav').dataset.active==='16')q('input[type=search]').focus({preventScroll:true})
 const refresh=()=>{q('#aresults').innerHTML=results();q('.abar span').textContent=items.filter(i=>category?i[1]===category:i.slice(0,2).join(' ').toLowerCase().includes(query.toLowerCase())).length+' products'}
 if(q('#aresults')){
 refresh()
 q('.abar select').onchange=e=>location.hash=e.target.selectedIndex?'ann/4/'+(e.target.selectedIndex-1):'ann/3'
 q('.abar select:last-child').onchange=e=>{sort=e.target.value;page=0;refresh()}
 if(q('[type=search]'))q('[type=search]').oninput=e=>{query=e.target.value;page=0;refresh()}
 }
 if(q('#asame')){q('#asame').onchange=e=>q('#abilling').hidden=e.target.checked
 all('.acheck section:first-child input:not([type=checkbox],[type=radio])').forEach((el,i)=>{el.value=details[i]||'';el.oninput=()=>details[i]=el.value})}
 if(q('#acontact')){q('#acontact').textContent=details[0]||'Demo customer';q('#aship').textContent=[details[3],details[5],details[6]].filter(Boolean).join(', ')||'Sample address'}
 for(const el of all('[name=adelivery]'))el.onchange=()=>{shipping=+el.value;q('#asum').innerHTML=sums(true)}
 view.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.pg!==undefined){page=+d.pg;refresh();q('.abar').scrollIntoView()}
 if(d.move){related=(related+Number(d.move)+items.length)%items.length;q('.arecs').outerHTML=recs()}
 if(d.img){const pic=q('.apair .apic');pic.querySelector('img').src='assets/parts/'+d.img+'.webp';pic.classList.toggle('oilpic',d.img.startsWith('ann'))}
 if(d.panel){
 all('.atabs button').forEach(t=>t.setAttribute('aria-pressed',t===b))
 q('.apanel').textContent=[q('.abuy h2').textContent+' · '+q('.abuy a').textContent,'One-time purchase $9.99 · Subscription $8.99','International shipping $9.95 · Expedited $16.95','No reviews yet.'][+d.panel]
 }
 if(d.add!==undefined){
 const i=+d.add,sub=all('[name=plan]')[1].checked,qty=+q('.abuy select').value,c=cart.find(c=>c.i===i&&c.sub===sub)
 if(c)c.qty+=qty;else cart.push({i,sub,qty})
 location.hash=d.now!==undefined?'ann/1':'ann/6'
 }
 if(d.change!==undefined){const c=cart[d.row];c.qty+=+d.change;if(!c.qty||d.change==='0')cart.splice(+d.row,1);if(!cart.length)discount=false;const y=view.scrollTop;render();$('.viewport').scrollTop=y}
 if(b.id==='applycode'){discount=q('.acode input').value.trim().toUpperCase()==='DEMO10';q('.acode+small').textContent=discount?'10% applied':'Use DEMO10 for this preview';q('#asum').innerHTML=sums(true)}
 if(b.id==='place'){order='Demo order #123456 · '+money(total()+shipping)+' USD';cart=[];discount=false;shipping=995;details=[];location.hash='ann/9'}
 if(b.id==='alog'){logged=true;location.hash='ann/12'}
 if(b.id==='alogout'){logged=false;location.hash='ann/10';if(location.hash==="#ann/10")render()}
 if(b.id==='asend')q('.contactform p').textContent='Demo complete. No message was sent.'
 }
}
return {nav,footer,items,tabs,bind,carousel,stop:()=>dispose()}
})()
