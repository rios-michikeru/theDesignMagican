const art=(id,alt='')=>`<img src="assets/parts/${id}.webp" alt="${alt}">`
const go=(target,label,cls='')=>`<button class="${cls}" data-to="${target}">${label}</button>`
const group=(items,cb)=>items.map(cb).join('')
const photos=(ids)=>group(ids,n=>`<button class="photo" aria-label="Enlarge photo">${art('chop'+n)}</button>`)
const s=sourceCopy.staff,k=sourceCopy.kanga,a=sourceCopy.ann
const footerLabels=[83,84,85].flatMap(n=>s[n].split('\n'))
const demoToggle=label=>`<button class="demo-toggle" type="button" aria-expanded="false" aria-label="${label} menu"><span></span></button>`
const staffPage=()=>`
<div class="royal" id="top">${art("royal48",s[6])}
<button class="staff-toggle" type="button" aria-controls="staff-links" aria-expanded="false" aria-label="Staff of Moses menu"><span></span></button></div>
<div class="staffnav" id="staff-links" role="navigation" aria-label="Staff of Moses">${group(['top','about','legend','levels','faq','staff-footer'],(key,i)=>go(key,s[i+7]))}</div>
<section class="shero"><span class="staff-camera" aria-hidden="true">
<svg class="staff-light" viewBox="0 0 1928 665" aria-hidden="true" focusable="false">
 <defs>
  <radialGradient id="silver-light"><stop stop-color="white"/><stop offset=".2" stop-color="#ecfcff" stop-opacity=".85"/><stop offset="1" stop-color="#80dfff" stop-opacity="0"/></radialGradient>
  <g id="silver-star"><circle r="46" fill="url(#silver-light)"/><path fill="white" d="M0-70Q2-5 6-4L53 0 6 4Q2 5 0 70Q-2 5-6 4L-53 0-6-4Q-2-5 0-70"/><circle r="6" fill="white"/></g>
 </defs>
 ${group([[1688,193,1.16],[1648,126,.68],[1528,288,.85],[1741,232,.65],[1592,193,.86]],([x,y,size],index)=>`<g transform="translate(${x} ${y}) scale(${size})"><g class="glint" style="animation-delay:${0.5+index*3}s"><use href="#silver-star"/></g></g>`)}
</svg></span><div>${s[3].replace('\n','<br>')}<br>${go('about',s[4],'outline')}</div></section>
<section id="about"><div class="motto">${s[15]}</div>
<div class="level">${photos([17])}<div><em>${art("royal1088",s[29])}</em><h3>${s[30]}</h3>${art('chop0')}<p>${s[32]}</p>${go('levels',s[34],'outline')}</div></div>
<div class="mosaic">${photos([16,15,14])}</div></section>
<section id="legend">${s[63]}<p>${s[64]}</p>${art('chop0')}</section>
<div class="legendbg">
<div class="legend-light" aria-hidden="true">
 <div class="sunshaft"></div><div class="sunshaft veil"></div>
 <svg viewBox="0 0 1928 572" focusable="false">
  <defs>
   <radialGradient id="honey"><stop stop-color="#ffffed"/><stop offset=".18" stop-color="#ffe59a" stop-opacity=".82"/><stop offset="1" stop-color="#ff9c21" stop-opacity="0"/></radialGradient>
   <filter id="ring-soft" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
  </defs>
  <g class="ring-glow">
   <ellipse cx="964" cy="119" rx="78" ry="38" fill="none" stroke="#ffc55c" stroke-width="14" filter="url(#ring-soft)"/>
   <ellipse cx="929" cy="77" rx="53" ry="45" fill="url(#honey)"/>
   <ellipse cx="929" cy="77" rx="120" ry="4" fill="url(#honey)"/>
  </g>
 </svg>
</div>${go('levels',s[62],'outline')}</div>
<section id="levels">${s[74]}<p>${s[75]}</p>${art('chop0')}
<div class="portraits">${photos([21,20,19,18])}</div>${go('staff-footer',s[77],'outline')}</section>
<div id="faq">${photos([12,13])}</div>
<footer id="staff-footer"><div>${group([0,2,4],n=>`<div>${group([n,n+1],i=>`<a aria-disabled="true">${footerLabels[i]}</a>`)}</div>`)}</div>
<div>${group([1,2,4,6,27],j=>art('chop'+j))}</div></footer>`
const kangaPage=()=>`
<section class="outback" id="top"><div class="scrollpaper"><h3>${k[44]}<br>${k[43]}</h3>
</div><label class="signup">${k[46]}<input type="email" autocomplete="off"></label></section>
${demoToggle('Kanga')}
<div class="knav">${group(['top','games','upcoming','about'],(id,i)=>go(id,k[i+30]))}</div>
<section id="games"><div class="game-pattern" aria-hidden="true"></div><h3>Our Games</h3><div class="covers">${group(['Color Me','Farty Pops','Color Me','Find The Difference'],(name,i)=>`<div><button class="photo" aria-label="View ${name}">${art(i===1?'kanga26':'box'+i,name)}</button><p>${name}</p><div class="systems"><div>${art('apple')}Apple</div><div>${art('android')}Android</div></div></div>`)}</div>${art('kanga24')}</section>
<section id="upcoming"><h3>${k[6]}</h3><div><button class="photo">${art('kanga9','Under the Sea')}</button><p>${k[7]}</p></div></section>
<section id="about"><h3>${k[38]}</h3><p>${k[40]}</p><div class="social">${group([16,17,18,19],j=>art('kanga'+j))}<div><b>${k[20]}</b><br>${k[21]}</div><img class="dog" src="assets/parts/dog.gif" alt=""></div></section>
<footer>${k[14]}</footer>`
const annNav=()=>annDemo.nav()
const annFoot=()=>annDemo.footer()
const annPage=()=>annNav()+`
${annDemo.carousel()}<h3 id="products">${a[70]}</h3><div class="products">${group([73,81,89,96],j=>`<div><a href="#ann/5/${[73,81,89,96].indexOf(j)}">${art('ann'+j,'Oil bottle')}<div>$9.99</div><b>Buy now</b></a><strong>${annDemo.items[[73,81,89,96].indexOf(j)][0]}</strong><p>Tincture</p><em>$9.99 USD Sale</em></div>`)}</div>
<section class="science" id="about"><h4>${a[68]}</h4><p>${a[69]}</p>${go('#ann/14',a[67],'buy')}</section>
<h3 id="blog">${a[63]}</h3><div class="posts">${group([52,56,60],n=>`<div><button class="apost" data-to="#ann/14/${(n-52)/4}">${art('ann'+n,'Blog photograph')}</button><h4>${["CBD & sleep",a[68],a[23]][(n-52)/4]}</h4>${a[n+2]}</div>`)}</div>
<section class="testimonials"><h3>${a[49]}</h3>${a[50]}<div>${group([36,42,48],n=>`<div>${art('ann35')}<p>${a[n]}</p><b>${a[33]}</b><br>${a[34]}</div>`)}</div></section>
<section class="difference"><h4>${a[23]}</h4><p>${a[24]}</p>${go('#ann/3',a[26],'buy')}</section>`+annFoot()
const labels=['Qi Coil™ Mini Legacy Single: Mobile Rife & PEMF Therapy','Qi Coil™ Mini System','Qi Coil™ Aura System with Resonant Console 2','Resonant Console 4 – Inner Circle']
const categories=['Qi Coil: Mobile Rife Frequency & PEMF Therapy','Qi Coil Aura™ Professional Systems','EMF Protection','Braintap™ Qi Coil™ Bundle','Wellness Accessories']
const stock=[
 ['Qi Coil™ High Power Kit (Add 5x Power)',197,297,4.5],['Resonant Power Kit (Add 11x Power)',695,899,5],['Qi Coil™ Mobile Power Kit',97,197,4.5],['Qi Coil Aura Power System',995,1295,0],
 ['24K Gold Therapy Magnets, 3 Pcs (Focus Qi Coil Energy)',99,149,4.5],['Qi Coil™ Adaptor For iPhone and iPad',19,25,5],['Qi Coil™ Bluetooth Receiver for Wireless Operation',39,59,4],['Qi Coil™ Combiner',19,29,0],
 ['Qi Coil™ Long Cables',29,39,0],['Qi Coil™ Standard Cables (3ft)',19,29,0],['Quick Release Belt Clip',49,69,5],['Qi Coil™ Lanyard / Neck Strap',29,39,5],
 ['PRO Headset (Add Sound Therapy to Qi Coils™)',89,129,5],['PRO Speaker (Add Sound Therapy to Qi Coils™)',129,159,4],['HRV Monitor (Measure Effectiveness of Qi Coils™)',79,129,5],['Qi Coil™ Scalar Stands Package (Create Scalar Energy)',499,599,0],
 ['Dynamic Cupping Massage Set Red Light Therapy Slimming Anti Cellulite',69,129,4.5],['QI LITE™ Weight Loss Belly Fat Burning Red Light Therapy Belt',273,495,4.5],['Infrared Sauna Blanket - Spa and Equipment for Weight Loss and Detox',476,679,4.5],['QI LITE™ Hair Regrowth Red Light Infrared Laser Cap',791,1499,4.5]]
