/*
  THE LIST: edit this file to change who is on the list, the price tiers, the passcodes, and the items.

  - To add an item, copy one block, paste it below, and change the details.
  - "tier" must match one of the tier ids below: affordable, manageable, high, expensive.
  - "price": use a number like 26.99, or null for "Any amount".
  - "regular": optional. The usual price when an item is on sale. Set "price" to the sale price and "regular" to the normal one, and the tag shows both with an "On sale" label. Remove it when the sale ends.
  - "stock": optional. Set it to 'out' when an item is out of stock right now. The tag shows an "Out of stock" label and the Details window says so. Remove it when it is back.
  - "retiring": optional. Set it to true when LEGO lists the set as "Retiring soon". The tag shows a "Retiring soon" label and the Details window says so. Remove it if it is no longer retiring.
  - "label": optional. A short name for one option of a set, such as "Single Poké Ball". Used in the notes that connect related items.
  - "includes": optional. A list of item ids that this item already contains, such as a full box that holds the smaller options. If someone picks the full box, the smaller ones show as unavailable. If someone picks a smaller one first, the full box shows a heads-up note.
  - "group": optional. Give related items the same word (the three Palmsize Wonders options use 'palmsize'). Each item's Details window then lists the others in the group with a button to view them.
  - "added": when you add a NEW item, give it the date and time you added it, like '2026-11-30T13:20:00-08:00'. Visitors who have been here before see a one-time "New on the list" pop-up for items added since their last visit, unless the item is already taken. Leave it off for items that should never trigger the pop-up, and never change it later.
  - "blurb": one or two short sentences shown in the Details window.
  - "links": where to buy it. Add as many as you like; each shows as a button in the Details window.
  - "image": a link to a photo, or a file you add to the images folder such as 'images/death-star.jpg'. Leave '' for a placeholder.
  - "shared: true" means several people can give it (like gift cards), so there is no claim button.
  - "hidden: true" keeps an item in this file but off the page. Remove that part to bring it back.
  - Keep every item "id" unique and never change an id after people have claimed it.
*/

window.OWNER = 'Chris';

window.SHOPPERS = ['Tina', 'Sandy', 'Robert', 'Liz', 'Fred'];

/* Passcodes (capital letters do not matter). This is a soft gate only, because the page is public.
   PASSCODE lets family in. OWNER_PASSCODE opens Chris's Surprise View, where claims are never loaded. */
window.PASSCODE = 'merry';
window.OWNER_PASSCODE = 'gifts';

window.TIERS = [
  { id: 'affordable', name: 'Stocking Stuffers', short: '<$35',     range: 'Under $35' },
  { id: 'manageable', name: 'Small Treats',      short: '$35–90',    range: '$35 to $90' },
  { id: 'high',       name: 'Big Wishes',        short: '$90–250',   range: '$90 to $250' },
  { id: 'expensive',  name: 'Grand Gifts',       short: '$250+',     range: 'Over $250' }
];

window.PRICE_NOTE = 'Prices were checked recently and can change. Please check the store before buying.';

