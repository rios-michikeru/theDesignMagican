const $=s=>document.querySelector(s),main=$('main')
const tabs={home:'Home',games:'Games Design',illustrations:'Illustrations',banners:'Graphic Design',websites:'Website Design',ai:'Generative AI'}
const projects=[
 ['staff','Staff of Moses','gold','A closer look at the Royal Staff, from the sculpted crown to the people behind it.'],
 ['kanga',"Kanga’s Studios",'parts/land','A hand-drawn home for a family of Australian game characters.'],
 ['ann',"Ann’s Medicinal",'leaf','A botanical storefront for oils and extracts.'],
 ['sun','Sun Crew','parts/item3','Explore a solar storefront, follow an order through checkout or step into the vendor dashboard.']]
const pic=(src,alt='')=>'<img src="assets/'+src+'.webp" alt="'+alt+'">'
$('nav').innerHTML=Object.entries(tabs).map(([id,title])=>`<a href="#${id}">${title}</a>`).join('')
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && document.body.classList.contains('open')){$('#toggle').click();$('#toggle').focus()}
})
$('#toggle').onclick=()=>$('#toggle').setAttribute('aria-expanded',document.body.classList.toggle('open'))
function categorySlides(id){
 const covers={
  games:['app-35','bopping','truck','gremlin','pops'],
  illustrations:['sketch','jasper'],
  banners:['fluent','affiliate','gx-yt0-2','gx-g5-3-4','gx-d8-11','anns-label','booklet','gx-g3-0-3'],
  ai:['calm','ai-wand-3','ai-iconsAI-1']
 }
 if(id==='games')return gameGroups.map(([key,name,items],i)=>[key,name,covers.games[i],items.length+' designs'])
 return shelves[id].map(([name,entries],i)=>{
  const files=entries.flatMap(e=>e[2].split(' '))
  const cover=covers[id][i]
  const target=entries.length===1?entries[0][0]:null
  const description=id==='illustrations'
   ? (cover==='sketch'?'The Mermaid · From a child’s sketch to a full-color illustration':'Jasper · Digital painting')
   : entries.length===1?'Before and after · '+files.length+' comparisons':
   entries.slice(0,3).map(e=>e[1]).join(' · ')+(entries.length>3?' and more':'')
  return [target,name,files.includes(cover)?cover:files[0],description]
 })
}
let slides,order
let current=1,hero,route,reduce=matchMedia('(prefers-reduced-motion: reduce)'),paused=reduce.matches,frame,elapsed=0,prev=0
const artwork=['parts/chop7','parts/land','stage/anns-cbd','stage/suncrew-icon']
function composition(i){
 const layer=(src,cls)=>`<div class="depth ${cls}">${pic(src)}</div>`
 const rays=`<svg class="rays" viewBox="-500 -500 1000 1000" aria-hidden="true">${Array.from({length:98},(_,n)=>`<path transform="rotate(${n*360/98})" d="M-1 ${-85-n%7*12} L0 -490 L${n%3?4:12} ${-200-n%4*55}Z"/>`).join('')}</svg>`
 const forms=[
 `<div class="depth backdrop"></div><div class="orbit">${rays}</div><div class="depth crownFace"></div>`,
 `<div class="depth backdrop"></div><div class="sunburst">${rays}</div>${layer('stage/kanga35','gum')}${layer('stage/kanga36','roo')}${layer('parts/kanga24','emu')}`,
 `<div class="depth backdrop"></div><div class="orbit">${rays}</div>${layer('parts/ann73','oil')}`,
 `<div class="depth backdrop"></div>`
 ]
 const src='portfolio/'+slides[i][2]
 const artScene=`<div class="art-haze">${pic(src)}</div><div class="orbit">${rays}</div>${layer(src,'art-focus')}`
 return `<div class="composition ${route==='websites'?'feature'+i:'art-scene'}"><div class="zoom">${route==='websites'?forms[i]:artScene}</div><div class="shade"></div><div class="sparks">${Array.from({length:36},(_,j)=>`<i style="left:${(j*63.75)%100}%;top:${(j*j*7.43)%100}%;--j:${j};width:${2+j%4}px"></i>`).join('')}</div></div>`
}
function stepSlide(delta){
 show(order[(order.indexOf(current)+delta+order.length)%order.length])
}
function show(i){
 if(!hero)return
 current=(i+slides.length)%slides.length;elapsed=0
 const [slug,name,,caption]=slides[current]
 const id=route==='websites'?slug:slug?route+'/'+slug:'section-'+current
 hero.dataset.project=id
 const stage=$('#scene')
 stage.querySelectorAll('.composition').forEach(el=>{el.classList.add('out');setTimeout(()=>el.remove(),900)})
 stage.insertAdjacentHTML('beforeend',composition(current))
 $('#copy').innerHTML=`<div class="headline"><h1>${name}</h1><p>${caption}</p><a class="cta" href="#${id}"><svg viewBox="0 0 28 18" aria-hidden="true"><path d="M1 9Q14 -7 27 9Q14 25 1 9Z"/><circle cx="14" cy="9" r="4"/></svg>${route==='websites'?'Try the demo':'View collection'}</a></div>`
 if(!slug)$('#copy .cta').onclick=e=>{
  e.preventDefault()
  const section=document.getElementById(id)
  section.focus({preventScroll:true})
  section.scrollIntoView({behavior:reduce.matches?'instant':'smooth'})
 }
 document.querySelectorAll('.thumb').forEach((e,j)=>e.setAttribute('aria-pressed',order[j]===current))
 const activeThumb=hero.querySelector('.thumb[aria-pressed=true]')
 const rail=activeThumb.parentElement
 if(rail.scrollHeight>rail.clientHeight)rail.scrollTop=activeThumb.offsetTop-(rail.clientHeight-activeThumb.offsetHeight)/2
 $('#count').textContent='0'+(order.indexOf(current)+1)
 hero.style.setProperty('--progress','0')
}
const services=[
 ['Websites & landing pages','I design storefronts, landing pages and sales funnels, from the first product view through shipping, payment and the order receipt.'],
 ['Mobile app UI','I map out screens for iOS and Android, design controls for different screen sizes and create launch graphics for the app stores.'],
 ['Game art & illustration','I draw characters and backgrounds, build sprite sheets for animation and design the menus players use between levels. I also illustrate books.'],
 ['Branding, print & promotion','I design logos, print artwork and campaign graphics, including YouTube thumbnails, channel covers and product images for online shops.']
]
const gameGroups=[
 ["icons", "App Icons", [["mates-icon-0", "Dancin’ Mates", "App icon"], ["mates-icon-1", "Boppin’ Mates", "App icon"], ["mates-icon-2", "Hoppin’ Mates", "App icon"], ["mates-icon-3", "Clean Up Mates", "App icon"], ["mates-icon-4", "Droppin’ Mates", "App icon"], ["mates-icon-5", "Hidden Mates", "App icon"], ["mates-icon-6", "Jiggy Mates", "App icon"], ["mates-icon-7", "Jumpin’ Mates", "App icon"], ["mates-icon-8", "Laughin’ Mates", "App icon"], ["mates-icon-9", "Matchin’ Mates", "App icon"], ["mates-icon-10", "Snappin’ Mates", "App icon"], ["mates-icon-11", "Speedy Mates", "App icon"], ["mates-icon-12", "Poppin’ Mates", "App icon"], ["icon1", "Kangaroo", "Game icon"], ["icon2", "Cockatoo", "Game icon"], ["icon3", "Echidna", "Game icon"], ["icon4", "Aussie Mates 2", "Game icon"], ["app-87", "Farty Pops", "App icon"], ["app-90", "Spot the Difference", "App icon"], ["app-97", "Kookaburra", "App icon"], ["app-17", "Can Knockdown", "App icon"], ["app-21", "Counting Toys", "App icon"], ["app-47", "Gremlin Poppers", "App icon"], ["app-52", "Monster Truck", "App icon"], ["app-56", "Basket Slam", "App icon"], ["app-65", "Gem Burst", "App icon"], ["app-35", "Blackjack", "App icon"]]],
 ["menus", "Main Menus", [["dancing", "Dancin’ Mates", "Main menu"], ["bopping", "Boppin’ Mates", "Main menu"], ["hopping", "Hoppin’ Mates", "Main menu"], ["mates-3", "Clean Up Mates", "Main menu"], ["mates-4", "Droppin’ Mates", "Main menu"], ["mates-5", "Hidden Mates", "Main menu"], ["mates-6", "Jiggy Mates", "Main menu"], ["mates-7", "Jumpin’ Mates", "Main menu"], ["mates-8", "Laughin’ Mates", "Main menu"], ["mates-9", "Matchin’ Mates", "Main menu"], ["mates-10", "Snappin’ Mates", "Main menu"], ["mates-11", "Speedy Mates", "Main menu"], ["aussie-one", "Aussie Mates", "Main menu"], ["aussie", "Aussie Mates 2", "Animated menu"], ["color-aussie", "Color Me Aussie", "Main menu"], ["stone-crows", "Stone the Crows", "Main menu"], ["pops-menu", "Farty Pops", "Animated menu"], ["stick", "Fart Wars", "Game menu"], ["rocking", "Ripper Rocker", "Game menu"], ["counting", "Counting Toys", "Main menu"], ["casino-main", "Casino Games", "Main menu"]]],
 ["screens", "Game Screens", [["poppin-level", "Poppin’ Mates", "Level selection"], ["counting-play", "Counting Toys", "Gameplay"], ["counting-write", "Counting Toys", "Number tracing"], ["difficulty", "Matching game", "Difficulty selection"], ["match-play", "Matching game", "Gameplay"], ["matched", "Matching game", "Match feedback"], ["truck", "Monster truck", "Loading screen"], ["garage", "Monster truck", "Vehicle selection"], ["gems", "Gem Smash", "Tutorial"], ["basket-home", "Basket Slam", "Main menu"], ["court", "Basket Slam", "Gameplay"], ["sprites", "Basket Slam", "Animation sprites"]]],
 ["mobile", "Portrait Games", [["bowling", "Bowling Mates", "Main menu"], ["spot", "Spot the Difference", "Main menu"], ["can-home", "Can Knockdown", "Main menu"], ["can-level", "Can Knockdown", "Level selection"], ["gremlin", "Gremlin Poppers", "Main menu"], ["play", "Gremlin Poppers", "Gameplay"]]],
 ["promos", "Game Promotions", [["pops", "Farty Pops", "Launch banner"], ["scooter", "Farty Pops", "Facebook ad"], ["bird", "Kookaburras", "Social banner"], ["koala", "Koalas", "Social banner"], ["emu", "Emus", "Social banner"]]]
]
const collections={
 games:gameGroups.flatMap(group=>group[2]),
 illustrations:[
 ['sb-eye','The Eye Patch Club','Front cover'],['sb-amazon','The Eye Patch Club','Full cover spread'],['sb-mock2','The Eye Patch Club','Book mockup'],
 ['sb-sea','Stranded: Lost at Sea','Full cover spread'],['sb-sea1','Chapter 1','Interior illustration'],['sb-sea7','Chapter 7','Interior illustration'],['sb-sea12','Chapter 12','Interior illustration'],
 ['sb-raceold','The Race to Paradise','Cover design'],['sb-race10','Chapter 10','Interior illustration'],['sb-race16','Chapter 16','Interior illustration'],
 ['sb-deluxe','Shark Tooth','Deluxe edition'],['sb-coloring','Shark Tooth','Coloring book'],
["sketch", "Underwater Castle", "Sketch & finished page", "From your kid’s sketch to a full-color book illustration"], ["book2", "On the Court", "Sketch & finished page"], ["book3", "The Mirror", "Sketch & finished cover"], ["shark","Shark Tooth","Standard edition"], ["shark-pair-41", "Castle on the Hill", "Shark Tooth", "Shark Tooth"], ["shark-pair-42", "Into the Ocean", "Shark Tooth", ""], ["shark-pair-43", "Underwater Conversation", "Shark Tooth", ""], ["shark-pair-44", "At the Castle", "Shark Tooth", ""], ["shark-pair-45", "The Talking Castle", "Shark Tooth", ""], ["shark-pair-46", "Underwater Rescue", "Shark Tooth", ""], ["shark-pair-47", "The Getaway", "Shark Tooth", ""],['portrait','Cosplay Lovers','Digital painting','Character illustrations'],['new-year','Happy New Year','Digital painting'],['jasper','Jasper','Digital painting'],['sora','Sora','Character illustration'],['tei','Character in yellow','Character illustration'],['coast','Twelve Apostles','Landscape','Landscapes'],
  ["cradle", "Cradle Mountain", "Landscape"], ["sydney", "Sydney Harbour", "Cityscape"], ["oval", "Adelaide Oval", "Stadium illustration"], ["beach", "Bathing boxes", "Coastal illustration"]],
 banners:[
  [
    "rusty",
    "You’re allowed to be rusty",
    "Motivational post",
    "LinkedIn posts"
  ],
  [
    "fluent",
    "Start before you feel fluent",
    "Motivational post",
    ""
  ],
  [
    "descenders",
    "Watch the descenders",
    "Typography lesson",
    ""
  ],
  [
    "lists",
    "Where does the list continue?",
    "Interface design lesson",
    ""
  ],
  [
    "inner-circle",
    "Qi Life Inner Circle",
    "Facebook cover",
    "Campaign banners"
  ],
  [
    "affiliate",
    "Qi Life Affiliates",
    "Facebook cover",
    ""
  ],
  [
    "tboost",
    "Tboost.AI",
    "Quantum Energy",
    "Logos"
  ],
  [
    "crew-mark",
    "Sun Crew",
    "Brand identity",
    ""
  ],
  [
    "qilixir",
    "Qilixir",
    "Tincture label mockup",
    "Packaging & print"
  ],
  [
    "blueprint",
    "30-Day Frequency Blueprint",
    "Guide cover",
    ""
  ],
  [
    "wrap",
    "Qilixir",
    "Packaging views",
    ""
  ],
  [
    "practitioners",
    "Qi Life",
    "Print banner",
    ""
  ],
  [
    "booklet",
    "Quick Start Guide",
    "Booklet mockup",
    "Print & product mockups"
  ],
  [
    "print",
    "Inside the brochure",
    "Print mockup"
  ],
  [
    "anns-label",
    "Ann’s Medicinals",
    "Label design"
  ],
  [
    "cbd",
    "Ann’s Medicinals",
    "Product photograph"
  ],
  [
    "emf",
    "EMF card",
    "Product mockup"
  ],
  [
    "gx-ln2",
    "A shorter reach for Send",
    "Interface design lesson"
  ],
  [
    "gx-ln16",
    "Which trend should stand out?",
    "Interface design lesson"
  ],
  [
    "gx-ln1",
    "Lunch at my desk",
    "LinkedIn post"
  ],
  [
    "gx-ln3",
    "Work that never shipped",
    "LinkedIn post"
  ],
  [
    "gx-ln6",
    "Feedback",
    "LinkedIn post"
  ],
  [
    "gx-ln7",
    "Quiet old bets",
    "LinkedIn post"
  ],
  [
    "gx-ln8",
    "After the meeting",
    "LinkedIn post"
  ],
  [
    "gx-ln10",
    "Asking for help",
    "LinkedIn post"
  ],
  [
    "gx-ln12",
    "Changing your mind",
    "LinkedIn post"
  ],
  [
    "gx-ln13",
    "Outgrowing your best work",
    "LinkedIn post"
  ],
  [
    "gx-ln14",
    "The new headline",
    "LinkedIn post"
  ],
  [
    "gx-ln15",
    "Leaving the team",
    "LinkedIn post"
  ],
  [
    "gx-ln18",
    "Trusting your judgment",
    "LinkedIn post"
  ],
  [
    "gx-ln20",
    "Promotion",
    "LinkedIn post"
  ],
  [
    "gx-ln5",
    "Which draft comes first?",
    "LinkedIn poll"
  ],
  [
    "gx-ln11",
    "Project delays",
    "LinkedIn poll"
  ],
  [
    "gx-ln17",
    "Rush jobs",
    "LinkedIn poll"
  ],
  [
    "gx-g11-0-2",
    "Giveaway winner",
    "Facebook post"
  ],
  [
    "gx-d2-7",
    "Mental Health Made Easy",
    "Display ad"
  ],
  [
    "gx-d2-1",
    "Black Friday",
    "Display ad"
  ],
  [
    "gx-d2-2",
    "Skin care",
    "Display ad"
  ],
  [
    "gx-d2-3",
    "Hair care",
    "Display ad"
  ],
  [
    "gx-d2-6",
    "Choose Your Mood",
    "Display ad"
  ],
  [
    "gx-d2-0",
    "Wellness business",
    "Display ad"
  ],
  [
    "gx-d2-5",
    "AI income campaign",
    "Display ad"
  ],
  [
    "gx-d2-4",
    "Quantum Healing",
    "Display ad"
  ],
  [
    "gx-g11-0-4",
    "Prosperity Alchemist",
    "Facebook banner"
  ],
  [
    "gx-g11-0-3",
    "Webinar",
    "Facebook banner"
  ],
  [
    "gx-d7-1",
    "Lions Only",
    "Profile banner"
  ],
  [
    "gx-d7-0",
    "Jermall Charlo",
    "Card design"
  ],
  [
    "gx-g5-2-0",
    "Shop now, pay later",
    "Email banner"
  ],
  [
    "gx-g5-2-1",
    "Discover the legend",
    "Email banner"
  ],
  [
    "gx-g12-3-2",
    "Royal Staff of Moses",
    "Guide cover"
  ],
  [
    "gx-g5-4-0",
    "Mobile dashboard",
    "Store listing"
  ],
  [
    "gx-g5-4-1",
    "Android screens",
    "Store listing"
  ],
  [
    "gx-g5-4-2",
    "Qi Coil for iPhone X",
    "Store listing"
  ],
  [
    "gx-g5-4-3",
    "Qi Coil for iPhone 6 Plus",
    "Store listing"
  ],
  [
    "gx-g5-4-4",
    "Game promotion",
    "Store listing"
  ],
  [
    "gx-g5-4-5",
    "GarageBand",
    "Store listing"
  ],
  [
    "gx-yt0-2",
    "Frequency healing",
    "Video thumbnail"
  ],
  [
    "gx-yt0-0",
    "ADHD & autism",
    "Video thumbnail"
  ],
  [
    "gx-yt0-1",
    "Qi Life courses",
    "Video thumbnail"
  ],
  [
    "gx-yt0-3",
    "Overcoming fear",
    "Video thumbnail"
  ],
  [
    "gx-yt0-4",
    "Social media",
    "Video thumbnail"
  ],
  [
    "gx-yt0-5",
    "Deep healing frequencies",
    "Video thumbnail"
  ],
  [
    "gx-yt1-0",
    "Emotional energy",
    "Video thumbnail"
  ],
  [
    "gx-yt1-1",
    "Physical energy",
    "Video thumbnail"
  ],
  [
    "gx-yt1-2",
    "Abundance & manifestation",
    "Video thumbnail"
  ],
  [
    "gx-yt1-3",
    "Sound of the Sun",
    "Video thumbnail"
  ],
  [
    "gx-yt2-0",
    "Praying Mantis Kung Fu",
    "Video thumbnail"
  ],
  [
    "gx-yt2-1",
    "Wing Chun techniques",
    "Video thumbnail"
  ],
  [
    "gx-yt2-2",
    "Street fights",
    "Video thumbnail"
  ],
  [
    "gx-yt2-3",
    "Wooden dummy training",
    "Video thumbnail"
  ],
  [
    "gx-yt2-4",
    "Wing Chun workout",
    "Video thumbnail"
  ],
  [
    "gx-yt2-5",
    "Punching technique",
    "Video thumbnail"
  ],
  [
    "gx-yt2-6",
    "Top ten techniques",
    "Video thumbnail"
  ],
  [
    "gx-g11-1x0-3",
    "David Wong",
    "Channel banner"
  ],
  [
    "gx-g11-1x1-2",
    "Biohazard",
    "Video thumbnail"
  ],
  [
    "gx-g11-1x1-1",
    "Exit",
    "Channel banner"
  ],
  [
    "gx-g11-1x1-0",
    "Escape Room CA",
    "End screen"
  ],
  [
    "gx-g5-3-4",
    "Qi Life newsletters · 1",
    "Email design"
  ],
  [
    "gx-g5-3-5",
    "Qi Life newsletters · 2",
    "Email design"
  ],
  [
    "gx-g5-3-3",
    "Qi Life newsletters · 3",
    "Email design"
  ],
  [
    "gx-g5-3-2",
    "Qi Life newsletters · 4",
    "Email design"
  ],
  [
    "gx-g5-3-1",
    "Qi Life newsletters · 5",
    "Email design"
  ],
  [
    "gx-g5-3-0",
    "Qi Life newsletters · 6",
    "Email design"
  ],
  [
    "gx-g5-3-8",
    "Holiday promotions · 1",
    "Email design"
  ],
  [
    "gx-g5-3-7",
    "Holiday promotions · 2",
    "Email design"
  ],
  [
    "gx-g5-3-6",
    "Holiday promotions · 3",
    "Email design"
  ],
  [
    "gx-g5-3-10",
    "Holiday promotions · 4",
    "Email design"
  ],
  [
    "gx-g5-3-9",
    "Holiday promotions · 5",
    "Email design"
  ],
  [
    "gx-g5-3-16",
    "Holiday promotions · 6",
    "Email design"
  ],
  [
    "gx-g5-3-12",
    "Events & offers · 1",
    "Email design"
  ],
  [
    "gx-g5-3-11",
    "Events & offers · 2",
    "Email design"
  ],
  [
    "gx-g5-3-13",
    "Events & offers · 3",
    "Email design"
  ],
  [
    "gx-g5-3-14",
    "Events & offers · 4",
    "Email design"
  ],
  [
    "gx-g5-3-15",
    "Events & offers · 5",
    "Email design"
  ],
  [
    "gx-d8-4",
    "Atrevida Beutik",
    "Logo"
  ],
  [
    "gx-d8-6",
    "Los de Joyas",
    "Logo"
  ],
  [
    "gx-d8-5",
    "Gre8t Escapes",
    "Logo"
  ],
  [
    "gx-d8-7",
    "Epic NFT.io",
    "Logo"
  ],
  [
    "gx-d8-8",
    "Real Estate Brokerage",
    "Logo"
  ],
  [
    "gx-d8-10",
    "MK Art Technology",
    "Logo"
  ],
  [
    "gx-d8-12",
    "Kanga Studios",
    "Studio logo"
  ],
  [
    "gx-d8-11",
    "Nanny Cam Games",
    "Studio logo"
  ],
  [
    "gx-d8-2",
    "Qi Coil",
    "Wordmark"
  ],
  [
    "gx-d8-9",
    "Qi Life",
    "Wordmark"
  ],
  [
    "gx-d8-3",
    "Love Coil",
    "Wordmark"
  ],
  [
    "gx-d8-0",
    "Aligned",
    "Brand identity"
  ],
  [
    "gx-d8-1",
    "Logo variations",
    "Brand identity"
  ],
  [
    "gx-g6-4-0",
    "Geometry",
    "Wellness"
  ],
  [
    "gx-g6-4-1",
    "Meditation",
    "Wellness"
  ],
  [
    "gx-g6-4-2",
    "Flower of life",
    "Wellness"
  ],
  [
    "gx-g6-2-0",
    "Home",
    "Real estate"
  ],
  [
    "gx-g6-2-1",
    "Property",
    "Real estate"
  ],
  [
    "gx-g6-2-2",
    "River",
    "Real estate"
  ],
  [
    "gx-g6-5-0",
    "Peace",
    "App icon"
  ],
  [
    "gx-g6-5-1",
    "Code",
    "App icon"
  ],
  [
    "gx-g6-5-2",
    "Guitar",
    "App icon"
  ],
  [
    "gx-g6-5-3",
    "Education",
    "App icon"
  ],
  [
    "gx-g6-5-4",
    "Shopping",
    "App icon"
  ],
  [
    "gx-g6-1-0",
    "Monogram",
    "App icon"
  ],
  [
    "gx-g12-0-0",
    "Hemp oil · 30,000 mg",
    "Label design"
  ],
  [
    "gx-g4-1-7",
    "Black T-shirt",
    "Apparel mockup"
  ],
  [
    "gx-g4-1-8",
    "White T-shirt",
    "Apparel mockup"
  ],
  [
    "gx-g4-1-5",
    "White cap",
    "Apparel mockup"
  ],
  [
    "gx-g4-1-6",
    "Black cap",
    "Apparel mockup"
  ],
  [
    "gx-g4-1-14",
    "Ceramic mug",
    "Product mockup"
  ],
  [
    "gx-g4-1-15",
    "Coffee break",
    "Product mockup"
  ],
  [
    "gx-g4-1-10",
    "Table setting",
    "Product mockup"
  ],
  [
    "gx-g4-1-11",
    "Framed artwork",
    "Product mockup"
  ],
  [
    "gx-g4-1-12",
    "Stone",
    "Product mockup"
  ],
  [
    "gx-g4-1-13",
    "Desktop",
    "Product mockup"
  ],
  [
    "gx-g4-1-9",
    "Wood grain",
    "Product mockup"
  ],
  [
    "gx-g4-1-1",
    "Mug design",
    "Product mockup"
  ],
  [
    "gx-g4-1-3",
    "Silver and gold",
    "Product mockup"
  ],
  [
    "gx-g4-1-0",
    "Qi Coil",
    "Product mockup"
  ],
  [
    "gx-g4-1-4",
    "Bottles",
    "Product mockup"
  ],
  [
    "gx-g5-0-0",
    "The Frequency Awakening",
    "Guide cover"
  ],
  [
    "gx-g5-0-2",
    "The Gentle Pet Wellness Guide",
    "Guide cover"
  ],
  [
    "gx-g12-3-1",
    "The Alchemy of Qi",
    "Cover design"
  ],
  [
    "gx-g12-2-1",
    "Product range",
    "Brochure layout"
  ],
  [
    "gx-g12-2-0",
    "Inside spread",
    "Brochure layout"
  ],
  [
    "gx-g12-8-1",
    "Brochure panels",
    "Trifold"
  ],
  [
    "gx-g12-6-0",
    "QiEnergy.AI",
    "Print design"
  ],
  [
    "gx-g12-6-1",
    "Qi Coil offer",
    "Print design"
  ],
  [
    "gx-g12-6-2",
    "Health quiz",
    "Print design"
  ],
  [
    "gx-g12-6-5",
    "Distributor postcard",
    "Print design"
  ],
  [
    "gx-g12-7-3",
    "Aura Coil",
    "Guide layout"
  ],
  [
    "gx-g12-7-4",
    "Qi Coil placement",
    "Guide layout"
  ],
  [
    "gx-g12-7-1",
    "Red Light Might",
    "Guide layout"
  ],
  [
    "gx-g12-7-0",
    "Wellness business",
    "Guide layout"
  ],
  [
    "gx-g12-7-2",
    "Qi Coil Mini",
    "Guide layout"
  ],
  [
    "gx-g3-0-3",
    "Bridal portrait",
    "Image enhancement"
  ],
  [
    "gx-g3-0-0",
    "Pets",
    "Image enhancement"
  ],
  [
    "gx-g3-0-1",
    "Coastal portrait",
    "Image enhancement"
  ],
  [
    "gx-g3-0-2",
    "Studio portrait",
    "Image enhancement"
  ],
  [
    "touchup-mandala-1",
    "Mandala in hand",
    "Product retouching"
  ],
  [
    "touchup-mandala-2",
    "Mandala on display",
    "Product retouching"
  ]
],
 ai:[
 ["calm", "Calm", "Concept cover"],
 ["clarity", "Clarity · Reflection", "Concept cover"],
 ["serenity", "Serenity", "Concept cover"],
 ["mat", "PEMF mat", "Product visualization"],
 ["coil", "Qi Coil", "Lifestyle concept"],
 ["ai-new4-0", "BPC-157 Peptides", "Health concept cover"],
 ["ai-new4-1", "Piracetam / Oxiracetam", "Health concept cover"],
 ["ai-new4-2", "Creatine", "Health concept cover"],
 ["ai-new4-3", "Follistatin", "Health concept cover"],
 ["ai-new4-4", "Ashwagandha", "Health concept cover"],
 ["ai-new5-0", "Vitality", "Surreal concept cover"],
 ["ai-new5-1", "Skin Care", "Surreal concept cover"],
 ["ai-new5-3", "Libido", "Surreal concept cover"],
 ["ai-new5-4", "Clarity · Portal", "Surreal concept cover"],
 ["ai-wand-0", "The complete kit", "QiWand"],
 ["ai-wand-1", "QiWand and Qi Coil", "QiWand"],
 ["ai-wand-2", "Forehead close-up", "QiWand"],
 ["ai-wand-3", "Star pattern", "QiWand"],
 ["ai-wand-4", "Red light detail", "QiWand"],
 ["ai-wand-5", "Morning light", "QiWand"],
 ["ai-wand-6", "Portrait in profile", "QiWand"],
 ["ai-wand-7", "On the vanity", "QiWand"],
 ["ai-wand-8", "Morning ritual", "QiWand"],
 ["ai-wand-9", "Changing the tip", "QiWand"],
 ["ai-wand-10", "Crystal detail", "QiWand"],
 ["ai-wand-11", "Illuminated tip", "QiWand"],
 ["ai-wand-12", "Travel case", "QiWand"],
 ["ai-new3-1", "Reading at home", "Qi Coil"],
 ["ai-new3-2", "Home studio", "Qi Coil"],
 ["ai-new3-3", "By the window", "Qi Coil"],
 ["ai-new3-4", "A quiet moment", "Qi Coil"],
 ["ai-new3-5", "Living room", "Qi Coil"],
 ["ai-new3-6", "Family reading time", "Qi Coil"],
 ["ai-new3-7", "Bedside", "Qi Coil"],
 ["ai-new3-8", "A companion at home", "Qi Coil"],
 ["ai-new3-9", "Afternoon light", "Qi Coil"],
 ["ai-new3-10", "Home office", "Qi Coil"],
 ["ai-new1-1", "Studio presenter", "Talking avatar"],
 ["ai-new2-1", "Seated stretch", "PEMF mat"],
 ["ai-iconsAI-0", "Prism", "Frequency app icon"],
 ["ai-iconsAI-1", "Lotus", "Frequency app icon"],
 ["ebook-ai", "The Calm Brain", "Ebook cover"]]
}
const shelves={
 illustrations:[
  ['SuperKids Books',[
   ['eye-patch','The Eye Patch Club','sb-eye sb-amazon sb-mock2'],
   ['stranded','Stranded: Lost at Sea','sb-sea sb-sea1 sb-sea7 sb-sea12'],
   ['race','The Race to Paradise','sb-raceold sb-race10 sb-race16'],
   ['mirror','The Mirror','book3'],
   ['shark','Shark Tooth','shark sb-deluxe sb-coloring shark-pair-41 shark-pair-42 shark-pair-43 shark-pair-44 shark-pair-45 shark-pair-46 shark-pair-47'],['mermaid','The Mermaid','sketch'],['cats','The Cats','book2']]],
  ['Characters & places',[
   ['portraits','Digital paintings & character illustrations','portrait new-year jasper sora tei'],['australia','Australian landscapes','cradle coast sydney oval beach']]]],
 games:[
  ['Game series',[
   ['mates','Aussie Mates','aussie-one aussie icon4 dancing mates-icon-0 bopping mates-icon-1 hopping mates-icon-2 '+Array.from({length:9},(_,i)=>'mates-'+(i+3)+' mates-icon-'+(i+3)).join(' ')+' poppin-level mates-icon-12'],
   ['farty','Farty Pops','pops-menu app-87 stick rocking pops scooter'],
   ['aussie-games','Australian animal games','stone-crows bowling color-aussie spot app-90 icon1 icon2 icon3 app-97']]],
  ['Learning & puzzles',[
   ['counting-toys','Counting Toys','counting app-21 counting-play counting-write'],
   ['match','Matching game','match-play difficulty matched'],
   ['gremlin-poppers','Gremlin Poppers','gremlin play app-47']]],
  ['Arcade & tabletop',[
   ['basket','Basket Slam','court basket-home app-56 sprites'],['monster','Monster Truck','truck garage app-52'],
   ['knockdown','Can Knockdown','can-home can-level app-17'],['casino','Casino games','casino-main app-35'],
   ['gem','Gem puzzles','gems app-65']]],
  ['Social campaigns',[['wildlife','Wildlife promotions','bird koala emu']]]],
 banners:[
  [
    "LinkedIn",
    [
      [
        "lessons",
        "Interface design lessons",
        "descenders lists gx-ln2 gx-ln16"
      ],
      [
        "quotes",
        "Motivational posts",
        "rusty fluent gx-ln1 gx-ln3 gx-ln6 gx-ln7 gx-ln8 gx-ln10 gx-ln12 gx-ln13 gx-ln14 gx-ln15 gx-ln18 gx-ln20"
      ],
      [
        "polls",
        "Design polls",
        "gx-ln5 gx-ln11 gx-ln17"
      ]
    ]
  ],
  [
    "Campaigns & advertising",
    [
      [
        "qi-life",
        "Qi Life campaigns",
        "affiliate inner-circle practitioners gx-g11-0-2"
      ],
      [
        "ads",
        "Qi Coil & Qi Life ads",
        "gx-d2-7 gx-d2-1 gx-d2-2 gx-d2-3 gx-d2-6 gx-d2-0 gx-d2-5 gx-d2-4"
      ],
      [
        "prosperity",
        "Prosperity Alchemist",
        "gx-g11-0-4 gx-g11-0-3"
      ],
      [
        "charlo",
        "Jermall Charlo",
        "gx-d7-1 gx-d7-0"
      ],
      [
        "staff",
        "Staff of Moses",
        "gx-g5-2-0 gx-g5-2-1 gx-g12-3-2"
      ],
      [
        "app-store",
        "App store graphics",
        "gx-g5-4-0 gx-g5-4-1 gx-g5-4-2 gx-g5-4-3 gx-g5-4-4 gx-g5-4-5"
      ]
    ]
  ],
  [
    "YouTube",
    [
      [
        "webinars",
        "David Wong · Webinars",
        "gx-yt0-2 gx-yt0-0 gx-yt0-1 gx-yt0-3 gx-yt0-4 gx-yt0-5"
      ],
      [
        "wellness",
        "David Wong · Wellness Frequencies",
        "gx-yt1-0 gx-yt1-1 gx-yt1-2 gx-yt1-3"
      ],
      [
        "martial",
        "David Wong · Martial arts",
        "gx-yt2-0 gx-yt2-1 gx-yt2-2 gx-yt2-3 gx-yt2-4 gx-yt2-5 gx-yt2-6 gx-g11-1x0-3"
      ],
      [
        "escape",
        "Escape Room CA",
        "gx-g11-1x1-2 gx-g11-1x1-1 gx-g11-1x1-0"
      ]
    ]
  ],
  [
    "Email design",
    [
      [
        "life-mail",
        "Qi Life newsletters",
        "gx-g5-3-4 gx-g5-3-5 gx-g5-3-3 gx-g5-3-2 gx-g5-3-1 gx-g5-3-0"
      ],
      [
        "holiday",
        "Holiday promotions",
        "gx-g5-3-8 gx-g5-3-7 gx-g5-3-6 gx-g5-3-10 gx-g5-3-9 gx-g5-3-16"
      ],
      [
        "events",
        "Events & offers",
        "gx-g5-3-12 gx-g5-3-11 gx-g5-3-13 gx-g5-3-14 gx-g5-3-15"
      ]
    ]
  ],
  [
    "Brand identity",
    [
      [
        "logos",
        "Logo design",
        "crew-mark tboost gx-d8-4 gx-d8-6 gx-d8-5 gx-d8-7 gx-d8-8 gx-d8-10"
      ],
      [
        "studio",
        "Kanga Studios",
        "gx-d8-12 gx-d8-11"
      ],
      [
        "marks",
        "Qi Life & Qi Coil",
        "gx-d8-2 gx-d8-9 gx-d8-3"
      ],
      [
        "aligned",
        "Aligned",
        "gx-d8-0 gx-d8-1"
      ],
      [
        "mobile",
        "App icons",
        "gx-g6-4-0 gx-g6-4-1 gx-g6-4-2 gx-g6-2-0 gx-g6-2-1 gx-g6-2-2 gx-g6-5-0 gx-g6-5-1 gx-g6-5-2 gx-g6-5-3 gx-g6-5-4 gx-g6-1-0"
      ]
    ]
  ],
  [
    "Packaging & product mockups",
    [
      [
        "medicinals",
        "Ann’s Medicinals",
        "anns-label cbd"
      ],
      [
        "hemp",
        "Hemp oil label",
        "gx-g12-0-0"
      ],
      [
        "qilixir-label",
        "Qilixir",
        "qilixir wrap"
      ],
      [
        "card",
        "EMF card",
        "emf"
      ],
      [
        "apparel",
        "Qi Coil apparel",
        "gx-g4-1-7 gx-g4-1-8 gx-g4-1-5 gx-g4-1-6"
      ],
      [
        "mandala",
        "Mandala merchandise",
        "gx-g4-1-14 gx-g4-1-15 gx-g4-1-10 gx-g4-1-11 gx-g4-1-12 gx-g4-1-13 gx-g4-1-9"
      ],
      [
        "products",
        "Product presentations",
        "gx-g4-1-1 gx-g4-1-3 gx-g4-1-0 gx-g4-1-4"
      ]
    ]
  ],
  [
    "Print design",
    [
      [
        "guides",
        "Guides & brochures",
        "booklet print blueprint gx-g5-0-0 gx-g5-0-2 gx-g12-3-1"
      ],
      [
        "brochures",
        "Qi Coil brochures",
        "gx-g12-2-1 gx-g12-2-0 gx-g12-8-1"
      ],
      [
        "postcards",
        "Postcards & handouts",
        "gx-g12-6-0 gx-g12-6-1 gx-g12-6-2 gx-g12-6-5"
      ],
      [
        "diagrams",
        "Instructions & diagrams",
        "gx-g12-7-3 gx-g12-7-4 gx-g12-7-1 gx-g12-7-0 gx-g12-7-2"
      ]
    ]
  ],
  [
    "Photo editing",
    [
      [
        "retouch",
        "Image Touch-Ups",
        "gx-g3-0-3 gx-g3-0-1 gx-g3-0-2 gx-g3-0-0 touchup-mandala-1 touchup-mandala-2"
      ]
    ]
  ]
],
 ai:[
  ['Concept covers',[
   ['surreal','Surreal concepts','calm ai-new5-0 clarity ai-new5-1 serenity ai-new5-4 ai-new5-3'],
   ['health','Health & performance','ai-new4-2 ai-new4-0 ai-new4-1 ai-new4-3 ai-new4-4']]],
  ['Product visualizations',[
   ['qi-wand','QiWand','ai-wand-3 ai-wand-0 ai-wand-11 ai-wand-1 ai-wand-7 ai-wand-2 ai-wand-9 ai-wand-10 ai-wand-4 ai-wand-5 ai-wand-6 ai-wand-8 ai-wand-12'],
   ['qi-coil','Qi Coil','ai-new3-4 coil ai-new3-1 ai-new3-10 ai-new3-2 ai-new3-3 ai-new3-5 ai-new3-6 ai-new3-7 ai-new3-8 ai-new3-9'],
   ['pemf','PEMF mat','mat ai-new2-1']]],
  ['Digital design',[
   ['icons','Frequency app icons','ai-iconsAI-1 ai-iconsAI-0'],
   ['avatar','Studio presenter','ai-new1-1'],
   ['calm-brain','The Calm Brain','ebook-ai']]]]

}
let viewerItems=[]
function artworkGrid(id){
 const byFile=new Map(collections[id].map(row=>[row[0],row]))
 const sections=shelves[id].map(([label,entries])=>[label,entries.map(([key,title,files])=>[key,title,files.split(' ').map(file=>byFile.get(file))])])
 const key=location.hash.split('/')[1]
 const types=id==='games'?gameGroups:[]
 const selected=[...sections.flatMap(section=>section[1]),...types].find(entry=>entry[0]===key)
 const filter=types.length?`<div class="game-links">${types.map(([k,name,items])=>`<a href="#games/${k}">${name} (${items.length})</a>`).join('')}</div>`:''
 viewerItems=[]
 function preview(item,title,subtitle,href){
  const [file]=item
  const montage=href&&({calm:['calm','ai-new5-0','clarity'],'ai-new4-2':['ai-new4-2','ai-new4-0','ai-new4-4'],bird:['bird','koala','emu']})[file]
  const open=href?`a href="${href}"`:`button onclick="inspectArt(${viewerItems.push(item)-1})"`
  return `<${open} class="tile project-cover art-${file}"><figure${montage?' class="montage"':''}>${(montage||[file]).map(n=>pic('portfolio/'+n)).join('')}</figure><span>${title}</span>${subtitle?`<small>${subtitle}</small>`:''}</${href?'a':'button'}>`
 }
 const bookIntro='<p class="book-intro">I redraw children’s own doodles and sketches as full-color digital illustrations, keeping their original ideas and details. I create additional illustrations only on request.</p>'
 const bookCaptions={'eye-patch':'Cover & mockup',stranded:'Cover & chapters',race:'Cover & chapters',mirror:'Sketch & cover',shark:'Three editions & artwork'}
 const overview=()=>sections.map(([label,entries],i)=>`<section class="project-row" id="section-${i}" tabindex="-1"><h3>${label}</h3>
 ${label==='SuperKids Books'?bookIntro:''}
 <div class="shelf cols-${entries.length}">${entries.map(([k,title,items])=>preview(items[0],title,bookCaptions[k]|| (items.length>1?items.length+' pieces ↗':items[0][2]),items.length>1?'#'+id+'/'+k:null)).join('')}</div></section>`).join('')
 const detail=()=>`<div class="shelf detail project-${key} cols-${selected[2].length} ${key==='icons'&&id==='games'?'icon-shelf':''}">${selected[2].map(item=>preview(item,item[1],item[2]===selected[1]||key==='icons'?'':item[2])).join('')}</div>`
 return `<section id="work" class="collection library library-${id}">
 ${selected?`<a class="back-link" href="#${id}">← All ${tabs[id]}</a>`:''}
 <h2>${selected?selected[1]:tabs[id]}</h2>
 ${selected&&id==='illustrations'&&sections.some(([label,entries])=>label==='SuperKids Books'&&entries.includes(selected))?'<p>SuperKids Books</p>'+bookIntro:''}
 ${selected?detail():filter+overview()}</section>
 <dialog class="viewer" aria-label="Artwork viewer"><button class="dismiss" aria-label="Close" onclick="this.parentNode.close()">×</button><img alt=""><div><button aria-label="Previous artwork">←</button><span></span><button aria-label="Next artwork">→</button></div></dialog>`+closing()
}
function inspectArt(index){
 const detail=location.hash.includes('/')
 const list=detail?viewerItems:[viewerItems[index]],v=$('.viewer'),i=detail?(index+list.length)%list.length:0
 const [file,title,type]=list[i]
 const animated=!reduce.matches && ['aussie','pops-menu'].includes(file)
 v.querySelector('img').src='assets/portfolio/'+file+(animated?'.gif':'.webp')
 v.querySelector('img').alt=title+' · '+type
 v.querySelector('span').textContent=title+' · '+type+(list.length>1?'   '+(i+1)+' / '+list.length:'')
 v.querySelectorAll('div button').forEach(b=>b.hidden=list.length===1)
 v.querySelector('div button').onclick=()=>inspectArt(i-1)
 v.querySelector('div button:last-child').onclick=()=>inspectArt(i+1)
 v.onkeydown=e=>{if(list.length===1)return;if(e.key==='ArrowRight')inspectArt(i+1);if(e.key==='ArrowLeft')inspectArt(i-1)}
 v.onclick=e=>{if(e.target===v)v.close()}
 v.classList.toggle('longform',file.startsWith('gx-g5-3-'))
 if(!v.open)v.showModal()
 v.scrollTop=0
}
function selection(){
 const picks=[['games','portfolio/bopping','Boppin’ Mates'],['illustrations','portfolio/sketch','SuperKids Books'],['banners','portfolio/affiliate','Qi Life Affiliates'],['websites',artwork[0],'Staff of Moses'],['ai','portfolio/ai-wand-3','QiWand']]
 return `<section id="work" class="selection"><h2>Browse by category</h2>
 <div class="grid">${picks.map(([id,file,title])=>{
  const web=id==='websites',branded=web||id==='banners'||id==='games'
  const total=web?projects.length+' sites':shelves[id].reduce((sum,[,groups])=>sum+groups.length,0)+' collections'
  return `<a class="tile pick-${id}${web?' tile0':''}" href="#${id}">
   <figure>${pic(file,branded?title:'')}${web?pic('parts/royal48'):branded?'':'<figcaption>'+title+'</figcaption>'}</figure>
   <span class="category-link">${tabs[id]}<span>${total} <svg width="17" height="17" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 15 15 3M4 3h11v11" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></span></span>
  </a>`
 }).join('')}</div></section>`
}
function landing(){
 main.innerHTML=`<section class="opening">
 <div class="painting">${pic('rio-autumn','Rio Rosa Magpayo among autumn trees')}</div>
 <div class="signature"><h1 aria-label="The Design Magician.">The Design<em><svg aria-hidden="true" viewBox="0.387755102040817 -780.9629629629629 4023.686318972033 1293.6772486772486" fill="currentColor"><path d="M570 -443Q522 -396 473.5 -344.0Q425 -292 382.5 -235.0Q340 -178 304.5 -117.5Q269 -57 247 7Q229 1 218.5 -3.5Q208 -8 202.5 -14.5Q197 -21 197.0 -31.0Q197 -41 201 -57Q220 -143 252.0 -221.5Q284 -300 323.5 -373.5Q363 -447 406.5 -516.5Q450 -586 494 -655Q428 -630 358.0 -586.0Q288 -542 227.0 -485.0Q166 -428 121.0 -361.5Q76 -295 61 -224Q28 -227 11.5 -245.5Q-5 -264 3 -291Q18 -342 48.5 -391.0Q79 -440 119.5 -485.0Q160 -530 208.0 -570.5Q256 -611 306.5 -644.5Q357 -678 407.0 -704.0Q457 -730 502 -746Q518 -749 530.5 -745.0Q543 -741 554 -727Q555 -725 555.5 -724.5Q556 -724 557 -722Q572 -705 580.5 -693.5Q589 -682 590.5 -671.0Q592 -660 587.0 -646.5Q582 -633 571 -614Q537 -552 500.5 -496.0Q464 -440 438 -381Q443 -387 448.5 -392.0Q454 -397 459 -402Q495 -435 531.0 -469.5Q567 -504 603 -536Q622 -552 634.5 -550.5Q647 -549 664 -534Q672 -528 675.5 -519.0Q679 -510 674 -499Q666 -481 659.5 -464.0Q653 -447 645 -430Q628 -387 610.5 -347.5Q593 -308 577 -267Q649 -330 713.0 -397.5Q777 -465 839.5 -531.0Q902 -597 967.0 -659.0Q1032 -721 1107 -772Q1118 -778 1129.5 -780.5Q1141 -783 1152 -772Q1166 -761 1174.0 -749.0Q1182 -737 1176 -719Q1139 -630 1093.5 -544.5Q1048 -459 1006.5 -372.0Q965 -285 933.5 -195.5Q902 -106 894 -9Q848 -18 832.5 -47.0Q817 -76 820.5 -117.5Q824 -159 841.5 -207.0Q859 -255 880 -301Q931 -413 987.0 -518.0Q1043 -623 1103 -720Q1037 -676 976.0 -614.5Q915 -553 856.0 -486.5Q797 -420 737.5 -354.5Q678 -289 614 -235Q600 -224 587.0 -221.5Q574 -219 557 -230Q541 -240 536.0 -252.5Q531 -265 533 -281Q545 -324 561.5 -362.5Q578 -401 595 -439Q602 -457 602.5 -463.0Q603 -469 598.5 -467.5Q594 -466 586.5 -459.0Q579 -452 570 -443ZM1354 -114Q1331 -93 1317.5 -81.0Q1304 -69 1295.5 -62.5Q1287 -56 1283.0 -53.5Q1279 -51 1276 -50Q1258 -44 1241.0 -49.5Q1224 -55 1213.0 -70.0Q1202 -85 1197.5 -108.5Q1193 -132 1200 -162L1161 -124Q1139 -102 1110.0 -96.0Q1081 -90 1055.0 -97.5Q1029 -105 1009.0 -125.0Q989 -145 985 -175Q982 -209 996.0 -246.0Q1010 -283 1032.5 -317.5Q1055 -352 1082.5 -381.5Q1110 -411 1133 -429Q1157 -448 1178.0 -457.0Q1199 -466 1219.0 -466.5Q1239 -467 1259.0 -458.5Q1279 -450 1302 -435Q1316 -443 1329.5 -454.0Q1343 -465 1357 -466Q1371 -466 1385.0 -455.5Q1399 -445 1415 -437Q1398 -399 1379.5 -361.0Q1361 -323 1344.5 -284.0Q1328 -245 1315.0 -205.0Q1302 -165 1297 -124Q1350 -163 1392.0 -210.0Q1434 -257 1474 -309L1505 -295Q1472 -244 1434.5 -199.5Q1397 -155 1354 -114ZM1285 -405Q1278 -417 1268.5 -416.0Q1259 -415 1251 -410Q1187 -368 1145.0 -306.5Q1103 -245 1087 -175Q1109 -185 1138.0 -211.0Q1167 -237 1195.5 -270.0Q1224 -303 1248.0 -339.0Q1272 -375 1285 -405ZM1905 -210Q1864 -199 1826.0 -182.5Q1788 -166 1752.0 -148.0Q1716 -130 1680.0 -112.0Q1644 -94 1607 -80Q1550 -57 1502 -96Q1491 -106 1478.5 -115.0Q1466 -124 1454 -135Q1417 -165 1428 -217Q1441 -271 1471.0 -318.5Q1501 -366 1542.5 -403.5Q1584 -441 1633.0 -466.5Q1682 -492 1732 -502Q1778 -510 1811.0 -490.0Q1844 -470 1870 -435Q1872 -432 1872.0 -427.5Q1872 -423 1874 -415Q1863 -419 1854.0 -423.5Q1845 -428 1836.0 -431.5Q1827 -435 1818.0 -436.0Q1809 -437 1797 -433Q1702 -400 1640.5 -331.5Q1579 -263 1541 -165Q1587 -178 1628.5 -195.5Q1670 -213 1712 -230Q1749 -245 1786.5 -257.0Q1824 -269 1864 -274Q1906 -279 1939.0 -263.5Q1972 -248 1998 -218Q2016 -195 2019.0 -169.0Q2022 -143 2015 -117Q1999 -57 1968.0 8.0Q1937 73 1895.5 136.5Q1854 200 1803.0 259.5Q1752 319 1696.0 368.0Q1640 417 1580.0 453.5Q1520 490 1461 507Q1427 517 1398.0 509.5Q1369 502 1343 483Q1326 471 1319.5 455.0Q1313 439 1314 419Q1315 385 1331.0 349.5Q1347 314 1370.0 281.5Q1393 249 1419.0 220.5Q1445 192 1467 172Q1592 54 1753 -14Q1768 -21 1783.5 -25.5Q1799 -30 1815 -35Q1821 -37 1836.0 -41.0Q1851 -45 1868.5 -48.5Q1886 -52 1903.0 -54.0Q1920 -56 1930 -53Q1936 -67 1944.0 -86.0Q1952 -105 1958.5 -125.0Q1965 -145 1968.0 -164.0Q1971 -183 1966.5 -196.0Q1962 -209 1947.5 -213.5Q1933 -218 1905 -210ZM1851 -3Q1733 42 1632.5 110.5Q1532 179 1451 275Q1434 295 1417.0 320.5Q1400 346 1388.5 371.5Q1377 397 1373.0 419.0Q1369 441 1378.0 454.0Q1387 467 1410.0 467.5Q1433 468 1476 449Q1540 421 1604.5 368.0Q1669 315 1726.0 250.5Q1783 186 1830.5 117.5Q1878 49 1910 -9L1918 -25ZM2355 -282Q2332 -253 2307.0 -223.5Q2282 -194 2258.5 -168.5Q2235 -143 2215.5 -123.5Q2196 -104 2185 -94Q2173 -83 2157.5 -79.0Q2142 -75 2126.5 -77.5Q2111 -80 2095.5 -88.0Q2080 -96 2068 -110Q2061 -118 2057.0 -129.5Q2053 -141 2051 -153Q2047 -179 2056.0 -212.5Q2065 -246 2080.5 -279.0Q2096 -312 2114.0 -342.0Q2132 -372 2147 -390Q2165 -410 2192.0 -408.0Q2219 -406 2237 -383Q2244 -371 2240 -359Q2231 -331 2217.0 -303.0Q2203 -275 2188.0 -247.0Q2173 -219 2160.0 -191.0Q2147 -163 2141 -135Q2167 -146 2191.5 -165.0Q2216 -184 2239.0 -208.0Q2262 -232 2284.0 -258.5Q2306 -285 2327 -310ZM2202 -477Q2202 -492 2205.0 -512.0Q2208 -532 2215.5 -548.5Q2223 -565 2236.0 -574.0Q2249 -583 2269 -575Q2288 -567 2299.0 -559.5Q2310 -552 2313.5 -543.5Q2317 -535 2313.5 -523.5Q2310 -512 2301 -496Q2296 -488 2293.5 -483.5Q2291 -479 2289.0 -474.5Q2287 -470 2284.0 -465.0Q2281 -460 2277 -452Q2269 -436 2263.0 -434.0Q2257 -432 2238 -441Q2225 -446 2213.5 -452.0Q2202 -458 2202 -477ZM2694 -286Q2643 -234 2588.5 -190.0Q2534 -146 2474 -112Q2446 -98 2425.0 -93.0Q2404 -88 2385.5 -92.5Q2367 -97 2348.5 -110.5Q2330 -124 2308 -146Q2300 -154 2295.5 -165.5Q2291 -177 2290 -188Q2288 -221 2299.5 -256.0Q2311 -291 2329.5 -324.5Q2348 -358 2372.0 -387.0Q2396 -416 2419 -436Q2444 -458 2469.0 -465.5Q2494 -473 2517.5 -469.0Q2541 -465 2562.5 -450.5Q2584 -436 2604 -414Q2619 -397 2618.5 -386.0Q2618 -375 2600 -352Q2586 -362 2575.0 -371.5Q2564 -381 2553 -392Q2520 -374 2492.5 -346.0Q2465 -318 2443.0 -284.0Q2421 -250 2403.0 -213.5Q2385 -177 2372 -141Q2460 -158 2532.5 -205.0Q2605 -252 2665 -312ZM2919 -282Q2896 -253 2871.0 -223.5Q2846 -194 2822.5 -168.5Q2799 -143 2779.5 -123.5Q2760 -104 2749 -94Q2737 -83 2721.5 -79.0Q2706 -75 2690.5 -77.5Q2675 -80 2659.5 -88.0Q2644 -96 2632 -110Q2625 -118 2621.0 -129.5Q2617 -141 2615 -153Q2611 -179 2620.0 -212.5Q2629 -246 2644.5 -279.0Q2660 -312 2678.0 -342.0Q2696 -372 2711 -390Q2729 -410 2756.0 -408.0Q2783 -406 2801 -383Q2808 -371 2804 -359Q2795 -331 2781.0 -303.0Q2767 -275 2752.0 -247.0Q2737 -219 2724.0 -191.0Q2711 -163 2705 -135Q2731 -146 2755.5 -165.0Q2780 -184 2803.0 -208.0Q2826 -232 2848.0 -258.5Q2870 -285 2891 -310ZM2766 -477Q2766 -492 2769.0 -512.0Q2772 -532 2779.5 -548.5Q2787 -565 2800.0 -574.0Q2813 -583 2833 -575Q2852 -567 2863.0 -559.5Q2874 -552 2877.5 -543.5Q2881 -535 2877.5 -523.5Q2874 -512 2865 -496Q2860 -488 2857.5 -483.5Q2855 -479 2853.0 -474.5Q2851 -470 2848.0 -465.0Q2845 -460 2841 -452Q2833 -436 2827.0 -434.0Q2821 -432 2802 -441Q2789 -446 2777.5 -452.0Q2766 -458 2766 -477ZM3212 -114Q3189 -93 3175.5 -81.0Q3162 -69 3153.5 -62.5Q3145 -56 3141.0 -53.5Q3137 -51 3134 -50Q3116 -44 3099.0 -49.5Q3082 -55 3071.0 -70.0Q3060 -85 3055.5 -108.5Q3051 -132 3058 -162L3019 -124Q2997 -102 2968.0 -96.0Q2939 -90 2913.0 -97.5Q2887 -105 2867.0 -125.0Q2847 -145 2843 -175Q2840 -209 2854.0 -246.0Q2868 -283 2890.5 -317.5Q2913 -352 2940.5 -381.5Q2968 -411 2991 -429Q3015 -448 3036.0 -457.0Q3057 -466 3077.0 -466.5Q3097 -467 3117.0 -458.5Q3137 -450 3160 -435Q3174 -443 3187.5 -454.0Q3201 -465 3215 -466Q3229 -466 3243.0 -455.5Q3257 -445 3273 -437Q3256 -399 3237.5 -361.0Q3219 -323 3202.5 -284.0Q3186 -245 3173.0 -205.0Q3160 -165 3155 -124Q3208 -163 3250.0 -210.0Q3292 -257 3332 -309L3363 -295Q3330 -244 3292.5 -199.5Q3255 -155 3212 -114ZM3143 -405Q3136 -417 3126.5 -416.0Q3117 -415 3109 -410Q3045 -368 3003.0 -306.5Q2961 -245 2945 -175Q2967 -185 2996.0 -211.0Q3025 -237 3053.5 -270.0Q3082 -303 3106.0 -339.0Q3130 -375 3143 -405ZM3930 -273Q3898 -243 3865.5 -214.5Q3833 -186 3800 -157Q3783 -144 3765.5 -147.5Q3748 -151 3728 -164Q3708 -176 3706.0 -191.0Q3704 -206 3704 -220Q3705 -246 3708.0 -271.0Q3711 -296 3713 -322Q3716 -364 3702.5 -366.0Q3689 -368 3657 -346Q3593 -299 3535.0 -247.5Q3477 -196 3431 -133Q3420 -119 3413.5 -111.5Q3407 -104 3399.5 -103.0Q3392 -102 3380.5 -107.0Q3369 -112 3349 -123Q3341 -127 3334.5 -130.0Q3328 -133 3321 -138Q3297 -151 3297 -176Q3304 -259 3336.0 -334.5Q3368 -410 3433 -464Q3447 -477 3462.5 -476.5Q3478 -476 3493.0 -469.0Q3508 -462 3522.0 -452.0Q3536 -442 3547 -435Q3524 -415 3501.5 -385.5Q3479 -356 3459.5 -324.5Q3440 -293 3424.5 -262.5Q3409 -232 3400 -211Q3428 -236 3462.0 -265.0Q3496 -294 3531.0 -320.5Q3566 -347 3599.0 -369.5Q3632 -392 3658 -405Q3675 -413 3692.0 -409.5Q3709 -406 3728 -395Q3771 -368 3772 -328Q3771 -294 3767.0 -262.5Q3763 -231 3772 -202Q3807 -228 3839.0 -255.0Q3871 -282 3903 -311ZM4024 -105Q4024 -93 4015.0 -81.5Q4006 -70 3995 -67Q3993 -66 3988 -66Q3955 -64 3941.0 -73.5Q3927 -83 3932 -109Q3936 -130 3951.5 -136.5Q3967 -143 3983.5 -140.0Q4000 -137 4012.5 -127.0Q4025 -117 4024 -105Z"/></svg></em></h1>
 <p>I draw characters, create game art and design interfaces for websites and mobile apps.</p><a class="cta" href="#portfolio">Explore my work ↗</a></div>
 </section>`+selection()+about()+offerings()+closing()
 const section=$('.opening')
 section.onpointermove=e=>{
  if(reduce.matches||e.pointerType!=='mouse')return
  section.style.setProperty('--pan',(e.clientX/innerWidth-.5)*-24+'px')
 }
}
function offerings(){
 return `<section id="offers" class="offer"><h2>Design services</h2>${services.map(([title,desc],i)=>`<article><small>0${i+1}</small><h3>${title}</h3><p>${desc}</p></article>`).join('')}</section>`
}
function about(){
 return `<section id="bio" class="offer bio">
 <div class="bio-photo">${pic('rio-autumn','Rio Rosa Magpayo among autumn trees')}</div>
 <div>
 <h2>Meet the Design Magician</h2>
 <p>Hi, I’m Rio Rosa Magpayo, a graphic designer, illustrator and game artist with 13 years of experience across digital and print design.</p>
 <p>Over the years, I’ve brought characters to life for mobile games, turned children’s sketches into colorful book illustrations, designed product packaging and created websites and interfaces for businesses.</p>
 <h3>A little more about me</h3>
 <p>My creative journey has taken me from freelance illustration and game development to leading a design team at MK Art Technology, where I oversaw the creative direction of web and graphic design projects.</p>
 <p>Today, I continue to explore new ways to create, incorporating generative AI into my design workflow for product photography concepts, marketing visuals and brand development.</p>
 <p>My curiosity also extends beyond the screen. Through my 3D printing shop, TriDi HardCopy, I get to turn digital ideas into tangible, everyday creations.</p>
 </div>
 <div class="bio-invite">
 <h3>Let's work together</h3>
 <p>Whether you're developing a game, building a brand, launching a product or looking for someone to bring your ideas to life, I'd love to hear what you have in mind.</p>
 <a class="cta" href="https://www.facebook.com/the.design.magician" target="_blank" rel="noopener noreferrer">Let's Talk</a>
 <a class="cta" href="https://www.upwork.com/freelancers/riorosam" target="_blank" rel="noopener noreferrer">Hire Me on Upwork</a>
 </div></section>`
}
function closing(){
 const profiles=[
  ['Facebook','https://www.facebook.com/the.design.magician'],
  ['LinkedIn','https://www.linkedin.com/in/riouchan/'],
  ['Upwork','https://www.upwork.com/freelancers/riorosam'],
  ['Ko-fi','https://ko-fi.com/michikeru']
 ]
 const contact=(platform,text=platform)=>`<a href="${profiles.find(([name])=>name===platform)[1]}" target="_blank" rel="noopener noreferrer">${text}</a>`
 const marks={"facebook": "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z", "linkedin": "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z", "upwork": "M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z", "kofi": "M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311zm6.173.478c-.928.116-1.682.028-1.682.028V7.284h1.77s1.971.551 1.971 2.638c0 1.913-.985 2.667-2.059 3.015z"}
 return `<footer class="rio-footer">
 <div class="footer-main">
 <div class="rio-connect">${pic('rio','Rio Rosa Magpayo')}<div><strong>Have a project in mind?</strong>
 <p>Message me on ${contact('Facebook')} or ${contact('LinkedIn')},<br>or ${contact('Upwork','hire me on Upwork')}.</p>
 <div class="profiles">${profiles.map(([label,url])=>`<a href="${url}" aria-label="${label}" title="${label}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${marks[label.toLowerCase().replace('-','')]}"/></svg></a>`).join('')}</div></div></div>
 <a class="tridi-link" href="https://www.facebook.com/TriDi.HardCopy" target="_blank" rel="noopener noreferrer">
 ${pic('tridi-mark')}<div><strong>Need custom 3D prints?</strong><p>I have a 3D printing shop.</p><span>Visit TriDi Hardcopy on Facebook</span></div>
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 20 20 4M5 4h15v15"/></svg></a>
 </div>
 <div class="footer-base"><div><a href="#home">Home</a><a href="#portfolio">Portfolio</a><a href="#services">Services</a><a href="#about">About me</a></div>
 <button onclick="window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})">Back to top ↑</button></div>
 </footer>`
}
function tile(i,lead=false){
 const [id,title,,description]=projects[i]
 return `<a class="tile tile${i}${lead?' lead':''}" href="#${id}"><figure>${pic(i===3?'stage/suncrew':artwork[i])}${i===1?pic('parts/kanga24')+pic('stage/nanny-cam','Nanny Cam’s Games'):i===0?pic('parts/royal48'):i===2?pic('parts/ann144'):''}<div>↗</div></figure>
 <div class="caption"><div>${title}</div><small class="demo-link">Try demo ↗</small>${lead?`<p>${description}</p>`:''}</div></a>`
}
function gallery(category=false){
 return `<section id="work" class="${category?'collection':'recent'}">
 
 <div class="workhead"><div><h2>${category?'Website Design':'Recent projects'}</h2></div>
 ${category?`<p>Open a demo to explore the site. Try Sun Crew’s checkout or visit the vendor dashboard.</p>`:'<a href="#portfolio" class="cta">View portfolio ↗</a>'}</div>
 <div class="grid">${category?tile(2)+tile(1)+tile(0)+tile(3):tile(1)+tile(0)+tile(3,true)+tile(2,true)}</div></section>`
}
function setPause(value){
 paused=value
 hero.classList.toggle('paused',paused)
 $('#pause').innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+(paused?'<path d="M7 4L21 12 7 20Z"/>':'<rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/>')+'</svg>'
 $('#pause').setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
}
function categoryLanding(){
 const web=route==='websites'
 slides=web?projects:categorySlides(route)
 order=web?[2,1,0,3]:slides.map((_,i)=>i)
 current=order[0]
 const galleryHTML=web?gallery(true)+closing():artworkGrid(route)
 main.innerHTML=`<section id="hero" aria-label="Featured projects"><div id="scene" aria-hidden="true"></div><div id="copy"></div><aside style="--slide-count:${slides.length}">${order.map(i=>`<button class="thumb ${web?'t'+i:'art-thumb'}" aria-label="${slides[i][1]}" onclick="show(${i})">${pic(web?(i===1?'stage/nanny-cam':artwork[i]):'portfolio/'+slides[i][2])}<i></i></button>`).join('')}</aside><div class="controls"><button aria-label="Previous" onclick="stepSlide(-1)">←</button><b id="count"></b><span>/ ${String(slides.length).padStart(2,'0')}</span><button aria-label="Next" onclick="stepSlide(1)">→</button><button id="pause" onclick="setPause(!paused)"></button></div><button class="scroll" onclick="document.querySelector('#work').scrollIntoView({behavior:reduce.matches?'instant':'smooth'})">Scroll <span>↓</span></button></section>`+galleryHTML
 hero=$('#hero');show(current);setPause(paused)
 let start,px=0,py=0,x=0,y=0
 hero.ontouchstart=e=>start=e.touches[0].clientX
 hero.ontouchend=e=>{let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)stepSlide(-Math.sign(dx))}
 hero.onpointermove=e=>{if(e.pointerType==='mouse'){px=(e.clientX/innerWidth-.5)*40;py=(e.clientY/innerHeight-.5)*28}}
 hero.onpointerleave=()=>px=py=0
 hero.onfocusin=e=>{if(e.target.matches(':focus-visible')&&e.target.id!=='pause')setPause(true)}
 function tick(now){
  if(!hero)return
  if(!paused&&!document.hidden&&scrollY<innerHeight*.65&&!document.body.classList.contains('open')){
   elapsed+=Math.min(60,now-prev)
   if(elapsed>=7000)stepSlide(1)
   hero.style.setProperty('--progress',elapsed/7000)
  }
  prev=now
  if(!reduce.matches){
   x+=(px-x)*.065;y+=(py-y)*.065
   hero.style.setProperty('--x',x+'px');hero.style.setProperty('--y',y+'px')
   hero.style.setProperty('--s',Math.min(scrollY,innerHeight)+'px')
  }
  frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
}
function reveal(){
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.08})
 document.querySelectorAll('.intro,.offer article,.tile,.client .portraits,.client .mosaic,.client .products,.client .posts,.client .covers,.client #crew>div').forEach(el=>{el.classList.add('reveal');io.observe(el)})
 document.querySelectorAll('.tile').forEach(el=>{
 el.onpointermove=e=>{if(reduce.matches)return;const r=el.getBoundingClientRect();el.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*10+'deg')}
 el.onpointerleave=()=>el.style.removeProperty('--tilt')
 })
}