const productsSC=[[labels[0],399,2605,5],...stock]
const scImg=i=>art(i?'sc-'+(i-1):'cart3',productsSC[i][0])
const cash=v=>'$'+v.toLocaleString('en-US')
const bag=new Map([[0,1],[1,1],[12,1]])
let coupon=true,delivery=0,address=0,querySC=''
const sums=()=>{
 let price=0,subtotal=0,count=0
 for(const [i,q] of bag){count+=q;price+=productsSC[i][2]*q;subtotal+=productsSC[i][1]*q}
 const ship=count?40:0,discount=coupon&&count?15:0
 return {price,subtotal,count,ship,discount,total:subtotal+ship-discount}
}
const scList=()=>group([...bag].reverse(),([i,q])=>`<div class="mini-row">${scImg(i)}<div>${productsSC[i][0]}<br>Unit price: ${cash(productsSC[i][1])}<br>Quantity: ${q}</div></div>`)
const sunNav=()=>`<div class="sunbar" id="top"><a href="#sun">${art('sun47','SunCrew')}</a>
<div class="sun-actions">
 ${demoToggle('Sun Crew')}
 <button type="button" aria-label="Search" aria-controls="sun-search" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></button>
 <button type="button" aria-label="Account" aria-controls="sun-account" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg></button>
 <a href="#sun/1" aria-label="Cart, ${sums().count} items"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 3h3l3 13h12l3-10H5"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><b>${sums().count}</b></a>
</div>
<div class="sun-links"><div class="wellmenu"><a href="#sun/6">Wellness</a><div>${group(categories,(n,i)=>i===4?`<a href="#sun/7">${n}</a>`:go('#sun/6',n))}</div></div>${group(['Solar','Education','Join','Contact'],(t,i)=>go(['solar','crew','join','contact'][i],t))}</div><div class="storelinks"><div id="sun-account"><a href="#sun/8">Register</a><a href="#sun/8">Login</a><a href="#sun/4" aria-label="Account">♡ (0)</a><div class="minicart"><a href="#sun/1">${art("sc-sign5","Cart")} (${sums().count})</a><div>${scList()}<p>Sub-Total: <b>${cash(sums().subtotal)}</b></p>${go('#sun/1','Go to cart','scbutton')} ${go('#sun/9','Checkout','scbutton')}</div></div></div><input id="sun-search" type="search" placeholder="Search store" aria-label="Search products"></div></div>`
const sunFoot=()=>`<footer id="contact">
 <div class="sun-brand">${art('sun48','SunCrew')}<div class="networks">${group([0,1,2],i=>art('sc-social'+i))}</div></div>
 <div class="sun-footer-group"><a href="#sun/0/crew">About Us</a><a href="#sun/0/join">Become a Pro</a><a href="#sun/8">Affiliate Login</a></div>
 <div class="sun-footer-group"><a href="#sun/4">My Account</a><span>Contact</span><span>Apps &amp; Setup Tutorials</span></div>
 <div class="sun-footer-group sun-policies">${group(sourceCopy.sun[41].split('\n'),label=>`<span>${label}</span>`)}</div>
 <p>${sourceCopy.sun[43].trim()}</p>
</footer>`
function cardsSC(start=1,end=21){
 return `<div class="sc-products">${group(productsSC.slice(start,end),([name,cost,old,stars],n)=>`<div>${scImg(start+n)}<b>${name}</b><div class="rating" style="--stars:${stars*20}%" aria-label="${stars} out of 5">★★★★★</div><p>${cash(cost)}　<del>${cash(old)}</del></p><button class="scbutton" data-detail="${start+n}">View Details</button></div>`)}</div>`
}
const wellness=()=>sunNav()+`<div class="store"><h2>Wellness</h2><div class="category-grid">${group(categories,(t,i)=>`<button ${i===4?'data-to="#sun/7"':'class="photo"'}>${t}${art('sc-cat'+i,t)}</button>`)}</div></div>`+sunFoot()
const accessories=()=>sunNav()+`<div class="store accessories">${art('sc-banner','Accessories')}${cardsSC()}</div>`+sunFoot()
const loginSC=()=>sunNav()+`<div class="store loginSC"><h2>Welcome, Please Sign In!</h2><div><section>Checkout as a guest or register<div><b>Register and save!</b><p>Register with us for future convenience.</p><ul><li>Fast and easy check out</li><li>Easy access to your order history and status</li></ul>${go('#sun/9','Checkout as guest','scbutton')} ${go('#sun/4','Register','scbutton')}</div></section><section>Returning Customer<div><label>Email <input readonly placeholder="Demo account"></label><label>Password <input readonly placeholder="••••••••"></label><label><input type="checkbox"> Remember me?</label>${go('#sun/4','Log in','scbutton')}</div></section></div></div>`+sunFoot()
function summarySC(n){
 const {price,subtotal,total,discount,ship,count}=sums()
 return `<section class="sc-summary"><h3>Order Details</h3><div>Price <b>${cash(price)}</b></div><div>Delivery charges <b>${cash(ship)}</b></div><div>Discount price <b>${cash(price-subtotal)}</b></div>
 <div><input aria-label="Coupon code" placeholder="COUPON CODE"><button data-coupon="apply" class="scbutton">Apply</button></div><output></output>
 ${discount?'<div><button data-coupon="remove" title="Remove coupon">✕　15EVENT</button><b>− $15</b></div>':''}
 <div class="total">Total Amount <b>${cash(total)}</b></div><div class="saving">Your total savings<br>on this order <b>${cash(price-subtotal+discount)}</b></div>
 ${go(count?(n===1?'#sun/9':'#sun/3'):'#sun/7',count?(n===1?'Checkout':'Place order'):'Continue Shopping','scbutton')}</section>`
}
const cartSC=()=>`<section class="sc-cart"><h3>Shopping Cart</h3><div class="cart-head"><div>Product</div><div>Quantity</div><div>Total Price</div></div>${group([...bag],([i,q])=>`<div class="cart-row"><div>${scImg(i)}<div>${productsSC[i][0]}<p>${cash(productsSC[i][1])} <del>${cash(productsSC[i][2])}</del></p></div></div><div><button data-index="${i}" data-step="-1" aria-label="Decrease quantity">−</button>${q}<button data-index="${i}" data-step="1" aria-label="Increase quantity">+</button></div><b>${cash(q*productsSC[i][1])}</b><button data-index="${i}" data-step="0" aria-label="Remove item">×</button></div>`)}${go('#sun/7','Continue Shopping','scbutton')}</section>`
const addresses=['Peter Dingle','David Wight']
const checkoutSC=()=>`<section class="sc-check"><h5>${art("sc-sign0")}Shipping Address</h5><div class="options">${group(addresses,(name,i)=>`<button data-address="${i}" aria-pressed="${address===i}"><b>${name}</b>${i?'Queens, New York, USA':'Hickory Hills, Illinois, USA'}<br>Mobile No. ••• ••• ••••</button>`)}<button data-address="2" aria-pressed="${address===2}">⊕<br>Add Address</button></div>${address===2?'<label>Shipping address <input placeholder="Sample address" autocomplete="off"></label>':''}
 <h5>${art("sc-sign1")}Shipping Method</h5><div class="options">${group(['Ground','Next Day Air','Next Day Air'],(t,i)=>`<button data-delivery="${i}" aria-pressed="${delivery===i}"><b>${t} ($40)</b>${i?'The one day air shipping':'Shipping by land transport'}</button>`)}</div>
 <h5>${art("sc-sign2")}Payment Details</h5><label>Select credit card <select><option>Visa</option></select></label>${group(['Cardholder name','Card number','Expiration date','Card code'],(t,i)=>`<label>${t}<input readonly value="${[addresses[address]||'Guest','•••• •••• •••• 0744','01 / 2023','•••'][i]}"></label>`)}</section>`