window.ITEMS = [
  // ---- Stocking Stuffers ----
  {
    id: 'gift-cards', name: 'Gift cards (PlayStation, Amazon, Costco, LEGO, and more)', price: null, tier: 'affordable', shared: true,
    blurb: 'Always welcome. A card for PlayStation, Amazon, Costco, LEGO, or anywhere else works, in any amount. The Costco Shop Card can only be bought by Costco members.',
    links: [{ label: 'Amazon', url: 'https://www.amazon.com/gift-cards' }, { label: 'PlayStation', url: 'https://www.playstation.com/en-us/gift-cards/' }, { label: 'Costco', url: 'https://www.costco.com/p/-/costco-shop-card/10024438' }, { label: 'LEGO.com', url: 'https://www.lego.com/en-us/page/gift-cards' }],
    image: 'images/gift-cards.jpg'
  },
  {
    id: 'palmsize-single', group: 'palmsize', name: "Pokémon Palmsize Wonders: Single Poké Ball", price: 9.9, tier: 'affordable', stock: 'out',
    label: 'Single Poké Ball',
    blurb: "A palm-sized Pokémon figure that comes inside a Poké Ball, from a blind box series of Eevee and its evolutions. You find out which one when it opens.",
    links: [{ label: 'Funism', url: 'https://funismglobal.com/collections/pokemon/products/pokemon-palmsize-wonders-series-2-figures-us' }],
    image: 'images/funism-palmsize-ball.jpg'
  },
  {
    id: 'lego-hoonicorn', name: "LEGO Ken Block's '65 Ford Mustang Hoonicorn V1", price: 29.99, tier: 'affordable',
    blurb: "A Speed Champions version of Ken Block's Hoonicorn Mustang that comes with a driver minifigure.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/ken-blocks-65-ford-mustang-hoonicorn-v1-77262' }],
    image: 'images/lego-hoonicorn.jpg'
  },
  {
    id: 'chikorita-squishmallow', name: 'Chikorita Squishmallows Plush (12 in)', price: 29.99, tier: 'affordable',
    added: '2026-11-30T13:20:00-08:00',
    blurb: 'An ultra-squeezable 12-inch Chikorita Squishmallows plush, exclusive to Pokémon Center, with embroidered eyes and a Poké Ball logo on the back.',
    links: [{ label: 'Pokémon Center', url: 'https://www.pokemoncenter.com/product/72-11265-101/chikorita-squishmallows-plush-12-in' }],
    image: 'images/pokemoncenter-chikorita-squishmallow.jpg'
  },
  {
    id: 'vaultx-9-pocket-binder', name: 'Vault X 9-Pocket Exo-Tec Zip Binder (Metallic Silver)', price: 31.99, tier: 'affordable',
    added: '2026-12-10T16:36:00-08:00',
    blurb: 'A padded, water-resistant zip binder for trading cards with 20 double-sided pages of 9 side-loading pockets each, holding up to 360 cards. This is the 9-pocket version in Metallic Silver.',
    links: [{ label: 'Vault X', url: 'https://us.vaultx.com/collections/metallics/products/9-pocket-exo-tec-zip-binder-metallic-silver' }],
    image: 'images/vaultx-9-pocket-binder.jpg'
  },
  {
    id: 'palmsize-8', group: 'palmsize', name: "Pokémon Palmsize Wonders: 8 Random Poké Balls", price: 39.6, tier: 'manageable', stock: 'out',
    label: '8 Random Poké Balls',
    blurb: "Eight random palm-sized Pokémon figures, each inside its own Poké Ball, from the Palmsize Wonders Series 2 blind box series.",
    links: [{ label: 'Funism', url: 'https://funismglobal.com/collections/pokemon/products/pokemon-palmsize-wonders-series-2-figures-us' }],
    image: 'images/funism-palmsize-ball.jpg'
  },
  {
    id: 'lego-mitsubishi-eclipse', name: "LEGO Fast and Furious Mitsubishi Eclipse", price: 64.99, tier: 'manageable',
    blurb: "A buildable Technic version of the green Mitsubishi Eclipse from the Fast and Furious films.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/fast-and-furious-mitsubishi-eclipse-car-42229' }],
    image: 'images/lego-mitsubishi-eclipse.jpg'
  },
  {
    id: 'lego-miles-morales-mask', name: 'LEGO Miles Morales Spider-Man mask', price: 69.99, tier: 'manageable', stock: 'out', retiring: true,
    blurb: 'A LEGO display model of the Miles Morales Spider-Man mask with its signature red and black design.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/miles-morales-mask-76329' }],
    image: 'images/lego-miles-morales-mask.jpg'
  },
  {
    id: 'lego-venator-75441', name: "LEGO Venator-Class Attack Cruiser", price: 79.99, tier: 'manageable',
    blurb: "A smaller 643 piece display version of the Republic Venator-Class Attack Cruiser, shown on its own stand.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/venator-class-attack-cruiser-75441' }],
    image: 'images/lego-venator-75441.jpg'
  },
  {
    id: 'lego-mini-falcon', name: 'LEGO Millennium Falcon (mini)', price: 84.99, tier: 'manageable',
    blurb: 'A compact LEGO Star Wars Millennium Falcon, a smaller take on the classic smuggling ship.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/millennium-falcon-75375' }],
    image: 'images/lego-mini-falcon.jpg'
  },
  {
    id: 'palmsize-box', group: 'palmsize', name: "Pokémon Palmsize Wonders: Full Box (16 Poké Balls)", price: 89, tier: 'manageable', stock: 'out',
    label: 'Full Box',
    includes: ['palmsize-single', 'palmsize-8'],
    blurb: "The whole display box of 16 palm-sized Pokémon figures in Poké Balls. It has everything in the single and 8 ball options, so only one of the three needs to be picked.",
    links: [{ label: 'Funism', url: 'https://funismglobal.com/collections/pokemon/products/pokemon-palmsize-wonders-series-2-figures-us' }],
    image: 'images/funism-palmsize-box.jpg'
  },
  {
    id: 'lego-bb-8', name: "LEGO BB-8 Astromech Droid", price: 89.99, tier: 'manageable',
    blurb: "BB-8 with a head that spins as you move him, plus a hatch that opens to reveal a thumbs-up arm.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/bb-8-astromech-droid-75452' }],
    image: 'images/lego-bb-8.jpg'
  },
  {
    id: 'lego-project-hail-mary', name: "LEGO Project Hail Mary", price: 99.99, tier: 'high',
    blurb: "A microscale model of the Hail Mary spaceship with a crank-turned display stand, a Ryland Grace minifigure and a Rocky figure.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/project-hail-mary-11389' }],
    image: 'images/lego-hail-mary.jpg'
  },
  {
    id: 'lego-spider-man-figure', name: "LEGO Spider-Man Hero Figure", price: 99.99, tier: 'high',
    blurb: "A posable Spider-Man figure over 14 inches tall with 24 points of articulation, plus a smaller minifigure and a nameplate.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/spider-man-hero-figure-76346' }],
    image: 'images/lego-spider-man-hero-figure.jpg'
  },
  {
    id: 'lego-playstation', name: 'LEGO PlayStation', price: 179.99, tier: 'high',
    blurb: 'A 1,911 piece replica of the original PlayStation console and controller, with dioramas of Ape Escape and Gran Turismo hidden under the lid.',
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/playstation-72306' }],
    image: 'images/lego-playstation.jpg'
  },
  {
    id: 'lego-countach', name: 'LEGO Lamborghini Countach 5000 Quattrovalvole', price: 179.99, tier: 'high', stock: 'out', retiring: true,
    blurb: 'A large LEGO Icons model of the Lamborghini Countach 5000 Quattrovalvole, with the sharp wedge shape of the 1980s supercar.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/lamborghini-countach-5000-quattrovalvole-10337' }],
    image: 'images/lego-countach.jpg'
  },
  {
    id: 'lego-milky-way', name: 'LEGO The Milky Way Galaxy', price: 199.99, tier: 'high', stock: 'out',
    blurb: 'A LEGO Art mosaic of the Milky Way that you build and hang on the wall.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/the-milky-way-galaxy-31212' }],
    image: 'images/lego-milky-way.jpg'
  },
  {
    id: 'lego-at-st', name: 'LEGO AT-ST Walker', price: 199.99, tier: 'high', stock: 'out',
    blurb: 'A detailed LEGO Star Wars build of the Imperial AT-ST walker, made for display.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/at-st-walker-75417' }],
    image: 'images/lego-at-st.jpg'
  },
  {
    id: 'hyperice-hip', name: 'Hyperice Normatec hip attachment', price: 200, regular: 250, tier: 'high',
    blurb: 'Compression sleeves with two overlapping zones that cover the hips, glutes, quads, hamstrings, and lower back. A Normatec control unit is needed and is sold separately.',
    links: [{ label: 'Hyperice', url: 'https://hyperice.com/products/hip-attachment/' }, { label: 'Amazon', url: 'https://www.amazon.com/dp/B0BK5C51RP' }],
    image: 'images/hyperice-hip.jpg'
  },
  {
    id: 'corsair-xeneon-edge', name: 'Corsair Xeneon Edge 14.5 inch touchscreen (Atomic Purple)', price: 219.99, regular: 249.99, tier: 'high',
    blurb: 'A slim touchscreen that sits beside your monitor to show PC stats and shortcuts, and it attaches to a stand or any steel surface with a magnet.',
    links: [
      { label: 'Corsair', url: 'https://www.corsair.com/us/en/p/monitors/cc-9011337-ww/corsair-xeneon-edge-14-5-lcd-touchscreen-atomic-purple-cc-9011337-ww' },
      { label: 'Amazon', url: 'https://www.amazon.com/dp/B0H5KLXYKV' }
    ],
    image: 'images/corsair-xeneon-edge.jpg'
  },
  {
    id: 'lego-tie-interceptor', name: 'LEGO TIE Interceptor', price: 229.99, tier: 'high', stock: 'out', retiring: true,
    blurb: 'An Ultimate Collector Series LEGO model of the Imperial TIE Interceptor, built for display.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/tie-interceptor-75382' }],
    image: 'images/lego-tie-interceptor.jpg'
  },
  {
    id: 'elgato-4k-x', name: 'Elgato Game Capture 4K X', price: 249.99, tier: 'high',
    blurb: 'A USB capture card that records and streams console or PC gameplay at up to 4K and 144 frames per second.',
    links: [
      { label: 'Elgato', url: 'https://www.elgato.com/us/en/p/game-capture-4k-x' },
      { label: 'Amazon', url: 'https://www.amazon.com/dp/B0CPFWXMBL' }
    ],
    image: 'images/elgato-4k-x.jpg'
  },
  {
    id: 'lego-n1-starfighter', name: "LEGO The Mandalorian's N-1 Starfighter", price: 249.99, tier: 'high',
    blurb: "The Ultimate Collector Series N-1 Starfighter from The Mandalorian, with silver bricks, an info plaque and Mandalorian and Grogu figurines.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/the-mandalorians-n-1-starfighter-75442' }],
    image: 'images/lego-n1-starfighter.jpg'
  },
  {
    id: 'funism-eevee', name: 'Funism Pokémon Eevee Home Collection figure', price: 299, tier: 'expensive', stock: 'out',
    blurb: 'A large Eevee figure about 44 cm (17 inches) tall, made of PVC, for sitting out on a shelf or the floor.',
    links: [{ label: 'Funism', url: 'https://funismglobal.com/products/pokemon-eevee-home-collection-us' }],
    image: 'images/funism-eevee.jpg'
  },
  {
    id: 'lego-poke-ball', name: "LEGO Iconic Trainer Moments Poké Ball", price: 299.99, tier: 'expensive',
    blurb: "A 2,386 piece Poké Ball that opens to reveal a battle scene in one half and Professor Oak's lab in the other.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/iconic-trainer-moments-poke-ball-72154' }],
    image: 'images/lego-poke-ball.jpg'
  },
  {
    id: 'hyperice-arm', name: 'Hyperice Normatec arm attachment', price: 350, regular: 400, tier: 'expensive',
    blurb: 'Air compression sleeves for the arms and shoulders, used for recovery after a workout. A Normatec control unit is needed and is sold separately.',
    links: [{ label: 'Hyperice', url: 'https://hyperice.com/products/arm-attachment/' }, { label: 'Amazon', url: 'https://www.amazon.com/dp/B0BK5CTMTF' }],
    image: 'images/hyperice-arm.jpg'
  },
  {
    id: 'pioneer-dmh-w3000nex', name: 'Pioneer DMH-W3000NEX car stereo', price: 379.99, regular: 479.99, tier: 'expensive',
    blurb: 'A car stereo with a 6.8 inch touchscreen and wireless Apple CarPlay and Android Auto, so the phone connects as soon as I get in.',
    links: [
      { label: 'Crutchfield', url: 'https://www.crutchfield.com/p_130DMW3000/Pioneer-DMH-W3000NEX.html' },
      { label: 'Amazon', url: 'https://www.amazon.com/dp/B0D5DRCTRT' }
    ],
    image: 'images/pioneer-dmh-w3000nex.jpg'
  },
  {
    id: 'bambu-p1s', name: 'Bambu Lab P1S AMS 2 Pro Combo', price: 509, regular: 579, tier: 'expensive',
    blurb: 'An enclosed, fast desktop 3D printer bundled with the AMS 2 Pro so it can print in multiple colors.',
    links: [{ label: 'Bambu Lab store', url: 'https://us.store.bambulab.com/products/p1s' }],
    image: 'images/bambu-p1s.png'
  },
  {
    id: 'lego-venusaur-charizard-blastoise', name: "LEGO Venusaur, Charizard and Blastoise", price: 649.99, tier: 'expensive',
    blurb: "Three Kanto Pokémon built on jungle, volcano and beach scenes that join into one big display, or pose each one on its own.",
    links: [{ label: 'LEGO', url: 'https://www.lego.com/en-us/product/venusaur-charizard-and-blastoise-72153' }],
    image: 'images/lego-pokemon-kanto-trio.jpg'
  },
  {
    id: 'lego-ucs-venator', name: 'LEGO UCS Venator-Class Republic Attack Cruiser', price: 649.99, tier: 'expensive', stock: 'out', retiring: true,
    blurb: 'A giant Ultimate Collector Series LEGO model of the Republic Attack Cruiser from Star Wars, made for display.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/venator-class-republic-attack-cruiser-75367' }],
    image: 'images/lego-ucs-venator.jpg'
  },
  {
    id: 'yolocam-s7', name: 'YoloLiv YoloCam S7 camera with 18mm lens', price: 749, regular: 799, tier: 'expensive',
    blurb: 'A streaming camera that plugs in like a webcam but delivers DSLR-style video, with an 18mm lens included.',
    links: [
      { label: 'YoloLiv', url: 'https://store.yololiv.com/products/yololiv-yolocam-s7' },
      { label: 'Amazon', url: 'https://www.amazon.com/dp/B0GHRMJQ1Z' }
    ],
    image: 'images/yolocam-s7.jpg'
  },
  {
    id: 'lego-death-star', name: 'LEGO Death Star', price: 999.99, tier: 'expensive', stock: 'out',
    blurb: 'A huge LEGO Star Wars build of the Death Star. It is the biggest set on the list.',
    links: [{ label: 'LEGO.com', url: 'https://www.lego.com/en-us/product/death-star-75419' }],
    image: 'images/lego-death-star.jpg'
  },

  // ---- Hidden: these were marked taken on last year's list, so they are probably already received.
  // Remove "hidden: true" from any of these to put it back on the list.
  { id: 'lego-porsche-911-gt3-rs', name: 'LEGO Speed Champions Porsche 911 GT3 RS', price: 26.99, tier: 'affordable', url: 'https://www.lego.com/en-us/product/porsche-911-gt3-rs-super-car-77239', hidden: true },
  { id: 'lego-honda-s2000', name: 'LEGO Speed Champions 2 Fast 2 Furious Honda S2000', price: 26.99, tier: 'affordable', url: 'https://www.lego.com/en-us/product/2-fast-2-furious-honda-s2000-77241', hidden: true },
  { id: 'lego-droideka', name: 'LEGO Droideka', price: 64.99, tier: 'manageable', url: 'https://www.lego.com/en-us/product/droideka-75381', hidden: true },
  { id: 'ps5-disc-drive', name: 'Sony PS5 disc drive (slim, white)', price: 79.99, tier: 'manageable', url: 'https://www.bestbuy.com/site/sony-interactive-entertainment-disc-drive-for-ps5-digital-edition-consoles-model-group-slim-white/6565695.p?skuId=6565695', hidden: true },
  { id: 'stream-deck-neo', name: 'Elgato Stream Deck Neo', price: 99.99, tier: 'high', url: 'https://www.amazon.com/dp/B0CVY4566H/', hidden: true },
  { id: 'sony-inzone-e9', name: 'Sony INZONE E9 in-ear monitors', price: 149.99, tier: 'high', url: 'https://electronics.sony.com/audio/gaming-audio/inzone-headsets/p/ierg900w', hidden: true },
  { id: 'dremel-8250', name: 'Dremel 8250-5 set', price: 149.99, tier: 'high', url: 'https://www.amazon.com/dp/B09RKV6RQW/', hidden: true },
  { id: 'switch-2-bundle', name: 'Nintendo Switch 2 bundle (Costco)', price: 524.99, tier: 'expensive', url: 'https://www.costco.com/p/-/nintendo-switch-2-mario-kart-world-bundle/4000369992', hidden: true }
];