document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.matches('header > a[href="#home"]') && $('.opening') &&
    !e.defaultPrevented && !e.button && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey){
  e.preventDefault()
  if(location.hash && location.hash!=='#home')history.replaceState(history.state,'','#home')
  if(document.body.classList.contains('open'))$('#toggle').click()
  window.scrollTo({top:0,behavior:reduce.matches?'instant':'smooth'})
  return
 }
 if(!a||a.hash!==location.hash)return
 
 const target={'#home':'.opening','#portfolio':'#work','#about':'#bio','#services':'#offers'}[a.hash]
 if(target)$(target)?.scrollIntoView()
})
let returnToGrid=null
document.addEventListener('click',e=>{
 const back=e.target.closest('.library .back-link')
 if(back&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)returnToGrid=back.hash.slice(1)
})
function render(){
 annDemo.stop()
 if(location.hash==='#banners/cover')history.replaceState(null,'','#illustrations/shark')
 cancelAnimationFrame(frame)
 route=location.hash.slice(1).split('/')[0]||'home';hero=null;main.onclick=null
 document.body.className=Object.hasOwn(pages,route)?"viewing":"";$('#toggle').setAttribute('aria-expanded',false)
 let i=projects.findIndex(p=>p[0]===route)
 const jump={portfolio:'work',about:'bio',services:'offers'}[route]
 const active=i>=0?'websites':jump?'home':route
 document.querySelectorAll('header nav a').forEach(a=>{
  a.classList.toggle('active',a.hash==='#'+active||a.hash==='#'+route)
  if(a.hash==='#'+route)a.setAttribute('aria-current','page')
  else a.removeAttribute('aria-current')
 })
 if(route==='home'||jump)landing()
 else if(route==='websites'||(Object.hasOwn(shelves,route)&&!location.hash.split('/')[1]))categoryLanding()
 else if(Object.hasOwn(collections,route))main.innerHTML=artworkGrid(route)
 else if(i>=0){
 current=i;project(i)
 }else main.innerHTML=''
 document.title=(projects[i]?.[1]||tabs[route]||({portfolio:'Portfolio',about:'About',services:'Services'})[route]||'Home')+' — Rio Rosa Magpayo'
 window.scrollTo(0,0);reveal()
 if(jump)document.getElementById(jump)?.scrollIntoView()
 if(hero&&returnToGrid===route)$('#work').scrollIntoView()
 returnToGrid=null
 
}
reduce.onchange=()=>{if(hero)setPause(reduce.matches);else paused=reduce.matches}
window.onhashchange=render
window.onkeydown=e=>{if(hero&&!document.querySelector('dialog[open]')&&e.key.startsWith('Arrow')&&['Left','Right'].includes(e.key.slice(5)))stepSlide(e.key==='ArrowRight'?1:-1)}
$('nav').onclick=e=>{if(!e.target.closest('a'))return;document.body.classList.remove('open');$('#toggle').setAttribute('aria-expanded',false)}
render()