const receiptSC=()=>`<div class="store receipt"><section><h3>Thank you for your purchase!</h3><p>Your order <b>#00001</b> is in the works.</p><div class="receipt-info"><div><b>${art("sc-sign3")}Estimated Arrival</b>July 16–25</div><div><b>${art("sc-sign0")}Shipping To</b>${useSteps?shipText(1):addresses[address]||'Guest'}<br>${useSteps?shipText(5)+', '+shipText(6):['Hickory Hills, IL','Queens, NY',''][address]}</div><div><b>${art("sc-sign4")}Have a Question?</b>support@suncrew.com</div></div></section>
 <section><h3>Order Receipt</h3><div class="receipt-info"><div><b>Order Details</b>Order Number: #00001<br>Order Date: 06-06-2023</div><div><b>Payment Method</b>VISA • 0744</div><dl class="receipt-costs">
 <dt>Subtotal</dt><dd>${cash(sums().subtotal)}</dd>
 <dt>Delivery charges</dt><dd>${cash(sums().ship)}</dd>
 <dt>Discounts</dt><dd>&minus;${cash(sums().discount)}</dd>
 <dt>Total (${sums().count} items)</dt><dd>${cash(sums().total)}</dd>
 </dl></div>
 <div class="receipt-bottom"><div><h4>Order Details</h4>${scList()}</div><div class="receipt-actions"><button class="scbutton" onclick="window.print()">Print</button> <button class="scbutton" data-invoice>View Invoice</button></div></div></section></div>`
function sunShop(n){
 return sunNav()+(n===3?receiptSC():`<div class="store purchase"><div>${n===1?cartSC():checkoutSC()}${summarySC(n)}</div>${n===1?'<div class="suggestions">You Might Also Want to Add</div>'+cardsSC(13,17):''}</div>`)+sunFoot()
}
function storeEvents(view){
 const refresh=()=>{const top=view.scrollTop;render();$('.viewport').scrollTop=top}
 const modal=html=>{const d=document.createElement('dialog');d.className='sc-dialog';d.innerHTML=`<button aria-label="Close" onclick="this.parentElement.close()">×</button>${html}`;view.append(d);d.onclose=()=>d.remove();d.showModal()}
 view.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return
 const d=btn.dataset
 if(d.detail!=null){const i=+d.detail;modal(`${scImg(i)}<h3>${productsSC[i][0]}</h3>${cash(productsSC[i][1])}<button class="scbutton" data-add="${i}">Add to cart</button>`)}
 else if(d.add!=null){const i=+d.add;bag.set(i,(bag.get(i)||0)+1);if(location.hash==='#sun/1')refresh();else location.hash='sun/1'}
 else if(d.step!=null){const i=+d.index,q=bag.get(i)+Number(d.step);if(q&&+d.step)bag.set(i,q);else bag.delete(i);refresh()}
 else if(d.delivery!=null){delivery=+d.delivery;refresh()}
 else if(d.address!=null){address=+d.address;refresh()}
 else if(d.coupon){if(d.coupon==='apply'&&view.querySelector('.sc-summary input').value.trim().toUpperCase()!=='15EVENT'){view.querySelector('output').textContent='Use 15EVENT for this demo.';return}coupon=d.coupon==='apply';refresh()}
 else if('invoice' in d)modal('<h3>Invoice #00001</h3>'+scList()+'Total '+cash(sums().total))
 })
 const search=view.querySelector('.sunbar input')
 if(!search)return
 const apply=()=>{view.querySelectorAll('.sc-products>div,.catalog>div').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(search.value.toLowerCase()))}
 if(querySC){search.value=querySC;querySC='';apply()}
 search.oninput=apply
 search.onkeydown=e=>{if(e.key==='Enter'){if(view.querySelector('.accessories'))view.querySelector('.sc-products').scrollIntoView();else{querySC=search.value;location.hash='sun/7'}}}
}

const memberships=[['Prosumer','Profit + Consumer','Earn Free Products','Get Paid to Shop and Share','Enjoy Company Profit Sharing'],['Profiliate','Profit + Affiliate','Build a Crew','Get Huge Pay Bumps','Enjoy Company Profit Sharing'],['Protarian','Profit + Humanitarian','Grow Your Own Business with Our Vast Network','Cut Customer Acquisition Costs','Get Funded through CrowdFund']]

const sunPage=()=>sunNav()+`
<div class="fly">${art('item11','SunCrew')}<h3>Flywheel Effect</h3><button class="photo">${art('item0','Growth flywheel diagram')}</button></div>
<h4>SunCrew is a Platform Owned by We the People</h4>
<div class="members" id="join">${group(memberships,([name,...lines],i)=>`<div>${art('member'+i)}<h3>${name}</h3>${group(lines,t=>`<div>${t}</div>`)}${go('crew',i===2?'Apply Now':'Join Now','teal')}</div>`)}</div>
<h4>Featured On</h4><div class="press">${group(['Forbes','Shift','GadgetFlow'],(name,i)=>`<div><h3>${art("press"+i,name)}</h3>“${['Contactless, non-invasive… improve your mental health and wellness naturally.','The future of medicine.','Simple, safe and effective frequency therapy.'][i]}”</div>`)}</div>
<div class="narrow"><div id="wellness-promo">${art('item1','Qi Coil')}<div><h3>Qi Coil™</h3>Transform Yourself 1% a Day with Energy and Frequency${go('#sun/6','Shop Now','teal')}</div></div>
<div id="solar"><div><h3>RETE - Renewable Energy Tax Experts</h3>Save The Planet. Save Money.${go('crew','Learn More','teal')}</div>${art('item2','Solar panels')}</div>
<section id="crew">${group([['Circular','Most companies are linear – wealth evaporates up','and stays there. C.R.E.W. makes it rain.'],['Regenerative','Leaves fall, build soil and create more leaves.','C.R.E.W. models Nature.'],['Ethical','Like water, money creates abundance when it flows.','C.R.E.W. circulates wealth.'],['Wealth','Wealth is more than money.','C.R.E.W. is community.']],([title,intro,line],i)=>`<div>${art('item'+(i+3),title)}<div><h3>${title}</h3>${intro}<h5>${line}</h5></div></div>`)}</section>
<section class="questions"><h3>FAQ</h3><div><div><b>How can I learn more about CREW?</b><p>Read our white paper: CREW and Circular Wealth</p><b>How can I join?</b><p>If you are selected for our alpha launch, you will receive an email from us with further instructions.</p></div><div><b>When are you launching?</b><p>We are anticipating an alpha phase in Spring 2023 and beta launch in Summer/Fall 2023.</p><b>Is CREW Network Marketing or MLM?</b><p>No. In MLM, the money flows from the bottom and concentrates at the top. CREW is intentionally designed to solve the deep flaws of MLM. CREW does not pay on levels and all profits are shared then circulated. Like the water cycle in nature, it rises to the top and then rains back down. MLM is linear. CREW is circular and regenerative.</p></div></div></section>
<div class="moment">Alone a Drop. Together the Tide.${go('join','Join the Moment','teal')}</div></div>
<h4>Reviews</h4><div class="reviews">${reviewWall()}</div><h4 id="featured">Featured products</h4><div class="catalog">${group(labels,(name,i)=>`<div>${art('item'+(7+i),name)}<b>${name}</b><p>$${[399,699,8995,6995][i]}</p>${go('#sun/1','View Details','teal')}</div>`)}</div>`+sunFoot()
const pages={staff:{Home:staffPage},kanga:{Home:kangaPage},ann:{},sun:{Home:sunPage,Cart:()=>sunShop(1),Checkout:()=>sunShop(2),Confirmation:()=>sunShop(3),Dashboard:()=>adminScreen(4),Inventory:()=>adminScreen(5)}}
function project(i){
 const [id,title]=projects[i],views=Object.entries(pages[id]),idx=Number(location.hash.split('/')[1])||0
 const [label,build]=views[idx]||views[0]
 const isSun=id==='sun',admin=isSun&&adminRoutes.includes(idx)
 if(isSun&&[9,10,11,2].includes(idx))useSteps=idx!==2
 main.innerHTML=`<div class="tools" title="Local design demo. No data is submitted."><a href="#websites">← ${title}</a><div>${id==='ann'?annDemo.tabs(idx):isSun?(admin?'<a href="#sun/1">Back to storefront</a>':storeTabs(idx)):views.length>1?group(views,([t],j)=>`<a href="#${id}/${j}" ${t===label?'aria-current="page"':''}>${t}</a>`):''}</div>${isSun?'<a class="admin-link" href="#sun/13">Admin</a>':''}<button id="size">Desktop width</button></div><div class="viewport"><div class="client ${id}">${build()}</div></div><dialog><button aria-label="Close">×</button><img alt="Enlarged artwork"></dialog>`
 const view=$('.viewport')
 if(isSun)view.addEventListener('input',e=>{if(e.target.dataset.ship!==undefined)demoShip[+e.target.dataset.ship]=e.target.value})
 if(id==='ann')annDemo.bind(view)
 const toggle=view.querySelector('.staff-toggle,.demo-toggle,.amenu')
 if(toggle){
  const links=view.querySelector({staff:'.staffnav',sun:'.sun-links',kanga:'.knav',ann:'.adrawer'}[id])
  links.id=id+'-links'
  toggle.setAttribute('aria-controls',links.id)
  links.setAttribute('role','navigation')
  links.setAttribute('aria-label',title)
  let slide
  const setMenu=(open,animate=true)=>{
   const start=links.getBoundingClientRect().height
   slide?.cancel()
   toggle.setAttribute('aria-expanded',String(open))
   links.classList.toggle('shown',open)
   if(id==='ann')toggle.textContent=open?'×':'☰'
   if(!open)toggle.focus({preventScroll:true})
   if(!animate || reduce.matches)return
   const end=open?links.getBoundingClientRect().height:0
   slide=links.animate([
    {height:start+'px',display:'flex',overflow:'hidden'},
    {height:end+'px',display:'flex',overflow:'hidden'}
   ],{duration:open?350:260,easing:'cubic-bezier(.22,.7,.28,1)'})
  }
  const tools=view.querySelectorAll('.sun-actions button:not(.demo-toggle)')
  function closeTools(){
   tools.forEach(btn=>btn.setAttribute('aria-expanded','false'))
  }
  toggle.onclick=()=>{
   closeTools()
   setMenu(toggle.getAttribute('aria-expanded')!=='true')
  }
  tools.forEach(btn=>{
   btn.onclick=()=>{
    const open=btn.getAttribute('aria-expanded')!=='true'
    closeTools()
    if(toggle.getAttribute('aria-expanded')==='true')setMenu(false,false)
    btn.setAttribute('aria-expanded',String(open))
    const panel=view.querySelector('#'+btn.getAttribute('aria-controls'))
    if(open && panel.matches('input'))panel.focus({preventScroll:true})
    else btn.focus({preventScroll:true})
   }
  })
  links.onclick=e=>{
   // Collapse before the delegated section handler measures the scroll target.
   if(e.target.closest('button,a') && toggle.offsetWidth)setMenu(false,false)
  }
  view.addEventListener('keydown',e=>{
   if(e.key!=='Escape')return
   tools.forEach(btn=>{
    if(btn.getAttribute('aria-expanded')==='true'){closeTools();btn.focus()}
   })
   if(toggle.getAttribute('aria-expanded')==='true')setMenu(false)
  })
 }
 if(id==='kanga')kangaMotion(view)
 const tab=$('.tools [aria-current]');if(tab)tab.parentElement.scrollLeft=tab.offsetLeft-tab.parentElement.offsetLeft-12
 $('#size').onclick=()=>{const big=$('.client').classList.toggle('wide');$('#size').textContent=big?'Fit width':'Desktop width'}
 $('dialog').onclick=()=>$('dialog').close()
 main.onclick=e=>{
  let btn=e.target.closest('button')
  if(!btn)return
  if(btn.classList.contains('photo')){$('dialog img').src=btn.querySelector('img').src;$('dialog').showModal()}
  const target=btn.dataset.to
  if(!target)return
  if(target.startsWith('#')){location.hash=target;return}
  const dest=document.getElementById(target)
  if(dest)view.scrollTo({top:dest.getBoundingClientRect().top-view.getBoundingClientRect().top+view.scrollTop,behavior:reduce.matches?'instant':'smooth'})
  else location.hash=id+'/0/'+target
 }
 const anchor=location.hash.split('/')[2]
 if(id==='sun'&&anchor==='wellness'){location.replace('#sun/6');return}
 if(anchor&&document.getElementById(anchor))requestAnimationFrame(()=>view.scrollTop=document.getElementById(anchor).getBoundingClientRect().top-view.getBoundingClientRect().top)
 const filter=$('.vendor input');if(filter)filter.oninput=()=>document.querySelectorAll('.vendor tbody tr').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(filter.value.toLowerCase()))
 if(id==='sun')storeEvents(view)
}

// Individual review photographs from the original embedded Sun Crew artwork.
function reviewWall(){
 const names=['Jessica O.','Abraham B.','Rajender P.','Carole C.','Christoval M.','Tyler S.','Landon P.','Tony Ramirez','Teresa F.','Lionel R.','Mai Nguyen','Susan Travis','Bobby L.','Linda','Barry Watson','Maria B.','Andrea','Shay A.','Richard R.','Nicole C.']
 return group([[0,1,2],[3,4,5,6],[7,8,9],[10,11,12],[13,14,15],[16,17,18,19]],col=>`<div>${group(col,j=>`<div class="review"><button class="photo">${art('wall'+j,'Review photograph')}</button><p>${names[j]}</p><div>${'★'.repeat([12,18].includes(j)?4:5)}</div><div class="related">${art('cart3')}${labels[0]}</div></div>`)}</div>`)
}
function vendor(stock=false){
 const d=accounts
 const cells=(arr,tag='td')=>`<tr>${group(arr,t=>`<${tag}>${t}</${tag}>`)}</tr>`
 const table=(titles,rows)=>`<div class="tablebox"><table><thead>${cells(titles,'th')}</thead><tbody>${group(rows,r=>cells(r))}</tbody></table></div>`
 const history=[2,9,23,30,37,44].map(n=>{const r=d.slice(n,n+7);if(r[1]==='Purchase')r.splice(4,0,r.pop());return r})
 return `<div class="vendor"><div class="vtop"><a href="#sun">${art('sun47','SunCrew')}</a><input type="search" placeholder="Search" aria-label="Filter rows"></div><div class="vmain"><div class="rail">${group(d.slice(81), (text,i)=>[0,1,8].includes(i)?go(i===1?'#sun/5':'#sun/4',text):`<div>${text}</div>`)}</div><div class="vbody"><h3>${stock?'Inventory':d[80]}</h3>${stock?table(inventory.slice(0,5),Array.from({length:11},()=>[art('cart3')+inventory[5],...inventory.slice(6)])):`<div class="balances"><div>${d[70]}<b>${d[71]}</b>${d[72]}</div><div>${d[74]}<b>${d[75]}</b>${d[76]}</div></div><h4>${d[0]}</h4><p>${d[1]}</p>${table(d.slice(16,23),history)}<h4>${d[62]}</h4>${table(d.slice(52,55),[d.slice(55,58),d.slice(58,61)])}`}</div></div></div>`
}


Object.assign(pages.sun,{Wellness:wellness,Accessories:accessories,Login:loginSC})


// Relative to the project's own scroll pane. Native scroll and anchor jumps stay intact.
function kangaMotion(view){
 const games=view.querySelector('#games')
 const bird=games.querySelector(':scope > img')
 const pattern=games.querySelector('.game-pattern')
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let frame=0
 function update(){
  frame=0
  if(!view.isConnected)return
  const rect=games.getBoundingClientRect()
  const h=view.clientHeight, y=rect.top-view.getBoundingClientRect().top
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
  const offset=clamp((h*.58-y-rect.height)*.19,-rect.width*.022,rect.width*.054)
  const bleed=(h+rect.height)*.145
  const drift=clamp((h*.5-y-rect.height*.5)*.29,-bleed,bleed)
  // Peek with one eye first, then lean out as Upcoming reaches mid-pane.
  const edge=(y+rect.height)/h
  const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
  const peek=ease((1.08-edge)/.23)
  const reveal=ease((.78-edge)/.34)
  const left=-101+60*peek+41*reveal
  const tilt=3.5*peek*(1-reveal)
  bird.style.transform=media.matches?'none':
   'translate3d('+left+'%,'+(offset+rect.width*.006*reveal)+'px,0) rotate('+tilt+'deg)'
  pattern.style.setProperty('--drift',(media.matches?0:drift)+'px')
  pattern.style.setProperty('--bleed',Math.ceil(bleed+2)+'px')
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(update)}
 const resize=new ResizeObserver(schedule)
 resize.observe(view);resize.observe(games)
 view.addEventListener('scroll',schedule,{passive:true})
 media.addEventListener('change',schedule)
 window.addEventListener('hashchange',()=>{
  resize.disconnect()
  media.removeEventListener('change',schedule)
  cancelAnimationFrame(frame)
 },{once:true})
 update()
}


// Checkout and admin are static portfolio demonstrations. No server or storage.
const demoShip=['United States','David Wight','528 Sample Drive','','60457','Hickory Hills','Illinois','david@example.com']
const htmlText=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const shipText=i=>htmlText(demoShip[i])
let useSteps=false
function shipForm(){
 return `<h3>Enter your shipping address</h3><div class="shipfields">${group(['Country','Full Name','Street Address','Apt / Suite / Other (optional)','Zip code','City','State','E-mail Address'],(t,i)=>`<label>${t}${i===3?'':'<sup>*</sup>'}${[0,6].includes(i)?`<select data-ship="${i}">${group(i===0?['United States','Canada','Australia']:['Illinois','New York','California','Ontario','Victoria'],v=>`<option ${demoShip[i]===v?'selected':''}>${v}</option>`)}</select>`:`<input autocomplete="off" data-ship="${i}" value="${shipText(i)}" maxlength="80">`}</label>`)}</div>${go('#sun/10','Proceed to payment','scbutton')}`
}
function paymentForm(){
 return `<p>You will not be charged until you review this on the next page.</p><div class="cardbrands"><b>◉　Credit or Debit Card</b><div>${group(['Visa','Mastercard','American Express','JCB','Discover','Diners Club','UnionPay'],(name,i)=>art('pay'+i,name))}</div></div>
 <label>Name on card<sup>*</sup><em>Make sure to enter the full name on your card</em><input readonly value="${shipText(1)}"></label>
 <label>Card number<sup>*</sup><input readonly value="••••　••••　••••　0744"></label>
 <div class="carddate"><label>Expiration date<sup>*</sup><input readonly value="01　 /　2024"></label><label>Security Code<sup>*</sup><input readonly value="•••"></label></div>
 <label class="tick"><input type="checkbox" checked disabled> My billing address is the same as my shipping address</label><div class="bill">${[1,2,5,6,4].map(shipText).join(', ')}</div>
 <label class="tick"><input type="checkbox" checked> Set as default</label>${go('#sun/11','Review your order','scbutton')}`
}
function reviewOrder(){
 const t=sums()
 return `<h3>Double check your order details</h3><p>Almost done! Please click “Place your order” to complete your purchase.</p><div class="reviewcols"><div><div class="reviewinfo"><div><b>Shipping Details</b>${go('#sun/9','Change')}<p>${shipText(1)}<br>${shipText(2)} ${shipText(3)}<br>${shipText(5)}, ${shipText(6)} ${shipText(4)}</p></div><div><b>Payment Method</b>${go('#sun/10','Change')}<p>VISA · 0744</p></div><div><b>Email Address</b>${go('#sun/9','Change')}<p>${shipText(7)}</p></div></div>
 <b>Order Details</b>${group([...bag],([i,q])=>`<div class="mini-row">${scImg(i)}<div>${productsSC[i][0]}<br>Quantity: ${q}</div><strong>${cash(productsSC[i][1]*q)}</strong></div>`)}</div>
 <div><section class="rvtotal"><b>Order Summary</b>${coupon?'<div>15EVENT<button data-coupon="remove">Remove</button></div>':''}<div>Subtotal Price<strong>${cash(t.subtotal)}</strong></div><div>Delivery charges<strong>${cash(t.ship)}</strong></div><div>Discounts<strong>− ${cash(t.discount)}</strong></div><div class="total">Total (${t.count} items)<strong>${cash(t.total)}</strong></div>${go(t.count?'#sun/3':'#sun/7',t.count?'Place your order':'Continue shopping','scbutton')}<p>Portfolio demo · No payment will be taken.</p></section></div></div>`
}
function stepsSC(step){
 return sunNav()+`<div class="stepsSC stage${step}"><div class="steptrack">${group(['Shipping','Payment','Review'],(name,i)=>`<a class="${i<step?'done':i===step?'now':''}" href="#sun/${9+i}" ${i===step?'aria-current="step"':''}><i aria-hidden="true">${i<step?'<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l4.5 4.5L17 5.5"/></svg>':''}</i>${name}</a>`)}</div><div class="stepcontent">${[shipForm,paymentForm,reviewOrder][step]()}</div></div>`+sunFoot()
}
const adminRoutes=[4,5,12,13,14,15]
function storeTabs(page){
 const items=[[0,'Home'],[6,'Wellness'],[7,'Accessories'],[8,'Login'],[1,'Cart'],[9,'Shipping'],[10,'Payment'],[11,'Review'],[3,'Receipt'],[2,'One-page checkout']]
 return group(items,([i,name])=>`<a href="#sun/${i}" ${i===page?'aria-current="page"':''}>${name}</a>`)
}
function adminScreen(id){
 const {orders:o,sales:v,earn:a,stats:f}=adminXD
 const affiliate=id>=14
 const links=affiliate?[[14,'Earnings Overview'],[15,'Performance Tracking']]:[[13,'Sales Analytics'],[5,'Inventory Management'],[12,'Order Management'],[4,'Payment Account']]
 const title=links.find(x=>x[0]===id)[1]
 const cards=(names,values)=>`<div class="adstats">${group(names,(name,i)=>`<div>${name}<b>${values[i]}</b></div>`)}</div>`
 const rows=(list,start,size,count)=>Array.from({length:count},(_,j)=>list.slice(start+j*size,start+(j+1)*size))
 const grid=(head,data)=>`<div class="tablebox"><table><thead><tr>${group(head,t=>`<th>${t}</th>`)}</tr></thead><tbody>${group(data,r=>`<tr>${group(r,t=>`<td>${t}</td>`)}</tr>`)}</tbody></table></div>`
 let body=''
 if(id===4||id===5){
  const source=document.createElement('template')
  source.innerHTML=vendor(id===5)
  body=source.content.querySelector('.vbody').innerHTML.replace(/^<h3>.*?<\/h3>/,'')
 }
 if(id===12)body=cards([o[3],o[5],o[7],o[9],o[11]],[o[4],o[6],o[8],o[10],o[12]])+grid(['Order','Date','Customer','Total','Payment','Fulfillment','Items','Shipping'],rows(o,13,9,9).map(r=>[r[0],r[4],r[5],r[6],r[7],r[8],r[2],r[3]]))
 if(id===13){
  const days=rows(v,41,4,7).map(r=>r.map(x=>x.split('\n')[0]))
  body=cards(v.slice(0,6),v.slice(13,19))+`<h4>Sessions</h4><div class="sessionchart">${group(days,r=>`<div><b>${r[2]}</b><i style="height:${Number(r[2])*2.6}px"></i>${r[0].split(',')[0]}</div>`)}</div>`+grid(['Day','Visitors','Sessions','Average session duration'],days)
 }
 if(id===14)body=cards(a.slice(1,5),a.slice(5,9))+'<h4>Recent Transactions</h4>'+grid(a.slice(40,45),rows(a,9,6,5).map(r=>[r[0],...r.slice(2)]))
 if(id===15)body=cards(f.slice(1,7),f.slice(8,14))+'<h4>Leaderboard</h4>'+grid(f.slice(24,30),rows(f,30,6,10))
 return `<div class="vendor adminSC"><div class="vtop"><a href="#sun">${art('sun47','SunCrew')}</a><input type="search" placeholder="Search" aria-label="Filter rows"><strong>${affiliate?'Affiliate Admin 1':'Ben Dough Juan'}</strong></div><div class="vmain"><div class="rail"><div class="modes"><a href="#sun/13" class="${affiliate?'':'chosen'}">Vendor</a><a href="#sun/14" class="${affiliate?'chosen':''}">Affiliate</a></div>${group(links,([i,t])=>`<a href="#sun/${i}" ${i===id?'aria-current="page"':''}>${t}</a>`)}</div><div class="vbody"><h3>${title}</h3>${body}</div></div></div>`
}
Object.assign(pages.sun,{Shipping:()=>stepsSC(0),Payment:()=>stepsSC(1),Review:()=>stepsSC(2),Orders:()=>adminScreen(12),Analytics:()=>adminScreen(13),Earnings:()=>adminScreen(14),Performance:()=>adminScreen(15)})


