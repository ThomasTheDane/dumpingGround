  (() => {
    'use strict';

    // =========================================================================
    // DATA DEFINITIONS: HEROES, OUTFIT TIERS, 9 LEVELS & DIALOGUES
    // =========================================================================

    const HEROES = {
      goat: {
        id: 'goat',
        name: 'Heroic Goat',
        tag: 'Default Starter',
        stat: 'Agile Horn Charge',
        desc: 'Fierce horn-dash with heavy knockback and fast recovery. Born to break locks.',
        speed: 255,
        chargeSpeed: 660,
        chargePower: 2.15,
        cageDamage: 1.65,
        maxHp: 125,
        rallyBoost: 1.0,
        color: '#f5efe6',
        accent: '#b45309'
      },
      centaur: {
        id: 'centaur',
        name: 'Centaur',
        tag: 'Heavy Gallop',
        stat: 'Wide Shockwave Stride',
        desc: 'Blazing top speed and broad sweeping attacks that bowl multiple guards back.',
        speed: 280,
        chargeSpeed: 700,
        chargePower: 2.45,
        cageDamage: 1.55,
        maxHp: 145,
        rallyBoost: 0.95,
        color: '#9a5b32',
        accent: '#0f766e'
      },
      human: {
        id: 'human',
        name: 'Human Ally',
        tag: 'Bolt-Cutter Pro',
        stat: 'Fast Rescue & Rally',
        desc: 'Snaps cage locks and drift nets almost instantly and fires up the whole herd.',
        speed: 248,
        chargeSpeed: 615,
        chargePower: 1.9,
        cageDamage: 2.6,
        maxHp: 130,
        rallyBoost: 1.35,
        color: '#e5b895',
        accent: '#2563eb'
      }
    };

    const OUTFIT_TIERS = [
      { tier: 1, name: 'Brave Bandana', desc: 'A crimson bandana tied tight for your very first breakout.' },
      { tier: 2, name: 'Vigilante Mask', desc: 'A sleek hero eye-mask that makes facility guards do a double-take.' },
      { tier: 3, name: 'Flowing Red Cape', desc: 'A wind-whipped cape rippling behind every heroic charge.' },
      { tier: 4, name: 'Pumped Hero Muscles', desc: 'Broader shoulders and bigger arms forged from shattering iron locks.' },
      { tier: 5, name: 'Iron Bracers & Belt', desc: 'Championship star buckle and reinforced wrist guards.' },
      { tier: 6, name: 'Sanctuary Pauldrons', desc: 'Gleaming steel-and-gold shoulder armor and gold-trimmed cape.' },
      { tier: 7, name: 'Mega-Brawn & Heart Crest', desc: 'Towering heroic build topped with a glowing golden heart emblem.' },
      { tier: 8, name: 'Tidal Dive Visor', desc: 'Pressurized ocean visor and hydro-current trail for deep-sea rescues.' },
      { tier: 9, name: 'Legendary Crown & Aura', desc: 'Golden winged crown and radiant energy aura of the ultimate liberator.' }
    ];

    const LEVELS = [
      {
        num: 1,
        short: 'Chickens',
        title: 'Battery Hen House',
        species: 'chicken',
        mazeCols: 5,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 520,
        worldW: 2412,
        worldH: 1292,
        animalCount: 12,
        guardCount: 12,
        shieldGuards: 2,
        gateGuards: 9,
        gateShields: 2,
        gateCaptains: 1,
        floorBg: '#d8d4cc',
        floorLine: '#c5bfb5',
        wallColor: '#5c5955',
        wallTop: '#7a756f',
        ambient: 'cold',
        mission: 'Navigate the maze of battery-cage wings to free 12 frightened hens. You will need the whole flock to overwhelm the guarded final barn gate!',
        special: 'Feather Flurry: Freed chickens swarm through corridors behind you and peck guards dizzy.',
        fact: 'In industrial battery-cage systems, egg-laying hens are kept in stacked wire cages too cramped to spread their wings, perch, or scratch in dirt.',
        reunionTitle: 'Sunlit Clover Meadow',
        reunionBiome: 'meadow',
        reunionText: 'For the first time, all twelve hens spread their wings under open sky, scratching in clover and rushing into the warmth of waiting chicks and roosters.',
        heroEncouragements: [
          'Stretch those wings, friend. Stay right behind me — the exit is ahead!',
          'No more wire floors. Together we will smash that guarded gate wide open!',
          'You are safe with us now. Let us show them how brave a flock can be!',
          'Hold on just a little longer — real sunlight is waiting outside!'
        ],
        animals: [
          { name: 'Pip', cond: 'Cramped & Trembling', trait: 'ruffled', line: 'I have never stood on soft grass... those fluorescent lights never turn off.' },
          { name: 'Clover', cond: 'Bandaged Wing', trait: 'bandaged', line: 'My wing caught on the cage wire when they packed us in. Are we really leaving?' },
          { name: 'Sunny', cond: 'Missing Feathers', trait: 'ruffled', line: 'They grabbed my sisters yesterday. My heart is pounding so fast...' },
          { name: 'Biscuit', cond: 'Shaken & Tired', trait: 'tired', line: 'I forgot what it felt like to turn around without hitting metal bars.' },
          { name: 'Hazel', cond: 'Sore Feet', trait: 'bandaged', line: 'The wire hurt every single step. I will peck every guard who gets near us!' },
          { name: 'Marigold', cond: 'Frightened', trait: 'ruffled', line: 'I heard a loud crack — did you really break the lock just for me?' },
          { name: 'Dottie', cond: 'Exhausted', trait: 'tired', line: 'My chicks were taken across the yard. Please help me run to them!' },
          { name: 'Penny', cond: 'Missing Feathers', trait: 'ruffled', line: 'The guard squad by the east gate is huge — gather all of us first!' },
          { name: 'Ginger', cond: 'Bandaged Leg', trait: 'bandaged', line: 'This corridor maze kept echoing with heavy boots all night long.' },
          { name: 'Peep', cond: 'Trembling', trait: 'tired', line: 'I kept tucking my head under my wing pretending I was in a nest.' },
          { name: 'Nugget', cond: 'Sore Wing', trait: 'bandaged', line: 'Look at that flock following you already! Count me right in!' },
          { name: 'Butter', cond: 'Anxious', trait: 'ruffled', line: 'Free air... green bugs... I am running straight for that doorway!' }
        ]
      },
      {
        num: 2,
        short: 'Ducks',
        title: 'Foie Gras Barn',
        species: 'duck',
        mazeCols: 5,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 520,
        worldW: 2412,
        worldH: 1292,
        animalCount: 12,
        guardCount: 15,
        shieldGuards: 2,
        gateGuards: 11,
        gateShields: 3,
        gateCaptains: 1,
        floorBg: '#cfd6d9',
        floorLine: '#b7c2c7',
        wallColor: '#4e5961',
        wallTop: '#67747e',
        ambient: 'cold',
        mission: 'Wind through the tiled feeding corridors to liberate 12 overfed, exhausted ducks, then charge the fortified pond gate together.',
        special: 'Overfed Recovery: Rescued ducks start heavy, then rally into fierce wind-flapping Splash Quacks!',
        fact: 'On foie gras farms, ducks are confined to cramped pens and repeatedly force-fed far past fullness, leaving them heavy, breathless, and denied water to swim in.',
        reunionTitle: 'Silver Lily Pond',
        reunionBiome: 'pond',
        reunionText: 'Splash by splash, the ducks glide into cool water beside cattails and floating lilies, greeted by bobbing ducklings and joyful quacks.',
        heroEncouragements: [
          'Take a deep breath — no one is forcing another bite on you. Follow me!',
          'Waddle at your own pace, friend. I will clear every guard in our path!',
          'A cool pond is right past those heavily guarded doors. Almost there!',
          'You deserve clean water and open reeds. Let us break free together!'
        ],
        animals: [
          { name: 'Puddles', cond: 'Overfed & Heavy', trait: 'overfed', line: 'Ugh... they kept pushing feed tubes until I could barely stand up.' },
          { name: 'Waddles', cond: 'Overfed & Dizzy', trait: 'overfed', line: 'My belly aches so much... I just want to float in real water again.' },
          { name: 'Reed', cond: 'Dry, Ruffled Feathers', trait: 'ruffled', line: 'We never even get a basin deep enough to dip our heads.' },
          { name: 'Pebble', cond: 'Overfed & Shaken', trait: 'overfed', line: 'Every time boots walked past the stall I hid in the corner.' },
          { name: 'Quackers', cond: 'Bandaged Bill', trait: 'bandaged', line: 'Wait — you are wearing a hero mask! You really came to save us?' },
          { name: 'Willow', cond: 'Overfed & Tired', trait: 'overfed', line: 'I am slow right now, sorry... thank you for not leaving me behind.' },
          { name: 'Misty', cond: 'Anxious', trait: 'tired', line: 'Can you smell the rain outside? My flock must still be down by the reeds!' },
          { name: 'Ripple', cond: 'Overfed & Breathless', trait: 'overfed', line: 'The wardens sealed off the east courtyard with shields. Bring everyone!' },
          { name: 'Drake', cond: 'Bandaged Wing', trait: 'bandaged', line: 'My feathers are dusty and dry, yet my wings can still slap those helmets!' },
          { name: 'Lily', cond: 'Shaken', trait: 'tired', line: 'My little yellow ducklings have not seen me since spring.' },
          { name: 'Cattail', cond: 'Overfed & Sore', trait: 'overfed', line: 'Walking down a real hallway without metal sides feels like a miracle.' },
          { name: 'Splash', cond: 'Ruffled Feathers', trait: 'ruffled', line: 'Twelve angry ducks against one gate squad? Let us go!' }
        ]
      },
      {
        num: 3,
        short: 'Pigs',
        title: 'Industrial Hog Facility',
        species: 'pig',
        mazeCols: 6,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 550,
        worldW: 2802,
        worldH: 1292,
        animalCount: 14,
        guardCount: 30,
        shieldGuards: 5,
        gateGuards: 18,
        gateShields: 5,
        gateCaptains: 3,
        floorBg: '#c9c6c3',
        floorLine: '#b1ada9',
        wallColor: '#56504c',
        wallTop: '#716a64',
        ambient: 'dim',
        mission: 'Weave through the concrete gestation-crate maze to free 14 clever pigs, then lead an unstoppable stampede through the final gate garrison!',
        special: 'Muddy Ram: Pigs pack heavy momentum and bowl whole lines of guards backward during Herd Rallies.',
        fact: 'Pigs are as intelligent and affectionate as dogs, yet intensive hog barns keep mother pigs in metal crates barely wider than their bodies on slatted concrete.',
        reunionTitle: 'Oak Grove & Mud Wallow',
        reunionBiome: 'forest',
        reunionText: 'Tails curling with delight, all fourteen pigs dive into soft oak leaves and cool mud puddles, nuzzling excited piglets under dappled sunlight.',
        heroEncouragements: [
          'The bars are gone! Stretch your legs and charge right alongside me!',
          'They underestimated how smart and strong you are. Let us break the gate!',
          'No more concrete slats. Real earth and shade are waiting outside!',
          'Your piglets are waiting in the trees — rally up and roll!'
        ],
        animals: [
          { name: 'Rosie', cond: 'Stiff & Shaken', trait: 'tired', line: 'I could not even turn around in that crate for months... thank you!' },
          { name: 'Truffle', cond: 'Bandaged Ear', trait: 'bandaged', line: 'The banging doors scared us every morning. My legs feel wobbly!' },
          { name: 'Barnaby', cond: 'Scuffed Hooves', trait: 'bandaged', line: 'Standing on hard slats tore up my hooves, but I can still charge!' },
          { name: 'Maple', cond: 'Lonely & Afraid', trait: 'tired', line: 'I could hear my piglets calling down the aisle and could not reach them.' },
          { name: 'Otis', cond: 'Bruised Side', trait: 'bandaged', line: 'Whoa, awesome cape! Point me at the nearest guard!' },
          { name: 'Peaches', cond: 'Trembling', trait: 'ruffled', line: 'I missed the smell of acorns and cool mud so much.' },
          { name: 'Bramble', cond: 'Exhausted', trait: 'tired', line: 'We kept whispering through the bars hoping someone would open them.' },
          { name: 'Wilbur', cond: 'Overheated', trait: 'overfed', line: 'The air in here is suffocating. Let us knock down that wall together!' },
          { name: 'Acorn', cond: 'Bandaged Snout', trait: 'bandaged', line: 'Every room looks the same in this maze — good thing you are leading!' },
          { name: 'Petunia', cond: 'Shaken', trait: 'ruffled', line: 'A whole squad of wardens is stacked by the exit. We will need every pig!' },
          { name: 'Huckle', cond: 'Overfed & Stiff', trait: 'overfed', line: 'My first real sprint in a year — watch out, helmets!' },
          { name: 'Poppy', cond: 'Sore Back', trait: 'tired', line: 'Thank you for checking the side corridors too. I thought nobody saw me.' },
          { name: 'Chestnut', cond: 'Bandaged Leg', trait: 'bandaged', line: 'I learned how to bump locks, I just needed someone on the outside!' },
          { name: 'Cloverpig', cond: 'Frightened', trait: 'ruffled', line: 'Stay close together! Fourteen strong and nobody turns back!' }
        ]
      },
      {
        num: 4,
        short: 'Goats',
        title: 'Confined Dairy Pen',
        species: 'goat',
        mazeCols: 6,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 550,
        worldW: 2802,
        worldH: 1292,
        animalCount: 14,
        guardCount: 34,
        shieldGuards: 6,
        gateGuards: 21,
        gateShields: 7,
        gateCaptains: 4,
        floorBg: '#d4cfc5',
        floorLine: '#bfb8aa',
        wallColor: '#5c5347',
        wallTop: '#786d5e',
        ambient: 'dim',
        mission: 'Rescue your own kind! Unchain 14 confined goats across the steel-bar corridors, flank the shield squads, and storm the double-captain exit courtyard.',
        special: 'Alpine Headbutt: Fellow goats spring-dash into guards and shatter shield stances during Rallies!',
        fact: 'Goats are curious mountain climbers with tight family bonds. In intensive indoor dairy setups, kids are separated from mothers early and denied rocks to climb.',
        reunionTitle: 'Breezy Alpine Ridge',
        reunionBiome: 'alpine',
        reunionText: 'The freed herd bounds up sun-warmed boulders while baby kids leap in joyous mid-air twists to reunite with their mothers.',
        heroEncouragements: [
          'Friends — your horns were made for mountains, not metal stalls!',
          'Look at these muscles now. No lock in this maze can stop us!',
          'Hit E to rally and break those shield walls at the final gate!',
          'The ridge is calling! Let us climb back to freedom!'
        ],
        animals: [
          { name: 'Summit', cond: 'Bandaged Horn', trait: 'bandaged', line: 'You are the legendary hero everyone whispered about! We are ready!' },
          { name: 'Nutmeg', cond: 'Separated & Sad', trait: 'tired', line: 'They took my little kid away right after sunrise... I have to find him!' },
          { name: 'Crag', cond: 'Sore Ankle', trait: 'bandaged', line: 'That short tether barely let me lie down. Feels good to stretch!' },
          { name: 'Juniper', cond: 'Shaken', trait: 'ruffled', line: 'I hate the shouting in this hallway. Stay close, okay?' },
          { name: 'Pebblehorn', cond: 'Exhausted', trait: 'tired', line: 'I dream about cool mountain wind and wild thyme every single night.' },
          { name: 'Tansy', cond: 'Bandaged Leg', trait: 'bandaged', line: 'My leg hurts a bit, yet seeing your cape gives me strength!' },
          { name: 'Cliff', cond: 'Startled', trait: 'ruffled', line: 'One horn-butt at a time — we are taking this whole gate down!' },
          { name: 'Fern', cond: 'Trembling', trait: 'tired', line: 'I thought we would live under steel roofs forever. Thank you!' },
          { name: 'Ridge', cond: 'Scuffed Hoof', trait: 'bandaged', line: 'Two gold-helmet captains are guarding the exit doors — save a Rally!' },
          { name: 'Thyme', cond: 'Frightened', trait: 'ruffled', line: 'The concrete stalls go on forever in here. Thank goodness you came back!' },
          { name: 'Boulders', cond: 'Stiff Neck', trait: 'tired', line: 'I have been saving my biggest headbutt just for that courtyard wall!' },
          { name: 'Sage', cond: 'Bandaged Ear', trait: 'bandaged', line: 'Look how huge our herd is getting! We can hear each other bleating!' },
          { name: 'Granite', cond: 'Anxious', trait: 'ruffled', line: 'Flank the shield guards when they brace — we have got your back!' },
          { name: 'Meadow', cond: 'Exhausted', trait: 'tired', line: 'Hold on, little kids, your whole family is breaking out tonight!' }
        ]
      },
      {
        num: 5,
        short: 'Sheep',
        title: 'Shearing & Feedlot Shed',
        species: 'sheep',
        mazeCols: 6,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 550,
        worldW: 2802,
        worldH: 1292,
        animalCount: 15,
        guardCount: 38,
        shieldGuards: 7,
        gateGuards: 24,
        gateShields: 8,
        gateCaptains: 4,
        floorBg: '#d7d1c6',
        floorLine: '#c1b9ab',
        wallColor: '#5c5852',
        wallTop: '#78736b',
        ambient: 'cold',
        mission: 'Navigate the labyrinth of dusty shearing chutes to free 15 shivering, nicked sheep. Build a bouncing woolly army to smash through the guarded gate!',
        special: 'Woolly Wave: Your dense flock cushions corridors and bounces rushing guards far backward.',
        fact: 'High-speed commercial shearing pays by volume rather than care, frequently leaving sheep nicked, stressed, and shivering in crowded holding pens.',
        reunionTitle: 'Emerald Rolling Hills',
        reunionBiome: 'hills',
        reunionText: 'Soft fleece catches the warm afternoon breeze as fifteen sheep bound across green meadows right back into a chorus of bleating lambs.',
        heroEncouragements: [
          'Huddle up, friends — you are warm and safe with me now.',
          'Nobody is rushing you down another chute. Follow the star belt!',
          'One sheep gets pushed around — fifteen together move mountains!',
          'Green grass is just past that fortified door — charge!'
        ],
        animals: [
          { name: 'Cloud', cond: 'Patchy & Shivering', trait: 'ruffled', line: 'B-brr... the clippers went so fast and rough I could not stop shaking.' },
          { name: 'Woolly', cond: 'Bandaged Nick', trait: 'bandaged', line: 'They nicked my shoulder and just tossed me into the holding pen.' },
          { name: 'Bramble', cond: 'Frightened', trait: 'tired', line: 'Those electric clippers were so loud my ears are still ringing.' },
          { name: 'Lulu', cond: 'Bandaged Side', trait: 'bandaged', line: 'Are the other lambs really past the gate? I will run as fast as I can!' },
          { name: 'Cotton', cond: 'Cold & Tired', trait: 'ruffled', line: 'They took every bit of my warm coat right before the chilly night.' },
          { name: 'Heather', cond: 'Shaken', trait: 'tired', line: 'Thank you for speaking gently to us. We had forgotten kindness.' },
          { name: 'Fluff', cond: 'Scuffed Knee', trait: 'bandaged', line: 'Let us bounce those wardens right out of our path!' },
          { name: 'Thistle', cond: 'Anxious', trait: 'ruffled', line: 'I will not leave a single friend trapped in those sorting pens!' },
          { name: 'Puff', cond: 'Shivering', trait: 'ruffled', line: 'Stay huddled close — together we keep each other warm and brave!' },
          { name: 'Cloverwool', cond: 'Bandaged Hip', trait: 'bandaged', line: 'The sorting chutes twist back and forth to confuse us.' },
          { name: 'Breeze', cond: 'Exhausted', trait: 'tired', line: 'I smelled fresh clover blowing under the east security gate!' },
          { name: 'Snowdrop', cond: 'Cold & Shaken', trait: 'ruffled', line: 'Whoa, your bracers and belt are shining! You are a real superhero!' },
          { name: 'Mallow', cond: 'Bandaged Neck', trait: 'bandaged', line: 'The exit yard is swarming with wardens — bring the whole flock!' },
          { name: 'Daisyfleece', cond: 'Tired', trait: 'tired', line: 'My lamb will barely recognize me sheared, yet she knows my voice.' },
          { name: 'Nimbus', cond: 'Startled', trait: 'ruffled', line: 'Time to roll over that garrison like a storm cloud!' }
        ]
      },
      {
        num: 6,
        short: 'Cows',
        title: 'Factory Dairy Barn',
        species: 'cow',
        mazeCols: 6,
        mazeRows: 4,
        cellW: 380,
        cellH: 320,
        gateZoneW: 570,
        worldW: 2942,
        worldH: 1372,
        animalCount: 14,
        guardCount: 40,
        shieldGuards: 8,
        gateGuards: 26,
        gateShields: 9,
        gateCaptains: 5,
        hasMilkingRigs: true,
        floorBg: '#cad0d4',
        floorLine: '#b0b8be',
        wallColor: '#48525a',
        wallTop: '#606d77',
        ambient: 'cold',
        mission: 'Move through the stanchion maze smashing 14 automated milking machines to free exhausted dairy cows! Trigger blue rinse-water valves to blast guards back.',
        special: 'Smash Milking Rigs & Hit 6 Rinse Valves (2 inside the final gate yard!). Freed cows unleash Thunder Stampedes.',
        fact: 'Factory-farmed dairy cows are tethered for long hours to automated milking rigs, frequently developing painful swollen joints, exhaustion, and grief when calves are separated.',
        reunionTitle: 'Golden Buttercup Pasture',
        reunionBiome: 'pasture',
        reunionText: 'At last unhooked from the machinery, all fourteen cows gallop with joy across sunlit buttercups straight to their waiting calves.',
        heroEncouragements: [
          'That milking rig is scrap metal now! You belong to yourself again!',
          'Trigger the blue rinse valves to soak those wardens — we are rolling out!',
          'Your joints ache, I know. Lean on the herd — calves are waiting outside!',
          'No more stanchions, no more pumps. Feel the thunder of our hooves!'
        ],
        animals: [
          { name: 'Bella', cond: 'Hurt Knee & Exhausted', trait: 'bandaged', line: 'That machine ran nonstop until my legs gave out... thank you for smashing it!' },
          { name: 'Daisy', cond: 'Sore Joints', trait: 'bandaged', line: 'I called for my calf all week after they led her out the side door.' },
          { name: 'Cloverbell', cond: 'Exhausted', trait: 'tired', line: 'Standing on wet concrete day after day bruised every bone in my body.' },
          { name: 'Mocha', cond: 'Bandaged Shoulder', trait: 'bandaged', line: 'Seeing those hoses snap apart felt like waking up from a nightmare!' },
          { name: 'Buttercup', cond: 'Weary & Shaken', trait: 'tired', line: 'My hooves are aching, yet I still have enough power to smash that door!' },
          { name: 'Patches', cond: 'Hurt Hip', trait: 'bandaged', line: 'Every time we slowed down, the alarm buzzed louder. I am so glad you came.' },
          { name: 'Magnolia', cond: 'Heavy & Tired', trait: 'overfed', line: 'We are gentle by nature — until someone tries to keep us from our babies!' },
          { name: 'Starlight', cond: 'Shaken', trait: 'tired', line: 'Open sky... real buttercups... promise me we are almost there?' },
          { name: 'Bessie', cond: 'Swollen Ankle', trait: 'bandaged', line: 'There are rinse valves inside the east courtyard — spray those shield guards!' },
          { name: 'Cocoa', cond: 'Exhausted', trait: 'tired', line: 'The mechanical humming echoed through every single hall in this barn.' },
          { name: 'Honey', cond: 'Bandaged Leg', trait: 'bandaged', line: 'Thank you for taking down that machine piece by piece!' },
          { name: 'Marshmallow', cond: 'Stiff & Sore', trait: 'tired', line: 'Once all fourteen of us stampede together, no guard line will hold!' },
          { name: 'Dandelion', cond: 'Hurt Knee', trait: 'bandaged', line: 'I just want to lie down on warm, dry grass beside my little calf.' },
          { name: 'Moonbeam', cond: 'Weary', trait: 'overfed', line: 'Your armor gleams like hope! Lead the stampede to the east gate!' }
        ]
      },
      {
        num: 7,
        short: 'Minks',
        title: 'Fur Farm Cages',
        species: 'mink',
        mazeCols: 6,
        mazeRows: 4,
        cellW: 360,
        cellH: 300,
        gateZoneW: 560,
        worldW: 2812,
        worldH: 1292,
        animalCount: 16,
        guardCount: 44,
        shieldGuards: 9,
        gateGuards: 28,
        gateShields: 10,
        gateCaptains: 5,
        floorBg: '#c6cdd4',
        floorLine: '#aeb7c0',
        wallColor: '#3f4954',
        wallTop: '#586675',
        ambient: 'snow',
        mission: 'Search every freezing corridor row of the fur-farm maze to liberate 16 nervous minks, then unleash a lightning pack rush on the fortified gate!',
        special: 'Shadow Dash: Minks zip at blistering speed during rallies, tripping up big guard formations.',
        fact: 'Minks are active, semi-aquatic hunters that roam miles of riverbanks in the wild. On fur farms they spend their lives pacing inside tiny bare wire cages.',
        reunionTitle: 'Pine Riverbank',
        reunionBiome: 'river',
        reunionText: 'Sleek coats glistening, all sixteen minks splash straight into clear mountain currents, tumbling playfully beside mossy rocks and mink kits.',
        heroEncouragements: [
          'Your fur belongs on YOU, nobody else. Come on, fast and free!',
          'The river is right beyond those snow drifts — stay with the pack!',
          'No more pacing back and forth in wire boxes. Run wild!',
          'Zip around their shields and let us shatter this fortified shed gate!'
        ],
        animals: [
          { name: 'Velvet', cond: 'Pacing & Shaken', trait: 'ruffled', line: 'Back and forth, two steps left, two steps right... I thought I would lose my mind.' },
          { name: 'Brook', cond: 'Bandaged Paw', trait: 'bandaged', line: 'My paw got pinched in the frost-covered mesh. I miss swimming so much!' },
          { name: 'Shadow', cond: 'Shivering', trait: 'ruffled', line: 'That golden heart emblem on your chest is glowing! Lead the way!' },
          { name: 'Sable', cond: 'Stressed & Tired', trait: 'tired', line: 'We never even had a hollow log or a puddle of water to hide in.' },
          { name: 'Ripple', cond: 'Bandaged Tail', trait: 'bandaged', line: 'I am tiny, sure, but wait until you see how fast I trip these guards!' },
          { name: 'Cedar', cond: 'Frightened', trait: 'ruffled', line: 'Cold wind blows straight up through the cage floor every winter night.' },
          { name: 'Inky', cond: 'Exhausted', trait: 'tired', line: 'Is there really a pine stream beyond the fence? I can almost hear it!' },
          { name: 'Pebble', cond: 'Sore Paws', trait: 'bandaged', line: 'We are not coats — we are alive! Break the next lock!' },
          { name: 'Moss', cond: 'Anxious', trait: 'ruffled', line: 'Thank you for climbing out here in the snow for little creatures like us.' },
          { name: 'Frosty', cond: 'Shivering', trait: 'ruffled', line: 'The wardens doubled patrol guards around every bend!' },
          { name: 'Pine', cond: 'Bandaged Paw', trait: 'bandaged', line: 'I can slip right under those riot shields when you sound the Rally!' },
          { name: 'Otterpop', cond: 'Restless', trait: 'tired', line: 'First jump I make outside is a belly flop straight into icy stream water!' },
          { name: 'Dusk', cond: 'Frightened', trait: 'ruffled', line: 'Every cage row held another friend calling in the dark.' },
          { name: 'Birch', cond: 'Sore Tail', trait: 'bandaged', line: 'Sixteen speedy minks swarming that gate yard will send them running!' },
          { name: 'Creek', cond: 'Exhausted', trait: 'tired', line: 'Thank you for not skipping the back rooms of this shed.' },
          { name: 'Spark', cond: 'Shaken', trait: 'ruffled', line: 'We are fast, we are together, and nobody cages us again!' }
        ]
      },
      {
        num: 8,
        short: 'Fish',
        title: 'Open-Sea Trawler Zone',
        species: 'fish',
        isOcean: true,
        mazeCols: 6,
        mazeRows: 4,
        cellW: 380,
        cellH: 320,
        gateZoneW: 580,
        worldW: 2952,
        worldH: 1372,
        animalCount: 16,
        trawlerCount: 8,
        guardCount: 34,
        shieldGuards: 0,
        gateGuards: 22,
        gateShields: 0,
        gateCaptains: 5,
        floorBg: '#1b5e7a',
        floorLine: '#23708f',
        wallColor: '#123d52',
        wallTop: '#1c536e',
        ambient: 'ocean',
        mission: 'Swim through the winding reef canyons! Slash 16 drift nets trapping sea life AND disable all 8 industrial trawlers & seafloor crawlers, including the massive fleet guarding the Reef Gate!',
        special: 'CHAOS ×3 Ocean Maze: Wreck 8 Trawlers/Crawlers + 56+ patrol skiffs firing bubble-nets!',
        fact: 'Industrial bottom trawlers ("crawlers") drag heavy gear across the seabed while vast drift nets trap fish, sea turtles, dolphins, and octopuses indiscriminately as bycatch.',
        reunionTitle: 'Sunlit Coral Reef',
        reunionBiome: 'reef',
        reunionText: 'Beams of turquoise sunlight dance across vibrant coral gardens as fish schools, turtles, dolphins, and octopuses swirl back into their families.',
        heroEncouragements: [
          'Snipped clean! Swim wide and help me knock out those trawler engines!',
          'No more seafloor crawlers ruining your reef — let us wreck their gears!',
          'Shake off that nylon net, friend. The whole ocean is yours!',
          'Together, one giant shimmering school can stop the entire gate fleet!'
        ],
        animals: [
          { name: 'Coral', sub: 'clownfish', cond: 'Tangled Fin', trait: 'bandaged', line: 'That invisible nylon net closed around our whole school before we could turn!' },
          { name: 'Shelly', sub: 'turtle', cond: 'Bruised Shell', trait: 'bandaged', line: 'I needed to swim up for air and the trawler mesh held me down... thank you!' },
          { name: 'Echo', sub: 'dolphin', cond: 'Scraped Flipper', trait: 'bandaged', line: 'The engine sonar was deafening! Smash those crawlers so they retreat!' },
          { name: 'Inky', sub: 'octopus', cond: 'Exhausted', trait: 'tired', line: 'The bottom crawler ripped right over my rocky den and dragged me away.' },
          { name: 'Silver', sub: 'salmon', cond: 'Scuffed Scales', trait: 'ruffled', line: 'I was just swimming home upstream when the giant net scooped us up.' },
          { name: 'Glide', sub: 'ray', cond: 'Bandaged Wing', trait: 'bandaged', line: 'Count on my sting-free tail sweep to push those patrol boats back!' },
          { name: 'Finn', sub: 'tuna', cond: 'Breathless', trait: 'tired', line: 'Crowded tight in that bag I could barely keep swimming to breathe.' },
          { name: 'Bubbles', sub: 'seahorse', cond: 'Shaken', trait: 'ruffled', line: 'My kelp forest got tangled in their chains — let us break every crawler!' },
          { name: 'Wave', sub: 'whale', cond: 'Separated Calf', trait: 'tired', line: 'My mother is singing just past the reef gate! Please help us shatter it!' },
          { name: 'Nemoia', sub: 'clownfish', cond: 'Frightened', trait: 'ruffled', line: 'Two massive trawlers and ten patrol skiffs are blocking the Reef Gate!' },
          { name: 'Marina', sub: 'turtle', cond: 'Tangled Flipper', trait: 'bandaged', line: 'Plastic ropes cut right into my flipper while I struggled to dive.' },
          { name: 'Splasher', sub: 'dolphin', cond: 'Stressed', trait: 'tired', line: 'Our pod got split across the coral canyons. Let us rally everyone!' },
          { name: 'Squiggles', sub: 'octopus', cond: 'Bruised Tentacle', trait: 'bandaged', line: 'I tried squeezing through the mesh — my arms got knotted tight!' },
          { name: 'Amber', sub: 'salmon', cond: 'Exhausted', trait: 'tired', line: 'Thank you for slicing through the drift line before the winch pulled up!' },
          { name: 'Skimmer', sub: 'ray', cond: 'Scuffed Wing', trait: 'ruffled', line: 'Gliding right beside you, Captain! Ram those hull plates!' },
          { name: 'Bluebell', sub: 'whale', cond: 'Young & Shaken', trait: 'tired', line: 'When sixteen sea creatures surge together, even trawlers give way!' }
        ]
      },
      {
        num: 9,
        short: 'Zoo Finale',
        title: 'Grand City Zoo',
        species: 'zoo',
        isZoo: true,
        mazeCols: 6,
        mazeRows: 5,
        cellW: 360,
        cellH: 300,
        gateZoneW: 600,
        worldW: 2852,
        worldH: 1592,
        animalCount: 18,
        guardCount: 48,
        shieldGuards: 11,
        gateGuards: 34,
        gateShields: 12,
        gateCaptains: 7,
        floorBg: '#d5d0c4',
        floorLine: '#bfb9aa',
        wallColor: '#4c524b',
        wallTop: '#666e64',
        ambient: 'golden',
        mission: 'The grand finale! Explore the sprawling zoo labyrinth to free all 18 wild animals, survive lockdown waves, and crush the massive 34-guard Harbor Gate garrison to board the PETA Rescue Boat!',
        special: 'Wild Alliance: 18 unique species unite — you will truly need the whole army at the Harbor Gate!',
        fact: 'Wild animals kept in barren concrete zoo enclosures often lose hundreds of miles of natural territory, leading to pacing, loneliness, and stress far from their native habitats.',
        reunionTitle: 'S.S. Compassion — PETA Rescue Boat',
        reunionBiome: 'boat',
        reunionText: 'Cheers erupt along the harbor pier as all eighteen freed animals march aboard the PETA rescue vessel, sailing into the golden sunrise to return to their native habitats around the globe!',
        heroEncouragements: [
          'The PETA boat is waiting at the harbor pier! Let us take you home!',
          'No more painted concrete walls — real wild horizons are ahead!',
          'The Harbor Gate garrison is huge — stay together and rally hard!',
          'Stand tall! Eighteen wild hearts burst the final gate and set sail!'
        ],
        animals: [
          { name: 'Kibo', sub: 'lion', cond: 'Weary & Pacing', trait: 'tired', line: 'I roar at the concrete wall every dusk hoping the savanna answers back.' },
          { name: 'Asha', sub: 'elephant', cond: 'Sore Foot', trait: 'bandaged', line: 'My ankles ache from standing on flat stone. Ready to help you smash the gate!' },
          { name: 'Tallulah', sub: 'giraffe', cond: 'Cramped Neck', trait: 'tired', line: 'The indoor winter stall ceiling barely let me lift my head to see the stars.' },
          { name: 'Milo', sub: 'monkey', cond: 'Lonely & Shaken', trait: 'ruffled', line: 'People kept tapping on the glass all day... I just want real treetops!' },
          { name: 'Frost', sub: 'polarbear', cond: 'Overheated', trait: 'tired', line: 'This painted blue pool is nothing like Arctic sea ice. Lead us to the boat!' },
          { name: 'Ziggy', sub: 'zebra', cond: 'Startled', trait: 'ruffled', line: 'I was built to gallop across miles of plains, not tiny dirt circles!' },
          { name: 'Kong', sub: 'gorilla', cond: 'Bandaged Hand', trait: 'bandaged', line: 'With your heart and my strength, those shield wardens do not stand a chance!' },
          { name: 'Raja', sub: 'tiger', cond: 'Restless', trait: 'ruffled', line: 'Ten steps to the fence, ten steps back... today I run straight forward!' },
          { name: 'Pippin', sub: 'penguin', cond: 'Bandaged Flipper', trait: 'bandaged', line: 'Waddling right behind you, Captain! Point me toward the PETA gangplank!' },
          { name: 'Bamboo', sub: 'panda', cond: 'Tired & Shy', trait: 'overfed', line: 'Real misty bamboo hills... are we truly going home today?' },
          { name: 'Mumbo', sub: 'hippo', cond: 'Dry & Cracked Skin', trait: 'tired', line: 'This shallow concrete tub is not a river! Watch me plow straight through!' },
          { name: 'Tank', sub: 'rhino', cond: 'Bandaged Horn', trait: 'bandaged', line: 'Three gold-helmet captains at the Harbor Gate? Just point my horn at them!' },
          { name: 'Luna', sub: 'wolf', cond: 'Lonely & Pacing', trait: 'ruffled', line: 'A wolf needs a pack and a pine moon — tonight you are my pack!' },
          { name: 'Rusty', sub: 'fox', cond: 'Bandaged Paw', trait: 'bandaged', line: 'They stuck me in a tiny corner exhibit. I will dart circles around the guards!' },
          { name: 'Kodiak', sub: 'bear', cond: 'Weary & Restless', trait: 'tired', line: 'I dream of salmon rivers and deep caves every single autumn.' },
          { name: 'Coraline', sub: 'flamingo', cond: 'Clipped Wing', trait: 'bandaged', line: 'They clipped my feathers so I could not fly south with the lagoon flock.' },
          { name: 'Boomer', sub: 'kangaroo', cond: 'Cramped Legs', trait: 'ruffled', line: 'One real hop and I used to hit the fence! Wait till the wardens feel this kick!' },
          { name: 'Athena', sub: 'owl', cond: 'Tired Eyes', trait: 'tired', line: 'Bright stadium spotlights shine all night here. Ready to fly under real stars!' }
        ]
      }
    ];

    const COMIC_WORDS = ['BONK!', 'POW!', 'WHAM!', 'BAM!', 'BOING!', 'ZAP!'];
    const SMASH_WORDS = ['CRASH!', 'SNAP!', 'CLANG!', 'FREE!', 'SMASH!'];
    const FLEE_QUOTES = ['I quit!', 'Too brave!', 'Retreat!', 'Whoa!!', 'Run away!', 'Not worth it!'];

    // =========================================================================
    // PROCEDURAL WEB AUDIO SFX ENGINE
    // =========================================================================

    class SoundEngine {
      constructor() {
        this.ctx = null;
        this.muted = false;
      }
      unlock() {
        if (this.muted) return;
        try {
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
          }
        } catch (_) {}
      }
      tone(freq, endFreq, dur, type = 'triangle', gainVal = 0.12, delay = 0) {
        if (this.muted || !this.ctx) return;
        try {
          const t = this.ctx.currentTime + delay;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(Math.max(40, freq), t);
          osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), t + dur);
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(gainVal, t + 0.01);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(t);
          osc.stop(t + dur + 0.02);
        } catch (_) {}
      }
      playCharge() {
        this.tone(240, 520, 0.13, 'sawtooth', 0.08);
        this.tone(140, 90, 0.16, 'triangle', 0.1);
      }
      playBonk() {
        this.tone(360, 110, 0.14, 'square', 0.09);
        this.tone(580, 740, 0.09, 'sine', 0.06, 0.03);
      }
      playClang() {
        this.tone(720, 410, 0.11, 'square', 0.06);
        this.tone(1120, 680, 0.09, 'triangle', 0.05);
      }
      playRescue(species) {
        const base = {
          chicken: 660, duck: 480, pig: 320, goat: 420,
          sheep: 390, cow: 195, mink: 740, fish: 560, zoo: 290
        }[species] || 440;
        this.tone(base, base * 1.25, 0.14, 'triangle', 0.11);
        this.tone(base * 1.25, base * 1.5, 0.16, 'sine', 0.1, 0.09);
        this.tone(base * 1.5, base * 2, 0.22, 'sine', 0.09, 0.18);
      }
      playRally() {
        this.tone(330, 330, 0.12, 'triangle', 0.12, 0);
        this.tone(440, 440, 0.12, 'triangle', 0.12, 0.08);
        this.tone(660, 680, 0.28, 'triangle', 0.13, 0.16);
      }
      playSnack() {
        this.tone(520, 880, 0.14, 'sine', 0.1);
      }
      playHurt() {
        this.tone(200, 75, 0.2, 'sawtooth', 0.12);
      }
      playSplash() {
        this.tone(420, 220, 0.25, 'sine', 0.08);
        this.tone(620, 290, 0.22, 'triangle', 0.06, 0.05);
      }
      playDoorBreak() {
        this.tone(150, 48, 0.4, 'sawtooth', 0.16);
        this.tone(330, 660, 0.25, 'triangle', 0.12, 0.15);
        this.tone(495, 990, 0.35, 'sine', 0.12, 0.28);
      }
      playReunion() {
        const notes = [392, 493.88, 587.33, 783.99, 659.25, 783.99];
        notes.forEach((n, i) => this.tone(n, n * 1.01, 0.32, 'sine', 0.09, i * 0.13));
      }
      playAlarm() {
        this.tone(540, 780, 0.16, 'sawtooth', 0.06, 0);
        this.tone(780, 520, 0.16, 'sawtooth', 0.06, 0.17);
      }
      playBola() {
        this.tone(440, 290, 0.1, 'triangle', 0.05);
      }
    }

    const sfx = new SoundEngine();

    // =========================================================================
    // DRAWING HELPERS — HEROES, OUTFITS, ANIMALS, GUARDS, BIOMES, PETA BOAT
    // =========================================================================

    function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
    function dist(ax, ay, bx, by) { return Math.hypot(bx - ax, by - ay); }
    function rand(min, max) { return min + Math.random() * (max - min); }
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

    function resolveCircleRect(ent, rx, ry, rw, rh) {
      const cx = clamp(ent.x, rx, rx + rw);
      const cy = clamp(ent.y, ry, ry + rh);
      const dx = ent.x - cx;
      const dy = ent.y - cy;
      const d2 = dx * dx + dy * dy;
      if (d2 < ent.r * ent.r) {
        const d = Math.sqrt(d2);
        if (d > 0.0001) {
          const overlap = ent.r - d;
          ent.x += (dx / d) * overlap;
          ent.y += (dy / d) * overlap;
        } else {
          // Inside rect center fallback: push toward nearest edge
          const left = ent.x - rx;
          const right = rx + rw - ent.x;
          const top = ent.y - ry;
          const bottom = ry + rh - ent.y;
          const m = Math.min(left, right, top, bottom);
          if (m === left) ent.x = rx - ent.r;
          else if (m === right) ent.x = rx + rw + ent.r;
          else if (m === top) ent.y = ry - ent.r;
          else ent.y = ry + rh + ent.r;
        }
        return true;
      }
      return false;
    }

    function drawShadow(ctx, x, y, rx, ry, alpha = 0.22) {
      ctx.save();
      ctx.fillStyle = `rgba(0,0,0,${alpha})`;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawBandage(ctx, x, y, angle = 0, scale = 1) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.fillStyle = '#fffaf0';
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(-6, -2.5, 12, 5, 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-1, -1.8, 2, 3.6);
      ctx.fillRect(-1.8, -1, 3.6, 2);
      ctx.restore();
    }

    // Draw the Player Hero (Goat, Centaur, or Human) with cumulative Outfit Tier 1..9!
    function drawHeroSprite(ctx, opts) {
      const {
        x, y, angle = 0, heroId = 'goat', tier = 1,
        time = 0, moving = false, charging = false, hitFlash = 0,
        scale = 1, underwater = false
      } = opts;

      const muscle = tier >= 7 ? 1.24 : tier >= 4 ? 1.12 : 1.0;
      const bob = moving ? Math.sin(time * 16) * 2.2 : Math.sin(time * 3.5) * 0.8;
      const stride = moving ? Math.sin(time * 18) * 6 : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Tier 9: Legendary golden pulsing aura
      if (tier >= 9) {
        const pulse = 1 + Math.sin(time * 6) * 0.1;
        const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, 42 * pulse);
        grad.addColorStop(0, 'rgba(250, 204, 21, 0.42)');
        grad.addColorStop(0.6, 'rgba(245, 158, 11, 0.16)');
        grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, 42 * pulse, 0, Math.PI * 2);
        ctx.fill();
        // Orbiting sparkles
        for (let i = 0; i < 4; i++) {
          const a = time * 2.6 + (i * Math.PI) / 2;
          const sx = Math.cos(a) * 30;
          const sy = Math.sin(a) * 26;
          ctx.fillStyle = '#fef08a';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Tier 8 hydro ring underwater
      if (tier >= 8 && underwater) {
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 0, 28 + Math.sin(time * 8) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Charge speed glow
      if (charging) {
        ctx.fillStyle = 'rgba(251, 191, 36, 0.35)';
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!underwater) drawShadow(ctx, 0, 12, 18 * muscle, 10, 0.24);

      ctx.rotate(angle);
      ctx.translate(0, bob * 0.35);

      // Tier 3+: Flowing red hero cape trailing behind (-x)
      if (tier >= 3) {
        const wave = Math.sin(time * (charging ? 28 : moving ? 16 : 6)) * (charging ? 8 : 4.5);
        const capeLen = tier >= 6 ? 34 : 26;
        const capeW = (tier >= 6 ? 19 : 15) * muscle;
        ctx.save();
        ctx.fillStyle = tier >= 9 ? '#b91c1c' : '#dc2626';
        ctx.beginPath();
        ctx.moveTo(-4, -capeW * 0.72);
        ctx.quadraticCurveTo(-capeLen * 0.55, -capeW + wave * 0.5, -capeLen, -capeW * 0.65 + wave);
        ctx.lineTo(-capeLen - 4, wave * 0.6);
        ctx.lineTo(-capeLen, capeW * 0.65 + wave);
        ctx.quadraticCurveTo(-capeLen * 0.55, capeW + wave * 0.5, -4, capeW * 0.72);
        ctx.closePath();
        ctx.fill();
        // Tier 6+: Gold trim along cape edge
        if (tier >= 6) {
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2.4;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Animated feet/hooves
      ctx.fillStyle = heroId === 'human' ? '#292524' : '#3b2f2f';
      if (heroId === 'centaur') {
        ctx.beginPath();
        ctx.ellipse(-12 + stride * 0.6, -10, 5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(-12 - stride * 0.6, 10, 5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(4 - stride * 0.6, -10, 5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(4 + stride * 0.6, 10, 5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.ellipse(-6 + stride * 0.5, -10 * muscle, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.ellipse(-6 - stride * 0.5, 10 * muscle, 4.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main Body by Hero Type
      if (heroId === 'goat') {
        // Tail
        ctx.fillStyle = '#e7dfd3';
        ctx.beginPath();
        ctx.ellipse(-18, Math.sin(time * 10) * 2, 5, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Torso (scales muscularly with tier 4 & 7)
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#f5efe6';
        ctx.strokeStyle = '#57534e';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-2, 0, 17 * (1 + (muscle - 1) * 0.45), 13 * muscle, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tier 4+: Pumped muscular shoulders/biceps
        if (tier >= 4) {
          ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#ece3d5';
          ctx.strokeStyle = '#78716c';
          ctx.lineWidth = 1.6;
          const mr = tier >= 7 ? 8.2 : 6.2;
          ctx.beginPath();
          ctx.arc(5, -13 * muscle * 0.86, mr, 0, Math.PI * 2);
          ctx.arc(5, 13 * muscle * 0.86, mr, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (heroId === 'centaur') {
        // Horse tail
        ctx.strokeStyle = '#3e2723';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-20, 0);
        ctx.quadraticCurveTo(-28, Math.sin(time * 12) * 5, -32, Math.sin(time * 12) * 3);
        ctx.stroke();

        // Equine lower back
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#9a5b32';
        ctx.strokeStyle = '#4a2c18';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-8, 0, 16, 11.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Heroic upper torso
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#0f766e';
        ctx.beginPath();
        ctx.ellipse(5, 0, 10 * muscle, 13 * muscle, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Muscular arms
        ctx.fillStyle = '#e5b895';
        const armR = tier >= 7 ? 7.5 : tier >= 4 ? 6 : 4.5;
        ctx.beginPath();
        ctx.arc(9, -13 * muscle * 0.88, armR, 0, Math.PI * 2);
        ctx.arc(9, 13 * muscle * 0.88, armR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else {
        // Human Ally tunic body
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#2563eb';
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(-1, 0, 12 * muscle, 14 * muscle, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Arms
        ctx.fillStyle = '#e5b895';
        const armR = tier >= 7 ? 7.5 : tier >= 4 ? 6 : 4.6;
        ctx.beginPath();
        ctx.arc(6, -13 * muscle * 0.88, armR, 0, Math.PI * 2);
        ctx.arc(6, 13 * muscle * 0.88, armR, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Gleaming bolt-cutters held forward!
        ctx.save();
        ctx.translate(12, 10 * muscle * 0.85);
        ctx.rotate(charging ? -0.35 : -0.15);
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-5, -2);
        ctx.lineTo(8, 0);
        ctx.moveTo(-5, 3);
        ctx.lineTo(8, 1);
        ctx.stroke();
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.moveTo(7, -3.5);
        ctx.lineTo(15, 0.5);
        ctx.lineTo(7, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Tier 5+: Iron Bracers & Championship Belt
      if (tier >= 5) {
        ctx.fillStyle = '#334155';
        ctx.fillRect(-6, -12.5 * muscle, 4.5, 25 * muscle);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(-3.5, 0, 3.6, 0, Math.PI * 2);
        ctx.fill();
        // Bracers
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(7, -14.5 * muscle, 5, 3.5);
        ctx.fillRect(7, 11 * muscle, 5, 3.5);
      }

      // Tier 6+: Gleaming Shoulder Pauldrons
      if (tier >= 6) {
        ctx.fillStyle = '#94a3b8';
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.ellipse(2, -13.5 * muscle, 7, 5, 0.25, 0, Math.PI * 2);
        ctx.ellipse(2, 13.5 * muscle, 7, 5, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Tier 7+: Glowing Golden Heart-Crest Emblem on back
      if (tier >= 7) {
        ctx.save();
        ctx.translate(-3, 0);
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(-3, 0);
        ctx.bezierCurveTo(-3, -3.5, 0.5, -3.5, 0.5, -1);
        ctx.bezierCurveTo(0.5, -3.5, 4, -3.5, 4, 0);
        ctx.lineTo(0.5, 3.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Tier 1+: Brave Crimson Bandana around neck
      if (tier >= 1) {
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.ellipse(9, 0, 4.2, 9.5, 0, 0, Math.PI * 2);
        ctx.fill();
        // Fluttering knot tails
        const knotWave = Math.sin(time * 14) * 2.5;
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(6, -7);
        ctx.lineTo(-2, -12 + knotWave);
        ctx.moveTo(6, -5);
        ctx.lineTo(-4, -8 + knotWave);
        ctx.stroke();
      }

      // HEAD
      if (heroId === 'goat') {
        // Floppy ears
        ctx.fillStyle = '#e2d7c5';
        ctx.strokeStyle = '#57534e';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(11, -11, 5.5, 2.8, -0.5, 0, Math.PI * 2);
        ctx.ellipse(11, 11, 5.5, 2.8, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Goat head & muzzle
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#faf6f0';
        ctx.beginPath();
        ctx.ellipse(15, 0, 10, 7.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Beard tuft
        ctx.fillStyle = '#d6ccc2';
        ctx.beginPath();
        ctx.moveTo(22, -2);
        ctx.lineTo(27, 0);
        ctx.lineTo(22, 2);
        ctx.closePath();
        ctx.fill();

        // Curved heroic horns! (Golden-tipped at Tier 9!)
        ctx.strokeStyle = tier >= 9 ? '#eab308' : '#78716c';
        ctx.lineWidth = tier >= 6 ? 4 : 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(12, -5.5);
        ctx.quadraticCurveTo(6, -15, 1, -12.5);
        ctx.moveTo(12, 5.5);
        ctx.quadraticCurveTo(6, 15, 1, 12.5);
        ctx.stroke();
      } else {
        // Human / Centaur head
        const hx = heroId === 'centaur' ? 11 : 7;
        ctx.fillStyle = hitFlash > 0 ? '#ffffff' : '#e5b895';
        ctx.strokeStyle = '#5c4033';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(hx, 0, 9.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Hair cap
        ctx.fillStyle = heroId === 'centaur' ? '#3e2723' : '#1f2937';
        ctx.beginPath();
        ctx.arc(hx - 2.2, 0, 8.6, Math.PI * 0.55, Math.PI * 1.45);
        ctx.fill();
      }

      const eyeX = heroId === 'goat' ? 18.5 : heroId === 'centaur' ? 15.5 : 11.5;

      // Tier 2+: Domino Hero Mask!
      if (tier >= 2) {
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.roundRect(eyeX - 3, -7.2, 5.5, 14.4, 2.5);
        ctx.fill();
      }

      // Determined Eyes
      ctx.fillStyle = tier >= 2 ? '#fef08a' : '#111827';
      ctx.beginPath();
      ctx.arc(eyeX, -3.5, 1.8, 0, Math.PI * 2);
      ctx.arc(eyeX, 3.5, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Tier 8+: Heroic Cyan Tidal Dive Visor
      if (tier >= 8) {
        ctx.fillStyle = 'rgba(56, 189, 248, 0.45)';
        ctx.strokeStyle = '#7dd3fc';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(eyeX - 1.5, -8, 6, 16, 3);
        ctx.fill();
        ctx.stroke();
      }

      // Tier 9: Legendary Golden Crown!
      if (tier >= 9) {
        const cx = heroId === 'goat' ? 12 : heroId === 'centaur' ? 9.5 : 5.5;
        ctx.fillStyle = '#facc15';
        ctx.strokeStyle = '#a16207';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx - 3, -6.5);
        ctx.lineTo(cx + 4, -5);
        ctx.lineTo(cx + 1, -2);
        ctx.lineTo(cx + 5.5, 0);
        ctx.lineTo(cx + 1, 2);
        ctx.lineTo(cx + 4, 5);
        ctx.lineTo(cx - 3, 6.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }

    // Draw any species of animal (caged/shaken OR freed/happy OR baby family member!)
    function drawAnimalSprite(ctx, opts) {
      const {
        x, y, angle = 0, species = 'chicken', sub = '',
        trait = 'normal', freed = false, baby = false,
        time = 0, scale = 1, underwater = false
      } = opts;

      const s = scale * (baby ? 0.62 : 1);
      const tremble = !freed ? Math.sin(time * 24 + x) * 1.1 : 0;
      const hop = freed ? Math.abs(Math.sin(time * 10 + y * 0.1)) * 2.8 : 0;
      const fat = trait === 'overfed' && !baby ? (freed ? 1.18 : 1.38) : 1.0;

      ctx.save();
      ctx.translate(x + tremble, y - hop);
      ctx.scale(s, s);

      if (!underwater && !baby) drawShadow(ctx, 0, 9, 12 * fat, 6.5, 0.19);
      ctx.rotate(angle);

      const sp = species === 'fish' || species === 'zoo' ? (sub || species) : species;

      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#3f3f46';

      switch (sp) {
        case 'chicken':
          ctx.fillStyle = trait === 'ruffled' && !freed ? '#e7d7c1' : '#fef3c7';
          ctx.beginPath();
          ctx.ellipse(0, 0, 10, 8 * fat, 0, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          // Wings
          ctx.fillStyle = '#fde68a';
          const flap = freed ? Math.sin(time * 20) * 3 : 0;
          ctx.beginPath();
          ctx.ellipse(-1, -7.5 - flap * 0.5, 5, 2.6, -0.3, 0, Math.PI * 2);
          ctx.ellipse(-1, 7.5 + flap * 0.5, 5, 2.6, 0.3, 0, Math.PI * 2);
          ctx.fill();
          // Red comb + orange beak
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(5, 0, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(9, -2.5); ctx.lineTo(14.5, 0); ctx.lineTo(9, 2.5); ctx.closePath(); ctx.fill();
          break;

        case 'duck':
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.ellipse(-1, 0, 11.5 * (fat * 0.92), 9 * fat, 0, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          if (trait === 'overfed' && !freed) {
            // Rosy strained cheeks showing overfeeding
            ctx.fillStyle = 'rgba(248, 113, 113, 0.45)';
            ctx.beginPath();
            ctx.arc(8, -5.5, 3.2, 0, Math.PI * 2);
            ctx.arc(8, 5.5, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
          // Head
          ctx.fillStyle = baby ? '#fde047' : '#ffffff';
          ctx.beginPath(); ctx.arc(8.5, 0, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Bill
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath(); ctx.ellipse(15.5, 0, 4.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
          break;

        case 'pig':
          // Curly tail
          ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(-13, 0, 2.5, 0, Math.PI * 1.6); ctx.stroke();
          ctx.strokeStyle = '#6b4c57'; ctx.lineWidth = 1.5;
          ctx.fillStyle = '#fbcfe8';
          ctx.beginPath(); ctx.ellipse(0, 0, 13.5, 10.5 * fat, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Ears
          ctx.fillStyle = '#f9a8d4';
          ctx.beginPath();
          ctx.ellipse(8, -8.5, 4, 2.5, -0.5, 0, Math.PI * 2);
          ctx.ellipse(8, 8.5, 4, 2.5, 0.5, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          // Snout
          ctx.beginPath(); ctx.ellipse(14, 0, 3.8, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#9d174d';
          ctx.beginPath(); ctx.arc(14.5, -1.6, 1, 0, Math.PI * 2); ctx.arc(14.5, 1.6, 1, 0, Math.PI * 2); ctx.fill();
          break;

        case 'goat':
          ctx.fillStyle = '#e7dfd5';
          ctx.beginPath(); ctx.ellipse(-1, 0, 12.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#f5f0e8';
          ctx.beginPath(); ctx.ellipse(10.5, 0, 7, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (!baby) {
            ctx.strokeStyle = '#78716c'; ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(8, -4); ctx.lineTo(3, -9.5);
            ctx.moveTo(8, 4); ctx.lineTo(3, 9.5);
            ctx.stroke();
          }
          break;

        case 'sheep':
          // Fluffy puffs (smaller/patchier if caged!)
          ctx.fillStyle = trait === 'ruffled' && !freed ? '#e5e0d8' : '#f8fafc';
          const puffs = trait === 'ruffled' && !freed ? 4 : 6;
          for (let i = 0; i < puffs; i++) {
            const a = (i / puffs) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(Math.cos(a) * 6, Math.sin(a) * 5.2, 6.2, 0, Math.PI * 2);
            ctx.fill(); ctx.stroke();
          }
          ctx.beginPath(); ctx.ellipse(0, 0, 9.5, 8, 0, 0, Math.PI * 2); ctx.fill();
          // Dark face
          ctx.fillStyle = '#3f3f46';
          ctx.beginPath(); ctx.ellipse(11.5, 0, 5.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();
          break;

        case 'cow':
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.ellipse(-1, 0, 16.5, 12.5 * (fat * 0.94), 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Black spots
          ctx.fillStyle = '#1f2937';
          ctx.beginPath();
          ctx.ellipse(-6, -4.5, 5.5, 4, 0.4, 0, Math.PI * 2);
          ctx.ellipse(2, 5.5, 5, 3.5, -0.3, 0, Math.PI * 2);
          ctx.fill();
          // Head & pink muzzle
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.ellipse(14, 0, 8, 6.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fbcfe8';
          ctx.beginPath(); ctx.ellipse(20, 0, 3.6, 5.2, 0, 0, Math.PI * 2); ctx.fill();
          // Small horns
          if (!baby) {
            ctx.fillStyle = '#d6d3d1';
            ctx.beginPath();
            ctx.arc(11, -7.5, 2.2, 0, Math.PI * 2);
            ctx.arc(11, 7.5, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          break;

        case 'mink':
          // Sleek long body + tail
          ctx.fillStyle = '#3b261d';
          ctx.beginPath();
          ctx.ellipse(-11, Math.sin(time * 14) * 2.5, 7, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#4e342e';
          ctx.beginPath(); ctx.ellipse(0, 0, 12, 5.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#5d4037';
          ctx.beginPath(); ctx.ellipse(10.5, 0, 5.2, 4.2, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath(); ctx.arc(14, 0, 1.8, 0, Math.PI * 2); ctx.fill();
          break;

        // Ocean species
        case 'clownfish':
        case 'salmon':
        case 'tuna':
        case 'fish': {
          const swim = Math.sin(time * 16 + x) * 4;
          const bodyCol = sp === 'clownfish' ? '#fb923c' : sp === 'salmon' ? '#f87171' : '#38bdf8';
          ctx.fillStyle = bodyCol;
          ctx.beginPath();
          ctx.moveTo(-9, 0); ctx.lineTo(-16, -6 + swim * 0.5); ctx.lineTo(-16, 6 + swim * 0.5); ctx.closePath();
          ctx.fill();
          ctx.beginPath(); ctx.ellipse(1, 0, 11, 6.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          if (sp === 'clownfish') {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(-3, -5.5, 3, 11);
            ctx.fillRect(4, -5, 2.5, 10);
          }
          break;
        }
        case 'turtle':
          ctx.fillStyle = '#4ade80';
          ctx.beginPath();
          ctx.ellipse(5, -10, 5, 2.8, 0.5, 0, Math.PI * 2);
          ctx.ellipse(5, 10, 5, 2.8, -0.5, 0, Math.PI * 2);
          ctx.ellipse(-7, -8, 4, 2.4, -0.4, 0, Math.PI * 2);
          ctx.ellipse(-7, 8, 4, 2.4, 0.4, 0, Math.PI * 2);
          ctx.arc(12, 0, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#15803d';
          ctx.beginPath(); ctx.ellipse(0, 0, 11.5, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'dolphin':
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath(); ctx.ellipse(-1, 0, 15, 6.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(14, 0, 5, 2.4, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-20, -7); ctx.lineTo(-20, 7); ctx.closePath(); ctx.fill();
          break;

        case 'octopus':
          ctx.strokeStyle = '#c084fc'; ctx.lineWidth = 2.6;
          for (let i = -2; i <= 2; i++) {
            ctx.beginPath();
            ctx.moveTo(-4, i * 2.5);
            ctx.quadraticCurveTo(-11, i * 4.5 + Math.sin(time * 10 + i) * 3, -15, i * 3.5);
            ctx.stroke();
          }
          ctx.fillStyle = '#a855f7'; ctx.strokeStyle = '#581c87'; ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.arc(2, 0, 9.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'ray':
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-22, Math.sin(time * 8) * 3); ctx.stroke();
          ctx.fillStyle = '#64748b';
          ctx.beginPath();
          ctx.moveTo(12, 0); ctx.lineTo(-2, -14); ctx.lineTo(-10, 0); ctx.lineTo(-2, 14); ctx.closePath();
          ctx.fill(); ctx.stroke();
          break;

        case 'seahorse':
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.ellipse(0, 0, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(8, 0, 4.8, 0, Math.PI * 2); ctx.fill();
          ctx.fillRect(11, -1.5, 5, 3);
          break;

        case 'whale':
          ctx.fillStyle = '#3b82f6';
          ctx.beginPath(); ctx.ellipse(0, 0, 17, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-15, 0); ctx.lineTo(-23, -9); ctx.lineTo(-23, 9); ctx.closePath(); ctx.fill();
          break;

        // Zoo species
        case 'lion':
          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.ellipse(-3, 0, 14, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#92400e';
          ctx.beginPath(); ctx.arc(9, 0, 10.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.arc(11, 0, 6.8, 0, Math.PI * 2); ctx.fill();
          break;

        case 'elephant':
          ctx.fillStyle = '#9ca3af';
          ctx.beginPath(); ctx.ellipse(-2, 0, 18, 14.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          // Big ears
          ctx.beginPath();
          ctx.ellipse(8, -13, 6, 8, -0.3, 0, Math.PI * 2);
          ctx.ellipse(8, 13, 6, 8, 0.3, 0, Math.PI * 2);
          ctx.fill(); ctx.stroke();
          // Trunk
          ctx.lineWidth = 5; ctx.strokeStyle = '#9ca3af'; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(14, 0); ctx.quadraticCurveTo(22, Math.sin(time * 7) * 4, 26, 0); ctx.stroke();
          // Ivory tusks
          ctx.strokeStyle = '#fefce8'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(14, -4); ctx.lineTo(20, -7); ctx.moveTo(14, 4); ctx.lineTo(20, 7); ctx.stroke();
          break;

        case 'giraffe':
          ctx.fillStyle = '#fde047';
          ctx.beginPath(); ctx.ellipse(-4, 0, 13, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#a16207';
          ctx.beginPath(); ctx.arc(-6, -3, 3, 0, Math.PI * 2); ctx.arc(-1, 3, 2.8, 0, Math.PI * 2); ctx.fill();
          // Long neck reaching forward
          ctx.fillStyle = '#fde047';
          ctx.fillRect(4, -3.5, 16, 7);
          ctx.beginPath(); ctx.ellipse(21, 0, 5.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'monkey':
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(-9, 0); ctx.quadraticCurveTo(-18, Math.sin(time * 12) * 6, -15, 7); ctx.stroke();
          ctx.fillStyle = '#92400e';
          ctx.beginPath(); ctx.arc(0, 0, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fde68a';
          ctx.beginPath(); ctx.arc(5, 0, 5.5, 0, Math.PI * 2); ctx.fill();
          break;

        case 'polarbear':
          ctx.fillStyle = '#f1f5f9';
          ctx.beginPath(); ctx.ellipse(-1, 0, 16, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(13, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.arc(19.5, 0, 2.2, 0, Math.PI * 2); ctx.fill();
          break;

        case 'zebra':
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.ellipse(-1, 0, 14, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#111827';
          for (let sx = -9; sx <= 6; sx += 5) ctx.fillRect(sx, -8.5, 2.2, 17);
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.ellipse(13, 0, 6.5, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'gorilla':
          ctx.fillStyle = '#1f2937';
          ctx.beginPath(); ctx.ellipse(-1, 0, 14.5, 13.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#6b7280';
          ctx.beginPath(); ctx.ellipse(-3, 0, 8, 9, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#111827';
          ctx.beginPath(); ctx.arc(11, 0, 7, 0, Math.PI * 2); ctx.fill();
          break;

        case 'tiger':
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.ellipse(-1, 0, 15, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#111827';
          for (let sx = -9; sx <= 7; sx += 5.5) ctx.fillRect(sx, -8.5, 2, 17);
          ctx.fillStyle = '#fb923c';
          ctx.beginPath(); ctx.arc(13, 0, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'penguin':
          ctx.fillStyle = '#0f172a';
          ctx.beginPath(); ctx.ellipse(0, 0, 9.5, 8.5, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.ellipse(2.5, 0, 5.5, 5.8, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(8, -2.5); ctx.lineTo(14, 0); ctx.lineTo(8, 2.5); ctx.closePath(); ctx.fill();
          break;

        case 'panda':
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.ellipse(-1, 0, 13.5, 11.5 * fat, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#111827';
          ctx.beginPath();
          ctx.ellipse(2, -10, 4.5, 3.5, 0, 0, Math.PI * 2);
          ctx.ellipse(2, 10, 4.5, 3.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(11, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#111827';
          ctx.beginPath(); ctx.arc(9, -6.5, 2.5, 0, Math.PI * 2); ctx.arc(9, 6.5, 2.5, 0, Math.PI * 2); ctx.fill();
          break;

        case 'hippo':
          ctx.fillStyle = '#64748b';
          ctx.beginPath(); ctx.ellipse(-2, 0, 17, 13.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#94a3b8';
          ctx.beginPath(); ctx.roundRect(9, -8.5, 12, 17, 6); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#334155';
          ctx.beginPath(); ctx.arc(17.5, -3.5, 1.5, 0, Math.PI * 2); ctx.arc(17.5, 3.5, 1.5, 0, Math.PI * 2); ctx.fill();
          break;

        case 'rhino':
          ctx.fillStyle = '#71717a';
          ctx.beginPath(); ctx.ellipse(-2, 0, 17, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(13, 0, 7.5, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#e4e4e7';
          ctx.beginPath(); ctx.moveTo(18, -3); ctx.lineTo(27, 0); ctx.lineTo(18, 3); ctx.closePath(); ctx.fill();
          break;

        case 'wolf':
          ctx.fillStyle = '#6b7280';
          ctx.beginPath(); ctx.ellipse(-14, Math.sin(time * 12) * 2, 6, 3, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#9ca3af';
          ctx.beginPath(); ctx.ellipse(-1, 0, 13.5, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(8, -6.5); ctx.lineTo(20, 0); ctx.lineTo(8, 6.5); ctx.closePath(); ctx.fill(); ctx.stroke();
          break;

        case 'fox':
          ctx.fillStyle = '#ea580c';
          ctx.beginPath(); ctx.ellipse(-14, Math.sin(time * 12) * 2.5, 7, 3.4, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(-19, Math.sin(time * 12) * 2.5, 2.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.ellipse(0, 0, 11.5, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(7, -6); ctx.lineTo(18, 0); ctx.lineTo(7, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
          break;

        case 'bear':
          ctx.fillStyle = '#78350f';
          ctx.beginPath(); ctx.ellipse(-1, 0, 16, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.arc(13, 0, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#b45309';
          ctx.beginPath(); ctx.arc(17.5, 0, 3.4, 0, Math.PI * 2); ctx.fill();
          break;

        case 'flamingo':
          ctx.fillStyle = '#f472b6';
          ctx.beginPath(); ctx.ellipse(-2, 0, 10.5, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(6, 0); ctx.quadraticCurveTo(13, -3, 16, 0); ctx.stroke();
          ctx.fillStyle = '#ec4899';
          ctx.beginPath(); ctx.arc(16, 0, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1f2937';
          ctx.beginPath(); ctx.moveTo(19, -2); ctx.lineTo(24, 0); ctx.lineTo(19, 2); ctx.closePath(); ctx.fill();
          break;

        case 'kangaroo':
          ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-22, 0); ctx.stroke();
          ctx.fillStyle = '#d97706';
          ctx.beginPath(); ctx.ellipse(-1, 0, 12.5, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(11, 0, 6.2, 4.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          break;

        case 'owl':
          ctx.fillStyle = '#92400e';
          ctx.beginPath(); ctx.ellipse(0, 0, 10, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#fef3c7';
          ctx.beginPath(); ctx.arc(6.5, -3.2, 3.2, 0, Math.PI * 2); ctx.arc(6.5, 3.2, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath(); ctx.moveTo(9, -2); ctx.lineTo(13.5, 0); ctx.lineTo(9, 2); ctx.closePath(); ctx.fill();
          break;
      }

      // Eyes (worried droopy when caged, bright determined when freed)
      const ex = (sp === 'cow' || sp === 'giraffe' || sp === 'elephant' || sp === 'whale' || sp === 'hippo' || sp === 'rhino') ? 14 : (sp === 'chicken' || sp === 'penguin' || sp === 'owl' ? 6.5 : 10);
      ctx.fillStyle = '#111827';
      ctx.beginPath();
      ctx.arc(ex, -2.8, 1.5, 0, Math.PI * 2);
      ctx.arc(ex, 2.8, 1.5, 0, Math.PI * 2);
      ctx.fill();
      if (freed) {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(ex + 0.5, -3.1, 0.6, 0, Math.PI * 2);
        ctx.arc(ex + 0.5, 2.5, 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Compassionate bandage detail for injured animals
      if (trait === 'bandaged' && !baby) {
        drawBandage(ctx, -2, -4, 0.35, 0.85);
      }

      ctx.restore();

      // Tiny sweat drop when caged & shaken
      if (!freed && !baby) {
        const dropY = y - 16 + (Math.sin(time * 6 + x) * 2);
        ctx.fillStyle = '#60a5fa';
        ctx.beginPath();
        ctx.arc(x + 9, dropY, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw generic, gender-neutral uniformed facility guard (or patrol boat on Ocean level)
    function drawGuardSprite(ctx, g, time, isOcean) {
      ctx.save();
      ctx.translate(g.x, g.y);

      if (isOcean) {
        // Patrol skiff / drone boat (bigger & gold-trimmed for Gate Captains)
        ctx.rotate(g.angle);
        const sc = g.isCaptain ? 1.24 : 1;
        ctx.scale(sc, sc);
        ctx.fillStyle = g.hitFlash > 0 ? '#ffffff' : (g.isCaptain ? '#1e293b' : '#475569');
        ctx.strokeStyle = g.isCaptain ? '#facc15' : '#1e293b';
        ctx.lineWidth = g.isCaptain ? 2.4 : 2;
        ctx.beginPath();
        ctx.moveTo(20, 0);
        ctx.lineTo(8, -12);
        ctx.lineTo(-18, -11);
        ctx.lineTo(-18, 11);
        ctx.lineTo(8, 12);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Warning beacon stripe
        ctx.fillStyle = g.isCaptain ? '#ef4444' : '#f97316';
        ctx.fillRect(-10, -8, 12, 16);
        // Helmeted crew silhouette (generic round visor helmet)
        ctx.fillStyle = g.isCaptain ? '#facc15' : '#e2e8f0';
        ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(2, -4, 4, 8);
      } else {
        const sc = g.isCaptain ? 1.22 : 1;
        drawShadow(ctx, 0, 11 * sc, 15 * sc, 8.5 * sc, 0.24);
        ctx.rotate(g.angle);
        ctx.scale(sc, sc);
        const waddle = Math.sin(time * 13 + g.id) * 1.6;
        ctx.translate(0, waddle * 0.3);

        // Uniformed corporate coveralls (faceless, gender-neutral)
        ctx.fillStyle = g.hitFlash > 0 ? '#ffffff' : (g.isCaptain ? '#1e293b' : g.hasShield ? '#334155' : '#475569');
        ctx.strokeStyle = g.isCaptain ? '#facc15' : '#1e293b';
        ctx.lineWidth = g.isCaptain ? 2.1 : 1.8;
        ctx.beginPath();
        ctx.ellipse(-1, 0, 12, 13.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // High-vis vest stripes
        ctx.fillStyle = g.isCaptain ? '#ef4444' : g.hasShield ? '#fbbf24' : '#fb923c';
        ctx.fillRect(-6, -9, 3.8, 18);

        // Gloved hands
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(8, -11, 4, 0, Math.PI * 2);
        ctx.arc(8, 11, 4, 0, Math.PI * 2);
        ctx.fill();

        // Shield guard's front barrier
        if (g.hasShield && g.state === 'active') {
          ctx.fillStyle = g.isCaptain ? '#334155' : '#64748b';
          ctx.strokeStyle = g.isCaptain ? '#facc15' : '#cbd5e1';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(12, -16, 6.5, 32, 3);
          ctx.fill();
          ctx.stroke();
        } else if (g.state === 'active') {
          // Soft net-pole / catch stick
          ctx.strokeStyle = g.isCaptain ? '#facc15' : '#94a3b8';
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.moveTo(9, 10); ctx.lineTo(22, 7); ctx.stroke();
        }

        // Generic hard-hat / visored security helmet (color-coded by role)
        ctx.fillStyle = g.isCaptain ? '#facc15' : g.isRanged ? '#06b6d4' : g.isSprinter ? '#f97316' : g.hasShield ? '#1e293b' : '#cbd5e1';
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(2, 0, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        if (g.isSprinter) {
          ctx.fillStyle = '#fef08a';
          ctx.fillRect(-4, -1.8, 10, 3.6);
        }
        // Dark visor
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(5.5, -5.5, 4.5, 11, 2); ctx.fill();
      }

      ctx.restore();

      // Dizzy spinning cartoon stars when stunned / knocked dizzy
      if (g.state === 'dizzy' || g.stunTimer > 0) {
        for (let i = 0; i < 3; i++) {
          const a = time * 8 + (i * Math.PI * 2) / 3;
          const sx = g.x + Math.cos(a) * 14;
          const sy = g.y - 18 + Math.sin(a) * 5;
          ctx.fillStyle = '#facc15';
          ctx.strokeStyle = '#a16207';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Tiny white retreat flag when fleeing!
      if (g.state === 'fleeing') {
        ctx.save();
        ctx.translate(g.x, g.y - 14);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -14); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(12, -11 + Math.sin(time * 20) * 2);
        ctx.lineTo(0, -7);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // HP bar if damaged & active
      if (g.state === 'active' && g.hp < g.maxHp) {
        const bw = 28;
        ctx.fillStyle = 'rgba(15,23,42,0.7)';
        ctx.fillRect(g.x - bw / 2, g.y - 25, bw, 4.5);
        ctx.fillStyle = '#f97316';
        ctx.fillRect(g.x - bw / 2, g.y - 25, bw * clamp(g.hp / g.maxHp, 0, 1), 4.5);
      }
    }

    // =========================================================================
    // MAIN GAME ENGINE STATE
    // =========================================================================

    const LOGICAL_W = 960;
    const LOGICAL_H = 600;

    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const previewCanvas = document.getElementById('previewCanvas');
    const pCtx = previewCanvas.getContext('2d');
    const introHeroCanvas = document.getElementById('introHeroCanvas');
    const iCtx = introHeroCanvas.getContext('2d');
    const dialogPortrait = document.getElementById('dialogPortrait');
    const dCtx = dialogPortrait.getContext('2d');

    const el = {
      headerSubtitle: document.getElementById('headerSubtitle'),
      autoBriefToggle: document.getElementById('autoBriefToggle'),
      muteBtn: document.getElementById('muteBtn'),
      touchToggleBtn: document.getElementById('touchToggleBtn'),
      restartBtn: document.getElementById('restartBtn'),
      menuBtn: document.getElementById('menuBtn'),
      titleOverlay: document.getElementById('titleOverlay'),
      heroChoices: document.getElementById('heroChoices'),
      startCampaignBtn: document.getElementById('startCampaignBtn'),
      previewTierSlider: document.getElementById('previewTierSlider'),
      previewTierBadge: document.getElementById('previewTierBadge'),
      previewGearName: document.getElementById('previewGearName'),
      previewHeroStat: document.getElementById('previewHeroStat'),
      levelGrid: document.getElementById('levelGrid'),
      introOverlay: document.getElementById('introOverlay'),
      introLevelTag: document.getElementById('introLevelTag'),
      introTitle: document.getElementById('introTitle'),
      introMission: document.getElementById('introMission'),
      introOutfitText: document.getElementById('introOutfitText'),
      introSpecialText: document.getElementById('introSpecialText'),
      introFact: document.getElementById('introFact'),
      introHeroSelect: document.getElementById('introHeroSelect'),
      beginLevelBtn: document.getElementById('beginLevelBtn'),
      dialogOverlay: document.getElementById('dialogOverlay'),
      dialogName: document.getElementById('dialogName'),
      dialogCondition: document.getElementById('dialogCondition'),
      dialogAnimalLine: document.getElementById('dialogAnimalLine'),
      dialogHeroLine: document.getElementById('dialogHeroLine'),
      dialogContinueBtn: document.getElementById('dialogContinueBtn'),
      dialogQuickBtn: document.getElementById('dialogQuickBtn'),
      reunionOverlay: document.getElementById('reunionOverlay'),
      reunionTag: document.getElementById('reunionTag'),
      reunionStats: document.getElementById('reunionStats'),
      reunionHeading: document.getElementById('reunionHeading'),
      reunionText: document.getElementById('reunionText'),
      reunionMenuBtn: document.getElementById('reunionMenuBtn'),
      nextLevelBtn: document.getElementById('nextLevelBtn'),
      statusOverlay: document.getElementById('statusOverlay'),
      statusTitle: document.getElementById('statusTitle'),
      statusDesc: document.getElementById('statusDesc'),
      statusPrimaryBtn: document.getElementById('statusPrimaryBtn'),
      statusSecondaryBtn: document.getElementById('statusSecondaryBtn'),
      outfitStatusLine: document.getElementById('outfitStatusLine'),
      touchControls: document.getElementById('touchControls'),
      touchChargeBtn: document.getElementById('touchChargeBtn'),
      touchRallyBtn: document.getElementById('touchRallyBtn')
    };

    const state = {
      mode: 'title', // title | intro | playing | dialog | paused | defeat | doorburst | reunion
      heroId: 'goat',
      levelIdx: 0,
      previewTier: 1,
      time: 0,
      levelElapsed: 0,
      hitStop: 0,
      shake: 0,
      camX: 0,
      camY: 0,
      autoBrief: false,
      dialogOpenedAt: 0,
      activeDialogAnimal: null,
      guardsRouted: 0,
      completedLevels: new Set(),
      // Entities
      player: null,
      walls: [],
      cages: [],
      rigs: [],
      valves: [],
      trawlers: [],
      crates: [],
      snacks: [],
      herd: [],
      guards: [],
      projectiles: [],
      particles: [],
      popups: [],
      rings: [],
      door: null,
      doorBurstTimer: 0,
      trail: [],
      gateZoneX: 1600,
      gateArchYs: [],
      warnedGate: false,
      alarmFlash: 0,
      midWaveSent: false,
      finalWaveSent: false,
      doorWaveSent: false,
      nextGuardId: 0,
      reunionTimer: 0,
      reunionActors: [],
      themeDark: true
    };

    const input = {
      keys: new Set(),
      touchDirs: new Set(),
      mouseX: LOGICAL_W / 2,
      mouseY: LOGICAL_H / 2,
      mouseActive: false
    };

    const darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
    function syncTheme() {
      state.themeDark = darkQuery ? darkQuery.matches : false;
    }
    syncTheme();
    if (darkQuery && darkQuery.addEventListener) {
      darkQuery.addEventListener('change', syncTheme);
    }

    function resizeCanvas() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = LOGICAL_W * dpr;
      canvas.height = LOGICAL_H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Auto-show touch pad on coarse-pointer small screens
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      el.touchControls.classList.remove('hidden');
    }

    // =========================================================================
    // UI SETUP
    // =========================================================================

    function renderHeroPicker() {
      el.heroChoices.innerHTML = '';
      Object.values(HEROES).forEach(h => {
        const selected = state.heroId === h.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = selected ? 'hero-card selected' : 'hero-card';
        btn.innerHTML = `
          <div class="hero-card-top">
            <span class="hero-card-name">${h.name}</span>
            ${selected ? '<span class="hero-card-check">✓</span>' : ''}
          </div>
          <div class="hero-card-tag">${h.tag}</div>
          <p class="hero-card-desc">${h.desc}</p>
        `;
        btn.addEventListener('click', () => {
          sfx.unlock();
          sfx.tone(480, 620, 0.08, 'sine', 0.07);
          state.heroId = h.id;
          el.introHeroSelect.value = h.id;
          updatePreviewMeta();
          renderHeroPicker();
        });
        el.heroChoices.appendChild(btn);
      });
    }

    function renderLevelGrid() {
      el.levelGrid.innerHTML = '';
      LEVELS.forEach((lv, idx) => {
        const done = state.completedLevels.has(idx);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = done ? 'level-btn done' : 'level-btn';
        const chaosTag = idx >= 2 ? ' <span class="chaos-tag">3×</span>' : '';
        btn.innerHTML = `
          <span class="level-num">L${lv.num}${done ? ' ✓' : ''}${chaosTag}</span>
          <span class="level-name">${lv.short}</span>
        `;
        btn.addEventListener('click', () => {
          sfx.unlock();
          openLevelIntro(idx);
        });
        el.levelGrid.appendChild(btn);
      });
    }

    function updatePreviewMeta() {
      const t = OUTFIT_TIERS[state.previewTier - 1];
      const h = HEROES[state.heroId];
      el.previewTierBadge.textContent = `Tier ${t.tier} / 9`;
      el.previewGearName.textContent = t.name;
      el.previewHeroStat.textContent = h.stat;
    }

    function hideAllOverlays() {
      el.titleOverlay.classList.add('hidden');
      el.introOverlay.classList.add('hidden');
      el.dialogOverlay.classList.add('hidden');
      el.reunionOverlay.classList.add('hidden');
      el.statusOverlay.classList.add('hidden');
    }

    function showTitle() {
      state.mode = 'title';
      hideAllOverlays();
      el.titleOverlay.classList.remove('hidden');
      el.restartBtn.classList.add('hidden');
      el.menuBtn.classList.add('hidden');
      el.headerSubtitle.textContent = '9-Level Top-Down Animal Rescue Adventure';
      renderHeroPicker();
      renderLevelGrid();
      updatePreviewMeta();
    }

    function openLevelIntro(idx) {
      state.levelIdx = clamp(idx, 0, LEVELS.length - 1);
      const lv = LEVELS[state.levelIdx];
      const outfit = OUTFIT_TIERS[state.levelIdx];
      state.mode = 'intro';
      hideAllOverlays();
      el.introOverlay.classList.remove('hidden');
      el.restartBtn.classList.remove('hidden');
      el.menuBtn.classList.remove('hidden');

      el.headerSubtitle.textContent = `Level ${lv.num} / 9 · ${lv.title}${state.levelIdx >= 2 ? ' · CHAOS 3×' : ''}`;
      el.introLevelTag.textContent = `LEVEL ${lv.num} OF 9 · ${lv.short.toUpperCase()}${state.levelIdx >= 2 ? ' · HIGH CHAOS (3× DIFFICULTY)' : ''}`;
      el.introTitle.textContent = lv.title;
      el.introMission.textContent = lv.mission + (state.levelIdx >= 2 ? ` (${lv.guardCount + lv.gateGuards}+ guards, ranged bola units, sprinters & lockdown backup waves!)` : '');
      el.introOutfitText.textContent = `Tier ${outfit.tier}: ${outfit.name} — ${outfit.desc}`;
      el.introSpecialText.textContent = lv.special;
      el.introFact.textContent = lv.fact;
      el.introHeroSelect.value = state.heroId;
      el.outfitStatusLine.textContent = `Outfit Tier ${outfit.tier}: ${outfit.name} · Snack crates heal +25 HP`;

      buildLevel(state.levelIdx);
    }

    // =========================================================================
    // LEVEL BUILDER (NON-OVERLAPPING WIDE CORRIDORS)
    // =========================================================================

    // Seeded deterministic PRNG so each level has its own distinct learnable maze
    function mulberry32(seed) {
      let a = seed >>> 0;
      return function() {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    // Fast line-segment vs AABB check for maze line-of-sight
    function segmentHitsRect(x1, y1, x2, y2, rx, ry, rw, rh) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      let tmin = 0;
      let tmax = 1;
      if (Math.abs(dx) < 1e-6) {
        if (x1 < rx || x1 > rx + rw) return false;
      } else {
        let tx1 = (rx - x1) / dx;
        let tx2 = (rx + rw - x1) / dx;
        if (tx1 > tx2) { const tmp = tx1; tx1 = tx2; tx2 = tmp; }
        tmin = Math.max(tmin, tx1);
        tmax = Math.min(tmax, tx2);
        if (tmin > tmax) return false;
      }
      if (Math.abs(dy) < 1e-6) {
        if (y1 < ry || y1 > ry + rh) return false;
      } else {
        let ty1 = (ry - y1) / dy;
        let ty2 = (ry + rh - y1) / dy;
        if (ty1 > ty2) { const tmp = ty1; ty1 = ty2; ty2 = tmp; }
        tmin = Math.max(tmin, ty1);
        tmax = Math.min(tmax, ty2);
        if (tmin > tmax) return false;
      }
      return true;
    }

    function hasLOS(x1, y1, x2, y2, pad = 2) {
      for (let i = 0; i < state.walls.length; i++) {
        const w = state.walls[i];
        if (segmentHitsRect(x1, y1, x2, y2, w.x - pad, w.y - pad, w.w + pad * 2, w.h + pad * 2)) {
          return false;
        }
      }
      return true;
    }

    function buildLevel(idx) {
      const lv = LEVELS[idx];
      const hDef = HEROES[state.heroId];
      const wallT = 46;
      const iWall = 26;
      const cols = lv.mazeCols;
      const rows = lv.mazeRows;
      const cellW = lv.cellW;
      const cellH = lv.cellH;
      const mazeW = cols * cellW;
      const mazeH = rows * cellH;
      const gateZoneW = lv.gateZoneW;
      const W = wallT + mazeW + gateZoneW + wallT;
      const H = wallT + mazeH + wallT;
      lv.worldW = W;
      lv.worldH = H;

      const rng = mulberry32((idx + 1) * 9176 + 1337);
      const cellCenter = (c, r) => ({
        x: wallT + c * cellW + cellW / 2,
        y: wallT + r * cellH + cellH / 2
      });

      state.levelElapsed = 0;
      state.guardsRouted = 0;
      state.hitStop = 0;
      state.shake = 0;
      state.warnedGate = false;
      state.alarmFlash = 0;
      state.midWaveSent = false;
      state.finalWaveSent = false;
      state.doorWaveSent = false;
      state.nextGuardId = 0;
      state.gateZoneX = wallT + mazeW;
      state.projectiles = [];
      state.particles = [];
      state.popups = [];
      state.rings = [];
      state.herd = [];
      state.guards = [];
      state.cages = [];
      state.rigs = [];
      state.valves = [];
      state.trawlers = [];
      state.crates = [];
      state.snacks = [];
      state.activeDialogAnimal = null;

      const startRow = Math.floor(rows / 2);
      const startPos = cellCenter(0, startRow);

      state.player = {
        x: startPos.x - 40,
        y: startPos.y,
        vx: 0,
        vy: 0,
        r: 20,
        angle: 0,
        hp: hDef.maxHp,
        maxHp: hDef.maxHp,
        chargeTimer: 0,
        chargeCooldown: 0,
        chargeDirX: 1,
        chargeDirY: 0,
        rallyCooldown: 0,
        rallyActive: 0,
        invuln: 0,
        slowTimer: 0,
        hitFlash: 0,
        stepTimer: 0
      };
      state.trail = [{ x: state.player.x, y: state.player.y }];

      // Heavily reinforced Exit Door centered on far right wall (scales so full herd shines!)
      const doorH = 196;
      const doorMaxHp = 220 + idx * 35;
      state.door = {
        x: W - wallT - 10,
        y: H / 2 - doorH / 2,
        w: 40,
        h: doorH,
        hp: doorMaxHp,
        maxHp: doorMaxHp,
        unlocked: false,
        broken: false,
        hitFlash: 0,
        bashCooldown: 0
      };

      // Outer perimeter walls (with right-wall opening for the Exit Door)
      state.walls = [
        { x: 0, y: 0, w: W, h: wallT },
        { x: 0, y: H - wallT, w: W, h: wallT },
        { x: 0, y: 0, w: wallT, h: H },
        { x: W - wallT, y: 0, w: wallT, h: H / 2 - doorH / 2 },
        { x: W - wallT, y: H / 2 + doorH / 2, w: wallT, h: H - (H / 2 + doorH / 2) }
      ];

      // Build braided corridor maze via seeded recursive backtracker
      const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
      const openRight = Array.from({ length: rows }, () => Array(cols - 1).fill(false));
      const openDown = Array.from({ length: rows - 1 }, () => Array(cols).fill(false));

      const stack = [[0, startRow]];
      visited[startRow][0] = true;
      let firstNeighbor = null;

      while (stack.length > 0) {
        const [cx, cy] = stack[stack.length - 1];
        const dirs = [];
        if (cx + 1 < cols && !visited[cy][cx + 1]) dirs.push([cx + 1, cy, 'R']);
        if (cx - 1 >= 0 && !visited[cy][cx - 1]) dirs.push([cx - 1, cy, 'L']);
        if (cy + 1 < rows && !visited[cy + 1][cx]) dirs.push([cx, cy + 1, 'D']);
        if (cy - 1 >= 0 && !visited[cy - 1][cx]) dirs.push([cx, cy - 1, 'U']);

        if (dirs.length === 0) {
          stack.pop();
          continue;
        }
        const pickDir = dirs[Math.floor(rng() * dirs.length)];
        const [nx, ny, d] = pickDir;
        if (!firstNeighbor) firstNeighbor = { c: nx, r: ny };
        if (d === 'R') openRight[cy][cx] = true;
        else if (d === 'L') openRight[cy][nx] = true;
        else if (d === 'D') openDown[cy][cx] = true;
        else if (d === 'U') openDown[ny][cx] = true;
        visited[ny][nx] = true;
        stack.push([nx, ny]);
      }

      // Braid maze: open extra loop corridors so combat & flanking feel dynamic
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          if (!openRight[r][c] && rng() < 0.24) openRight[r][c] = true;
        }
      }
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols; c++) {
          if (!openDown[r][c] && rng() < 0.24) openDown[r][c] = true;
        }
      }
      // Reduce overly tedious dead ends
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let deg = 0;
          if (c < cols - 1 && openRight[r][c]) deg++;
          if (c > 0 && openRight[r][c - 1]) deg++;
          if (r < rows - 1 && openDown[r][c]) deg++;
          if (r > 0 && openDown[r - 1][c]) deg++;
          if (deg === 1 && rng() < 0.52) {
            const opts = [];
            if (c < cols - 1 && !openRight[r][c]) opts.push(() => { openRight[r][c] = true; });
            if (c > 0 && !openRight[r][c - 1]) opts.push(() => { openRight[r][c - 1] = true; });
            if (r < rows - 1 && !openDown[r][c]) opts.push(() => { openDown[r][c] = true; });
            if (r > 0 && !openDown[r - 1][c]) opts.push(() => { openDown[r - 1][c] = true; });
            if (opts.length > 0) opts[Math.floor(rng() * opts.length)]();
          }
        }
      }

      const vGap = lv.isOcean ? 184 : 156;
      const hGap = lv.isOcean ? 196 : 168;
      const isRock = !!lv.isOcean;

      // Materialize internal vertical walls (full walls or doorway jambs!)
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols - 1; c++) {
          const wx = wallT + (c + 1) * cellW - iWall / 2;
          const wy = wallT + r * cellH - iWall / 2;
          if (!openRight[r][c]) {
            state.walls.push({ x: wx, y: wy, w: iWall, h: cellH + iWall, rock: isRock });
          } else {
            const stub = (cellH - vGap) / 2 + iWall / 2;
            state.walls.push({ x: wx, y: wy, w: iWall, h: stub, rock: isRock });
            state.walls.push({ x: wx, y: wallT + (r + 1) * cellH - stub + iWall / 2, w: iWall, h: stub, rock: isRock });
          }
        }
      }

      // Materialize internal horizontal walls
      for (let r = 0; r < rows - 1; r++) {
        for (let c = 0; c < cols; c++) {
          const wx = wallT + c * cellW - iWall / 2;
          const wy = wallT + (r + 1) * cellH - iWall / 2;
          if (!openDown[r][c]) {
            state.walls.push({ x: wx, y: wy, w: cellW + iWall, h: iWall, rock: isRock });
          } else {
            const stub = (cellW - hGap) / 2 + iWall / 2;
            state.walls.push({ x: wx, y: wy, w: stub, h: iWall, rock: isRock });
            state.walls.push({ x: wallT + (c + 1) * cellW - stub + iWall / 2, y: wy, w: stub, h: iWall, rock: isRock });
          }
        }
      }

      // Fortified divider wall separating the maze from the Final Gate Courtyard
      const archRows = rows >= 5 ? [1, 3] : [1, 2];
      state.gateArchYs = archRows.map(ar => wallT + ar * cellH + cellH / 2);
      const divX = state.gateZoneX - iWall / 2;
      const archGap = lv.isOcean ? 186 : 162;
      for (let r = 0; r < rows; r++) {
        const wy = wallT + r * cellH - iWall / 2;
        if (archRows.includes(r)) {
          const stub = (cellH - archGap) / 2 + iWall / 2;
          state.walls.push({ x: divX, y: wy, w: iWall + 6, h: stub, rock: isRock, gateWall: true });
          state.walls.push({ x: divX, y: wallT + (r + 1) * cellH - stub + iWall / 2, w: iWall + 6, h: stub, rock: isRock, gateWall: true });
        } else {
          state.walls.push({ x: divX, y: wy, w: iWall + 6, h: cellH + iWall, rock: isRock, gateWall: true });
        }
      }

      // Courtyard bunker cover pillars (wide lanes so big herds sweep through!)
      const bX = state.gateZoneX + 175;
      state.walls.push(
        { x: bX, y: H / 2 - 255, w: 34, h: 96, rock: isRock },
        { x: bX, y: H / 2 + 159, w: 34, h: 96, rock: isRock }
      );

      // Rank all non-spawn maze cells and distribute Cages evenly across every wing!
      const candidateCells = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (c === 0 && r === startRow) continue;
          if (firstNeighbor && c === firstNeighbor.c && r === firstNeighbor.r) continue;
          candidateCells.push({ c, r, key: rng() });
        }
      }
      candidateCells.sort((a, b) => a.key - b.key);

      // Always put 1 starter cage right next to spawn for an immediate early rescue!
      const cageCells = [];
      if (firstNeighbor) cageCells.push(firstNeighbor);
      for (let i = 0; i < candidateCells.length && cageCells.length < lv.animalCount; i++) {
        cageCells.push(candidateCells[i]);
      }

      const zooZones = [
        'Savanna', 'Savanna', 'Savanna', 'Jungle', 'Arctic', 'Savanna',
        'Jungle', 'Jungle', 'Arctic', 'Bamboo', 'Savanna', 'Savanna',
        'Forest', 'Forest', 'Forest', 'Lagoon', 'Savanna', 'Forest'
      ];

      lv.animals.slice(0, lv.animalCount).forEach((aDef, i) => {
        const cell = cageCells[i % cageCells.length];
        const cc = cellCenter(cell.c, cell.r);
        const cx = lv.hasMilkingRigs ? cc.x + 38 : cc.x + (rng() - 0.5) * 44;
        const cy = lv.hasMilkingRigs ? cc.y : cc.y + (rng() - 0.5) * 34;

        const cage = {
          id: i,
          x: cx,
          y: cy,
          r: lv.isOcean ? 30 : 31,
          hp: lv.hasMilkingRigs ? 1 : (lv.isOcean ? 2.1 : 2.3),
          maxHp: lv.hasMilkingRigs ? 1 : (lv.isOcean ? 2.1 : 2.3),
          opened: false,
          hitFlash: 0,
          rigId: lv.hasMilkingRigs ? i : -1,
          species: lv.species,
          sub: aDef.sub || '',
          name: aDef.name,
          cond: aDef.cond,
          trait: aDef.trait,
          line: aDef.line,
          heroLine: lv.heroEncouragements[i % lv.heroEncouragements.length],
          zone: lv.isZoo ? zooZones[i % zooZones.length] : ''
        };
        state.cages.push(cage);

        // Level 6 (Cows): attach Automated Milking Rig cleanly inside the same room!
        if (lv.hasMilkingRigs) {
          state.rigs.push({
            id: i,
            cageId: i,
            x: cc.x - 46,
            y: cc.y,
            r: 22,
            hp: 3.0,
            maxHp: 3.0,
            destroyed: false,
            hitFlash: 0
          });
        }
      });

      // Level 6: 6 Pressurized Rinse Water Valves (4 in maze wings + 2 inside the Final Gate Courtyard!)
      if (lv.hasMilkingRigs) {
        const vSpots = [
          { ...cellCenter(1, 1), dirX: 1, dirY: 0 },
          { ...cellCenter(2, 2), dirX: 0, dirY: -1 },
          { ...cellCenter(3, 1), dirX: 0, dirY: 1 },
          { ...cellCenter(4, 2), dirX: 1, dirY: 0 },
          { x: state.gateZoneX + 125, y: H / 2 - 115, dirX: 1, dirY: 0 },
          { x: state.gateZoneX + 125, y: H / 2 + 115, dirX: 1, dirY: 0 }
        ];
        vSpots.forEach((vs, i) => {
          state.valves.push({
            id: i,
            x: vs.x + (i < 4 ? -78 : 0),
            y: vs.y + (i < 4 ? -68 : 0),
            r: 18,
            dirX: vs.dirX,
            dirY: vs.dirY,
            activeTimer: 0,
            cooldown: 0
          });
        });
      }

      // Level 8 (Fish): 8 Industrial Trawlers / Crawlers (5 in wide reef chambers + 3 guarding the Final Reef Gate!)
      if (lv.isOcean) {
        const freeCells = candidateCells.slice(lv.animalCount - 1);
        const mazeTrawlerSpots = [
          freeCells[0] || { c: 1, r: 0 },
          freeCells[1] || { c: 2, r: 3 },
          freeCells[2] || { c: 4, r: 0 },
          freeCells[3] || { c: 4, r: 3 },
          freeCells[4] || { c: 3, r: 1 }
        ].map((cl, i) => {
          const pt = cellCenter(cl.c, cl.r);
          return { x: pt.x, y: pt.y, kind: i % 2 === 0 ? 'trawler' : 'crawler', patrolR: 48, speed: 0.92 };
        });
        // 3 heavy trawlers/crawlers reinforcing the Final Reef Gate Courtyard
        mazeTrawlerSpots.push(
          { x: state.gateZoneX + 305, y: H / 2 - 265, kind: 'trawler', patrolR: 60, speed: 0.95 },
          { x: state.gateZoneX + 320, y: H / 2, kind: 'crawler', patrolR: 46, speed: 0.85 },
          { x: state.gateZoneX + 305, y: H / 2 + 265, kind: 'trawler', patrolR: 60, speed: 0.92 }
        );
        mazeTrawlerSpots.forEach((td, i) => {
          state.trawlers.push({
            id: i,
            homeX: td.x,
            homeY: td.y,
            x: td.x,
            y: td.y,
            r: 42,
            kind: td.kind,
            patrolR: td.patrolR,
            speed: td.speed,
            phase: i * 1.4,
            angle: 0,
            hp: i >= 5 ? 11.5 : 8.5,
            maxHp: i >= 5 ? 11.5 : 8.5,
            destroyed: false,
            hitFlash: 0
          });
        });
      }

      // Generous Produce Crates tucked into maze corners + 2 staged outside the Final Gate Courtyard
      const mazeCrateCount = 10 + idx;
      for (let i = 0; i < mazeCrateCount; i++) {
        const cCell = candidateCells[(i * 3) % candidateCells.length];
        const cc = cellCenter(cCell.c, cCell.r);
        const cornerX = (i % 2 === 0 ? -1 : 1) * (cellW * 0.28);
        const cornerY = (Math.floor(i / 2) % 2 === 0 ? -1 : 1) * (cellH * 0.26);
        const cr = {
          x: cc.x + cornerX,
          y: cc.y + cornerY,
          r: 17,
          broken: false,
          snackType: lv.isOcean ? 'kelp' : pick(['apple', 'oats', 'carrot', 'berry'])
        };
        state.walls.forEach(w => resolveCircleRect(cr, w.x, w.y, w.w, w.h));
        state.crates.push(cr);
      }
      // 2 guaranteed pre-boss healing crates right outside the courtyard archways
      archRows.forEach(ar => {
        const cc = cellCenter(cols - 1, ar);
        state.crates.push({
          x: state.gateZoneX - 68,
          y: cc.y + (ar === archRows[0] ? -54 : 54),
          r: 17,
          broken: false,
          snackType: lv.isOcean ? 'kelp' : 'apple'
        });
      });

      // 1) Corridor Patrol Guards distributed throughout the maze wings (heavy chaos on L3+!)
      const isChaos = idx >= 2;
      const patrolCells = candidateCells.slice();
      for (let i = 0; i < lv.guardCount; i++) {
        const cell = patrolCells[i % patrolCells.length];
        const cc = cellCenter(cell.c, cell.r);
        const ox = (rng() - 0.5) * (cellW * 0.56);
        const oy = (rng() - 0.5) * (cellH * 0.52);
        const hasShield = !lv.isOcean && i < lv.shieldGuards;
        const isRanged = isChaos && !hasShield && (i % 4 === 1);
        const isSprinter = !hasShield && !isRanged && (isChaos ? (i % 3 === 0) : (i % 6 === 0));
        spawnGuardUnit(cc.x + ox, cc.y + oy, {
          hasShield,
          isRanged,
          isSprinter,
          isCaptain: false,
          isGateGuard: false,
          angle: rng() * Math.PI * 2
        });
      }

      // 2) HEAVILY GUARDED FINAL GATE GARRISON inside the right-hand courtyard!
      const totalGate = lv.gateGuards;
      const gShields = lv.isOcean ? 0 : lv.gateShields;
      const gCaptains = lv.gateCaptains;
      const gRegular = Math.max(0, totalGate - gShields - gCaptains);

      // Front line: Layered Shield Wall bracing toward both archways
      for (let i = 0; i < gShields; i++) {
        const frac = gShields === 1 ? 0.5 : i / (gShields - 1);
        const gy = clamp(H / 2 - 360 + frac * 720, wallT + 68, H - wallT - 68);
        const gx = state.gateZoneX + 235 + (i % 2) * 32;
        spawnGuardUnit(gx, gy, { hasShield: true, isGateGuard: true });
      }
      // Mid lines: Dense 3-rank battalion of regular, sprinter & ranged bola guards
      for (let i = 0; i < gRegular; i++) {
        const ranks = gRegular >= 12 ? 3 : 2;
        const colI = i % ranks;
        const rowI = Math.floor(i / ranks);
        const rowN = Math.ceil(gRegular / ranks);
        const frac = rowN <= 1 ? 0.5 : rowI / (rowN - 1);
        const gy = H / 2 - 420 + frac * 840 + ((colI - 1) * 20);
        const gx = state.gateZoneX + 295 + colI * 52;
        const isRanged = isChaos && colI === ranks - 1 && (rowI % 2 === 0);
        const isSprinter = isChaos && !isRanged && colI === 0 && (rowI % 2 === 1);
        spawnGuardUnit(gx, clamp(gy, wallT + 66, H - wallT - 66), {
          hasShield: false,
          isRanged,
          isSprinter,
          isGateGuard: true
        });
      }
      // Inner command line: Tough Elite Gate Captains right before the Exit Door!
      for (let i = 0; i < gCaptains; i++) {
        const frac = gCaptains === 1 ? 0.5 : i / (gCaptains - 1);
        const spreadY = Math.min(H - wallT * 2 - 140, (gCaptains - 1) * 95);
        const gy = H / 2 - spreadY / 2 + frac * spreadY;
        const gx = W - wallT - 96 - (i % 2) * 32;
        spawnGuardUnit(gx, gy, {
          hasShield: !lv.isOcean && (i % 2 === 0),
          isCaptain: true,
          isRanged: idx >= 3,
          isGateGuard: true
        });
      }

      // Snap camera on player
      state.camX = clamp(state.player.x - LOGICAL_W / 2, 0, Math.max(0, W - LOGICAL_W));
      state.camY = clamp(state.player.y - LOGICAL_H / 2, 0, Math.max(0, H - LOGICAL_H));
    }

    // Spawn a single generic uniformed facility guard (also used by lockdown backup waves!)
    function spawnGuardUnit(gx, gy, opts = {}) {
      const idx = state.levelIdx;
      const isChaos = idx >= 2;
      const hpMult = idx >= 5 ? 1.62 : isChaos ? 1.38 : 1.08;
      const spdMult = idx >= 5 ? 1.32 : isChaos ? 1.22 : 1.05;
      const hasShield = !!opts.hasShield;
      const isCaptain = !!opts.isCaptain;
      const isRanged = !!opts.isRanged;
      const isSprinter = !!opts.isSprinter;
      const isGateGuard = !!opts.isGateGuard;

      const rawHp = isCaptain
        ? (13.0 + idx * 1.15)
        : hasShield
          ? (6.8 + idx * 0.5)
          : isSprinter
            ? (3.1 + idx * 0.25)
            : (3.9 + idx * 0.32);
      const baseHp = rawHp * hpMult;
      const rawSpd = isSprinter
        ? (162 + idx * 4.5)
        : isCaptain
          ? (116 + idx * 3.0)
          : hasShield
            ? (106 + idx * 2.8)
            : isRanged
              ? (115 + idx * 2.8)
              : (128 + idx * 3.8);

      const g = {
        id: state.nextGuardId++,
        x: gx,
        y: gy,
        homeX: gx,
        homeY: gy,
        lastSeenX: opts.alertX != null ? opts.alertX : gx,
        lastSeenY: opts.alertY != null ? opts.alertY : gy,
        chaseMem: opts.alertX != null ? 5.5 : 0,
        vx: 0,
        vy: 0,
        r: isCaptain ? 20 : 16,
        angle: opts.angle != null ? opts.angle : (isGateGuard ? Math.PI : rand(0, Math.PI * 2)),
        hp: baseHp,
        maxHp: baseHp,
        speed: rawSpd * spdMult,
        hasShield,
        isCaptain,
        isRanged,
        isSprinter,
        isGateGuard,
        state: 'active', // active | dizzy | fleeing | gone
        dizzyTimer: 0,
        stunTimer: 0,
        attackCd: rand(0.15, 0.6),
        shootCd: rand(1.1, 2.5),
        hitFlash: 0,
        patrolAngle: rand(0, Math.PI * 2)
      };
      state.walls.forEach(w => resolveCircleRect(g, w.x, w.y, w.w, w.h));
      state.guards.push(g);
      return g;
    }

    function spawnReinforcementWave(label, count, inCourtyard = false) {
      const lv = LEVELS[state.levelIdx];
      const p = state.player;
      state.alarmFlash = 2.4;
      sfx.playAlarm();
      spawnPopup(p.x, p.y - 54, label, '#f87171', 18);

      for (let i = 0; i < count; i++) {
        const archY = state.gateArchYs[i % state.gateArchYs.length] || lv.worldH / 2;
        const sx = inCourtyard
          ? lv.worldW - 115 - (i % 3) * 38
          : state.gateZoneX - 45;
        const sy = inCourtyard
          ? clamp(lv.worldH / 2 + ((i - count / 2) * 58), 90, lv.worldH - 90)
          : clamp(archY + rand(-42, 42), 90, lv.worldH - 90);
        const isCaptain = inCourtyard && i === 0 && state.levelIdx >= 3;
        const isRanged = !isCaptain && (i % 3 === 1);
        const isSprinter = !isCaptain && !isRanged;
        spawnGuardUnit(sx, sy, {
          isCaptain,
          isRanged,
          isSprinter,
          hasShield: isCaptain && !lv.isOcean,
          isGateGuard: inCourtyard,
          alertX: p.x,
          alertY: p.y
        });
        spawnParticles(sx, sy, '#ef4444', 6, 110, 3.5, 0.35);
      }
    }

    // =========================================================================
    // EFFECTS HELPERS
    // =========================================================================

    function spawnParticles(x, y, color, count = 10, speed = 150, size = 4, life = 0.45) {
      for (let i = 0; i < count; i++) {
        const a = rand(0, Math.PI * 2);
        const sp = rand(speed * 0.35, speed);
        state.particles.push({
          x, y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          color,
          size: rand(size * 0.6, size * 1.3),
          life: rand(life * 0.6, life),
          maxLife: life
        });
      }
    }

    function spawnPopup(x, y, text, color = '#fef08a', size = 15) {
      state.popups.push({
        x, y,
        vy: -48,
        text,
        color,
        size,
        life: 0.78,
        maxLife: 0.78
      });
    }

    function spawnRing(x, y, color, maxR = 110, life = 0.36) {
      state.rings.push({ x, y, color, r: 14, maxR, life, maxLife: life });
    }

    // =========================================================================
    // GAMEPLAY ACTIONS: CHARGE, RALLY, FREE ANIMAL, DAMAGE GUARD
    // =========================================================================

    function triggerCharge() {
      if (state.mode !== 'playing') return;
      const p = state.player;
      if (p.chargeCooldown > 0) return;
      const hDef = HEROES[state.heroId];

      let dx = 0, dy = 0;
      if (input.keys.has('KeyW') || input.keys.has('ArrowUp') || input.touchDirs.has('up')) dy -= 1;
      if (input.keys.has('KeyS') || input.keys.has('ArrowDown') || input.touchDirs.has('down')) dy += 1;
      if (input.keys.has('KeyA') || input.keys.has('ArrowLeft') || input.touchDirs.has('left')) dx -= 1;
      if (input.keys.has('KeyD') || input.keys.has('ArrowRight') || input.touchDirs.has('right')) dx += 1;

      if (dx === 0 && dy === 0) {
        dx = Math.cos(p.angle);
        dy = Math.sin(p.angle);
      } else {
        const len = Math.hypot(dx, dy);
        dx /= len; dy /= len;
      }

      p.chargeDirX = dx;
      p.chargeDirY = dy;
      p.angle = Math.atan2(dy, dx);
      p.chargeTimer = 0.21;
      p.chargeCooldown = 0.42;
      p.vx = dx * hDef.chargeSpeed;
      p.vy = dy * hDef.chargeSpeed;
      sfx.playCharge();
      spawnParticles(p.x - dx * 16, p.y - dy * 16, '#fde68a', 7, 110, 4, 0.28);
      spawnRing(p.x, p.y, 'rgba(250, 204, 21, 0.65)', state.heroId === 'centaur' ? 68 : 52, 0.22);

      // Immediate melee arc check in front of player for snappy feedback
      performStrikeArea(p.x + dx * 26, p.y + dy * 26, state.heroId === 'centaur' ? 54 : 44, true);
    }

    function triggerRally() {
      if (state.mode !== 'playing') return;
      const p = state.player;
      if (p.rallyCooldown > 0) return;
      const hDef = HEROES[state.heroId];

      p.rallyCooldown = state.levelIdx >= 2 ? 4.3 : 3.6;
      p.rallyActive = 3.1 * hDef.rallyBoost;
      sfx.playRally();
      spawnRing(p.x, p.y, '#facc15', 260, 0.45);
      spawnPopup(p.x, p.y - 30, state.herd.length > 0 ? `HERD RALLY! (×${state.herd.length})` : 'HEROIC CALL!', '#fde047', 17);

      // Briefly startle close guards within line of sight
      state.guards.forEach(g => {
        if (g.state === 'active' && dist(p.x, p.y, g.x, g.y) < 195 && hasLOS(p.x, p.y, g.x, g.y)) {
          g.stunTimer = Math.max(g.stunTimer, g.isCaptain ? 0.8 : 1.25);
          const a = Math.atan2(g.y - p.y, g.x - p.x);
          g.vx += Math.cos(a) * (g.isCaptain ? 110 : 195);
          g.vy += Math.sin(a) * (g.isCaptain ? 110 : 195);
        }
      });

      // Energize every freed animal
      state.herd.forEach(a => {
        a.rallyBoost = 3.4 * hDef.rallyBoost;
        spawnParticles(a.x, a.y - 8, '#fde047', 3, 60, 2.5, 0.35);
      });
    }

    function damageGuard(g, dmg, fromX, fromY, knock = 240, bypassShield = false) {
      if (g.state !== 'active') return;
      const ang = Math.atan2(g.y - fromY, g.x - fromX);

      // Shield guard front block check
      if (g.hasShield && !bypassShield && g.stunTimer <= 0) {
        const hitFromAngle = Math.atan2(fromY - g.y, fromX - g.x);
        const diff = Math.abs(Math.atan2(Math.sin(hitFromAngle - g.angle), Math.cos(hitFromAngle - g.angle)));
        if (diff < 1.0) {
          dmg *= 0.35;
          knock *= 0.45;
          sfx.playClang();
          spawnPopup(g.x, g.y - 24, 'SHIELD! FLANK!', '#cbd5e1', 12);
          spawnParticles(g.x + Math.cos(g.angle) * 14, g.y + Math.sin(g.angle) * 14, '#e2e8f0', 6, 120, 3, 0.25);
        }
      }

      g.hp -= dmg;
      g.hitFlash = 0.13;
      g.stunTimer = Math.max(g.stunTimer, g.isCaptain ? 0.16 : 0.28);
      const kbScale = g.isCaptain ? 0.55 : 1.0;
      g.vx += Math.cos(ang) * knock * kbScale;
      g.vy += Math.sin(ang) * knock * kbScale;
      state.shake = Math.max(state.shake, 3.0);
      sfx.playBonk();
      spawnParticles(g.x, g.y, '#fef08a', 6, 150, 3.6, 0.3);

      if (g.hp <= 0) {
        g.state = 'dizzy';
        g.dizzyTimer = 0.85;
        state.guardsRouted += 1;
        state.hitStop = state.levelIdx >= 2 ? 0.015 : 0.025;
        state.shake = Math.max(state.shake, g.isCaptain ? 7.5 : 4.5);
        spawnPopup(g.x, g.y - 26, g.isCaptain ? 'CAPTAIN KO!!' : pick(COMIC_WORDS), '#facc15', g.isCaptain ? 20 : 17);
        spawnParticles(g.x, g.y, '#fbbf24', g.isCaptain ? 18 : 10, 200, 4.2, 0.4);
        // Drop healing snack (rarer on L3+ chaos levels; always drops from Gate Captains!)
        const dropChance = state.levelIdx >= 2 ? 0.22 : 0.38;
        if (g.isCaptain || Math.random() < dropChance) {
          state.snacks.push({
            x: g.x,
            y: g.y,
            r: 12,
            type: LEVELS[state.levelIdx].isOcean ? 'kelp' : pick(['apple', 'carrot', 'berry']),
            bob: rand(0, 6)
          });
        }
      }
    }

    function openCage(cage) {
      if (cage.opened) return;
      const lv = LEVELS[state.levelIdx];
      cage.opened = true;
      state.shake = 0; // Keep camera steady when freeing an animal
      state.hitStop = 0;
      sfx.playRescue(lv.species);
      spawnParticles(cage.x, cage.y, lv.isOcean ? '#7dd3fc' : '#facc15', 18, 210, 4.5, 0.55);
      spawnPopup(cage.x, cage.y - 32, 'FREED!', '#4ade80', 18);
      spawnRing(cage.x, cage.y, '#4ade80', 84, 0.35);

      const ally = {
        id: cage.id,
        x: cage.x,
        y: cage.y,
        vx: 0,
        vy: 0,
        r: (lv.species === 'cow' || cage.sub === 'elephant' || cage.sub === 'hippo' || cage.sub === 'rhino') ? 15.5 : 12,
        angle: 0,
        species: lv.species,
        sub: cage.sub,
        trait: cage.trait,
        name: cage.name,
        cond: cage.cond,
        attackCd: rand(0.1, 0.4),
        rallyBoost: 1.5,
        trailIdx: Math.max(0, state.trail.length - 1),
        speed: lv.species === 'mink' ? 295 : (cage.trait === 'overfed' ? 205 : 245)
      };
      state.herd.push(ally);

      checkDoorUnlock();

      // CHAOS ESCALATION on Levels 3+: breaking cages alerts nearby corridor patrols & triggers backup waves!
      if (state.levelIdx >= 2) {
        state.guards.forEach(g => {
          if (g.state === 'active' && !g.isGateGuard && dist(g.x, g.y, cage.x, cage.y) < 640) {
            g.lastSeenX = cage.x;
            g.lastSeenY = cage.y;
            g.chaseMem = Math.max(g.chaseMem, 4.5);
          }
        });
        const freedNow = state.cages.filter(c => c.opened).length;
        if (!state.midWaveSent && freedNow >= Math.ceil(lv.animalCount * 0.5)) {
          state.midWaveSent = true;
          spawnReinforcementWave('ALARM! BACKUP SQUAD INBOUND!', 4 + state.levelIdx, false);
        } else if (!state.finalWaveSent && freedNow >= lv.animalCount) {
          state.finalWaveSent = true;
          spawnReinforcementWave('LOCKDOWN! GATE REINFORCED!', 5 + state.levelIdx, true);
        }
      }

      // Open heartfelt rescue dialog (unless Quick Dialog auto-brief is toggled on!)
      if (state.autoBrief) {
        spawnPopup(cage.x, cage.y - 52, `${cage.name}: "Thank you!" ♥`, '#ffffff', 13);
      } else {
        openRescueDialog(cage);
      }
    }

    function openRescueDialog(cage) {
      state.mode = 'dialog';
      state.shake = 0;
      state.hitStop = 0;
      state.activeDialogAnimal = cage;
      state.dialogOpenedAt = performance.now();
      if (state.player) {
        state.player.chargeTimer = 0;
        state.player.vx *= 0.15;
        state.player.vy *= 0.15;
      }
      el.dialogName.textContent = `${cage.name} the ${formatSpeciesLabel(cage.species, cage.sub)}`;
      el.dialogCondition.textContent = cage.cond;
      el.dialogAnimalLine.textContent = `"${cage.line}"`;
      el.dialogHeroLine.textContent = `${HEROES[state.heroId].name}: "${cage.heroLine}"`;
      el.dialogOverlay.classList.remove('hidden');
      drawDialogPortrait();
    }

    function closeRescueDialog() {
      if (state.mode !== 'dialog') return;
      if (performance.now() - state.dialogOpenedAt < 220) return;
      el.dialogOverlay.classList.add('hidden');
      state.activeDialogAnimal = null;
      state.shake = 0;
      if (state.player) {
        state.player.invuln = Math.max(state.player.invuln, 0.55);
      }
      state.mode = 'playing';
      sfx.tone(520, 740, 0.09, 'sine', 0.06);
    }

    function formatSpeciesLabel(species, sub) {
      const map = {
        chicken: 'Hen', duck: 'Duck', pig: 'Pig', goat: 'Goat',
        sheep: 'Sheep', cow: 'Cow', mink: 'Mink',
        clownfish: 'Clownfish', turtle: 'Sea Turtle', dolphin: 'Dolphin',
        octopus: 'Octopus', salmon: 'Salmon', ray: 'Manta Ray',
        tuna: 'Tuna', seahorse: 'Seahorse', whale: 'Whale Calf',
        lion: 'Lion', elephant: 'Elephant', giraffe: 'Giraffe',
        monkey: 'Chimpanzee', polarbear: 'Polar Bear', zebra: 'Zebra',
        gorilla: 'Gorilla', tiger: 'Tiger', penguin: 'Penguin', panda: 'Panda',
        hippo: 'Hippo', rhino: 'Rhino', wolf: 'Wolf', fox: 'Fox',
        bear: 'Grizzly Bear', flamingo: 'Flamingo', kangaroo: 'Kangaroo', owl: 'Owl'
      };
      return map[sub || species] || 'Friend';
    }

    function checkDoorUnlock() {
      const allFreed = state.cages.every(c => c.opened);
      const allTrawlers = state.trawlers.every(t => t.destroyed);
      if (allFreed && allTrawlers && !state.door.unlocked) {
        state.door.unlocked = true;
        sfx.playRally();
        spawnPopup(state.player.x, state.player.y - 42, 'CHARGE THE EXIT DOOR!!', '#facc15', 19);
      }
    }

    function performStrikeArea(sx, sy, radius, isDirectBurst = false) {
      const hDef = HEROES[state.heroId];
      const lv = LEVELS[state.levelIdx];
      const dmg = hDef.chargePower * (isDirectBurst ? 1.0 : 0.45);
      const cageDmg = hDef.cageDamage * (isDirectBurst ? 1.0 : 0.45);

      // Hit guards
      state.guards.forEach(g => {
        if (g.state !== 'active') return;
        if (!isDirectBurst && g.hitFlash > 0.05) return;
        if (dist(sx, sy, g.x, g.y) < radius + g.r) {
          damageGuard(g, dmg, state.player.x, state.player.y, isDirectBurst ? 320 : 210, false);
        }
      });

      // Hit milking rigs (Level 6)
      state.rigs.forEach(rig => {
        if (rig.destroyed) return;
        if (!isDirectBurst && rig.hitFlash > 0.05) return;
        if (dist(sx, sy, rig.x, rig.y) < radius + rig.r) {
          rig.hp -= cageDmg;
          rig.hitFlash = 0.14;
          sfx.playClang();
          spawnParticles(rig.x, rig.y, '#94a3b8', 8, 160, 3.5, 0.35);
          if (rig.hp <= 0) {
            rig.destroyed = true;
            state.shake = 0;
            spawnPopup(rig.x, rig.y - 26, 'SHUT DOWN!', '#38bdf8', 15);
            spawnParticles(rig.x, rig.y, '#facc15', 16, 220, 4.5, 0.5);
            const cowCage = state.cages.find(c => c.id === rig.cageId);
            if (cowCage && !cowCage.opened) openCage(cowCage);
          } else {
            state.shake = Math.max(state.shake, 4.5);
          }
        }
      });

      // Hit rinse water valves (Level 6)
      state.valves.forEach(v => {
        if (v.cooldown <= 0 && dist(sx, sy, v.x, v.y) < radius + v.r) {
          v.activeTimer = 4.2;
          v.cooldown = 7.0;
          sfx.playSplash();
          spawnPopup(v.x, v.y - 24, 'RINSE BLAST!', '#38bdf8', 15);
          spawnRing(v.x, v.y, '#38bdf8', 70, 0.3);
        }
      });

      // Hit cages / drift nets
      state.cages.forEach(cage => {
        if (cage.opened) return;
        if (!isDirectBurst && cage.hitFlash > 0.05) return;
        if (dist(sx, sy, cage.x, cage.y) < radius + cage.r) {
          if (lv.hasMilkingRigs) {
            const rig = state.rigs.find(r => r.id === cage.rigId);
            if (rig && !rig.destroyed) {
              if (isDirectBurst) spawnPopup(rig.x, rig.y - 30, 'SMASH RIG FIRST!', '#fbbf24', 12);
              return;
            }
          }
          cage.hp -= cageDmg;
          cage.hitFlash = 0.14;
          sfx.playClang();
          spawnParticles(cage.x, cage.y, lv.isOcean ? '#cbd5e1' : '#e5e7eb', 7, 130, 3, 0.28);
          if (cage.hp <= 0) {
            state.shake = 0;
            openCage(cage);
          } else if (isDirectBurst) {
            state.shake = Math.max(state.shake, 3.5);
            spawnPopup(cage.x, cage.y - 28, pick(SMASH_WORDS), '#e2e8f0', 13);
          }
        }
      });

      // Hit Ocean Trawlers / Crawlers (Level 8)
      state.trawlers.forEach(t => {
        if (t.destroyed) return;
        if (!isDirectBurst && t.hitFlash > 0.05) return;
        if (dist(sx, sy, t.x, t.y) < radius + t.r) {
          t.hp -= cageDmg * 0.95;
          t.hitFlash = 0.15;
          state.shake = Math.max(state.shake, 7);
          sfx.playClang();
          spawnParticles(t.x, t.y, '#fb923c', 10, 190, 4.2, 0.4);
          if (t.hp <= 0) {
            t.destroyed = true;
            state.hitStop = 0.04;
            state.shake = Math.max(state.shake, 12);
            sfx.playDoorBreak();
            spawnPopup(t.x, t.y - 34, t.kind === 'crawler' ? 'CRAWLER WRECKED!' : 'TRAWLER DISABLED!', '#38bdf8', 17);
            spawnParticles(t.x, t.y, '#e2e8f0', 22, 240, 6, 0.7);
            checkDoorUnlock();
          }
        }
      });

      // Hit produce crates
      state.crates.forEach(cr => {
        if (cr.broken) return;
        if (dist(sx, sy, cr.x, cr.y) < radius + cr.r) {
          cr.broken = true;
          sfx.playClang();
          spawnParticles(cr.x, cr.y, '#b45309', 10, 140, 4, 0.35);
          state.snacks.push({ x: cr.x, y: cr.y, r: 12, type: cr.snackType, bob: 0 });
        }
      });

      // Bash unlocked Exit Door!
      const d = state.door;
      if (d.unlocked && !d.broken && d.bashCooldown <= 0) {
        const dcx = d.x + d.w / 2;
        const dcy = clamp(sy, d.y, d.y + d.h);
        if (dist(sx, sy, dcx, dcy) < radius + 28) {
          bashDoor(22 + state.herd.length * 3.5);
          d.bashCooldown = 0.24;
        }
      }
    }

    function bashDoor(amount) {
      const d = state.door;
      if (!d.unlocked || d.broken) return;
      d.hp = Math.max(0, d.hp - amount);
      d.hitFlash = 0.16;
      state.shake = Math.max(state.shake, 7);
      sfx.playClang();
      spawnParticles(d.x, d.y + d.h / 2 + rand(-50, 50), '#facc15', 14, 240, 5, 0.45);
      spawnPopup(d.x - 36, d.y + d.h / 2 + rand(-30, 30), pick(['BASH!!', 'BREAK!!', 'FREEDOM!!']), '#fef08a', 17);

      if (!state.doorWaveSent && state.levelIdx >= 3 && d.hp > 0 && d.hp < d.maxHp * 0.5) {
        state.doorWaveSent = true;
        spawnReinforcementWave('FINAL ALARM! LAST STAND!', 4 + Math.floor(state.levelIdx / 2), true);
      }

      if (d.hp <= 0) {
        d.broken = true;
        state.mode = 'doorburst';
        state.doorBurstTimer = 1.45;
        state.shake = 18;
        sfx.playDoorBreak();
        spawnParticles(d.x, d.y + d.h / 2, '#facc15', 42, 360, 6.5, 0.9);
        spawnParticles(d.x, d.y + d.h / 2, '#cbd5e1', 26, 300, 7, 0.85);
        spawnPopup(d.x - 90, d.y + d.h / 2 - 20, 'GATE SHATTERED!!', '#4ade80', 26);
      }
    }

    // =========================================================================
    // REUNION CUTSCENE INIT
    // =========================================================================

    function startReunion() {
      const lv = LEVELS[state.levelIdx];
      state.completedLevels.add(state.levelIdx);
      state.mode = 'reunion';
      state.reunionTimer = 0;
      sfx.playReunion();

      hideAllOverlays();
      el.reunionOverlay.classList.remove('hidden');
      el.reunionTag.textContent = lv.num === 9 ? 'VICTORY! ALL 9 SANCTUARY LEVELS CLEARED!' : `LEVEL ${lv.num} CLEARED · FREEDOM!`;
      el.reunionStats.textContent = `Freed ${state.herd.length}/${lv.animalCount} · Routed ${state.guardsRouted} guards · ${Math.round(state.levelElapsed)}s`;
      el.reunionHeading.textContent = lv.reunionTitle;
      el.reunionText.textContent = lv.reunionText;
      el.nextLevelBtn.textContent = lv.num === 9 ? 'Play Again from Level 1 ↺' : `Next Level (${LEVELS[state.levelIdx + 1].short}) → [Space]`;

      const n = lv.animalCount;
      const perRow = Math.ceil(n / 3);
      state.reunionActors = lv.animals.slice(0, n).map((a, i) => {
        const r = Math.floor(i / perRow);
        const c = i % perRow;
        const span = 620;
        const step = perRow <= 1 ? 0 : span / (perRow - 1);
        return {
          species: lv.species,
          sub: a.sub || '',
          name: a.name,
          idx: i,
          startX: -40 - i * 34,
          y: 230 + r * 78 + (c % 2) * 14,
          targetX: 215 + c * step + rand(-10, 10),
          familyX: LOGICAL_W + 40 + i * 24,
          heartCd: rand(0.4, 1.5),
          boarded: false
        };
      });
    }

    // =========================================================================
    // UPDATE LOOP
    // =========================================================================

    function update(dt) {
      state.time += dt;

      if (state.mode === 'reunion') {
        state.reunionTimer += dt;
        return;
      }

      if (state.mode === 'doorburst') {
        state.doorBurstTimer -= dt;
        state.shake = Math.max(0, state.shake - dt * 20);
        // Stampede player & entire herd boldly through the shattered exit gate!
        const targetX = LEVELS[state.levelIdx].worldW + 90;
        const targetY = LEVELS[state.levelIdx].worldH / 2;
        state.player.x += 420 * dt;
        state.player.y += (targetY - state.player.y) * dt * 4;
        state.player.angle = 0;
        state.herd.forEach((a, i) => {
          const laneY = targetY + ((i % 5) - 2) * 26;
          a.x += (380 + (i % 3) * 35) * dt;
          a.y += (laneY - a.y) * dt * 4.5;
          a.angle = 0;
        });
        updateEffects(dt);
        if (state.doorBurstTimer <= 0 || state.player.x > targetX) {
          startReunion();
        }
        return;
      }

      if (state.mode !== 'playing') return;

      if (state.hitStop > 0) {
        state.hitStop -= dt;
        return;
      }

      const lv = LEVELS[state.levelIdx];
      const hDef = HEROES[state.heroId];
      const p = state.player;
      state.levelElapsed += dt;
      state.shake = Math.max(0, state.shake - dt * 28);

      // Cooldowns
      p.chargeCooldown = Math.max(0, p.chargeCooldown - dt);
      p.rallyCooldown = Math.max(0, p.rallyCooldown - dt);
      p.rallyActive = Math.max(0, p.rallyActive - dt);
      p.invuln = Math.max(0, p.invuln - dt);
      p.slowTimer = Math.max(0, p.slowTimer - dt);
      p.hitFlash = Math.max(0, p.hitFlash - dt);
      state.alarmFlash = Math.max(0, state.alarmFlash - dt);
      state.door.hitFlash = Math.max(0, state.door.hitFlash - dt);
      state.door.bashCooldown = Math.max(0, state.door.bashCooldown - dt);

      // Player movement
      let ix = 0, iy = 0;
      if (input.keys.has('KeyW') || input.keys.has('ArrowUp') || input.touchDirs.has('up')) iy -= 1;
      if (input.keys.has('KeyS') || input.keys.has('ArrowDown') || input.touchDirs.has('down')) iy += 1;
      if (input.keys.has('KeyA') || input.keys.has('ArrowLeft') || input.touchDirs.has('left')) ix -= 1;
      if (input.keys.has('KeyD') || input.keys.has('ArrowRight') || input.touchDirs.has('right')) ix += 1;
      const hasMove = ix !== 0 || iy !== 0;
      if (hasMove) {
        const len = Math.hypot(ix, iy);
        ix /= len; iy /= len;
      }

      if (p.chargeTimer > 0) {
        p.chargeTimer -= dt;
        p.vx = p.chargeDirX * hDef.chargeSpeed;
        p.vy = p.chargeDirY * hDef.chargeSpeed;
        performStrikeArea(p.x + p.chargeDirX * 16, p.y + p.chargeDirY * 16, 34, false);
        if (Math.random() < 0.6) {
          spawnParticles(p.x, p.y, lv.isOcean ? '#bae6fd' : '#fef08a', 1, 55, 3.2, 0.22);
        }
      } else {
        const boost = (p.rallyActive > 0 ? 1.18 : 1.0) * (p.slowTimer > 0 ? 0.58 : 1.0);
        const targetVx = ix * hDef.speed * boost;
        const targetVy = iy * hDef.speed * boost;
        const accel = lv.isOcean ? 8 : 13;
        p.vx += (targetVx - p.vx) * Math.min(1, accel * dt);
        p.vy += (targetVy - p.vy) * Math.min(1, accel * dt);
        if (hasMove) {
          p.angle = Math.atan2(iy, ix);
        } else if (input.mouseActive) {
          const wx = input.mouseX + state.camX;
          const wy = input.mouseY + state.camY;
          if (dist(p.x, p.y, wx, wy) > 10) {
            p.angle = Math.atan2(wy - p.y, wx - p.x);
          }
        }
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // Collide player with walls & solid door
      state.walls.forEach(w => resolveCircleRect(p, w.x, w.y, w.w, w.h));
      if (!state.door.broken) {
        const hitDoor = resolveCircleRect(p, state.door.x, state.door.y, state.door.w, state.door.h);
        if (hitDoor && state.door.unlocked && state.door.bashCooldown <= 0) {
          bashDoor(16 + state.herd.length * 2.5);
          state.door.bashCooldown = 0.34;
        }
      }
      // Clamp safety
      p.x = clamp(p.x, 50, lv.worldW - 50);
      p.y = clamp(p.y, 50, lv.worldH - 50);

      // Record breadcrumb trail so the freed herd navigates smoothly around maze corners!
      const lastPt = state.trail[state.trail.length - 1];
      if (!lastPt || dist(p.x, p.y, lastPt.x, lastPt.y) > 40) {
        state.trail.push({ x: p.x, y: p.y });
        if (state.trail.length > 180) {
          state.trail.shift();
          state.herd.forEach(a => { a.trailIdx = Math.max(0, a.trailIdx - 1); });
        }
      }

      // Warn player if they enter the heavily guarded Final Gate Courtyard before freeing the full herd
      const remainingCages = state.cages.filter(c => !c.opened).length;
      if (!state.warnedGate && p.x > state.gateZoneX - 60 && remainingCages > 0) {
        state.warnedGate = true;
        spawnPopup(p.x, p.y - 46, `HEAVY GATE GARRISON! FREE ${remainingCages} MORE!`, '#f87171', 16);
      }

      // Walk-up friendly bump-to-free cages/crates slightly on touch
      state.cages.forEach(c => {
        c.hitFlash = Math.max(0, c.hitFlash - dt);
        if (!c.opened) {
          const d = dist(p.x, p.y, c.x, c.y);
          const minD = p.r + c.r;
          if (d < minD && d > 0.01) {
            const ov = minD - d;
            p.x += ((p.x - c.x) / d) * ov;
            p.y += ((p.y - c.y) / d) * ov;
          }
        }
      });

      state.rigs.forEach(r => { r.hitFlash = Math.max(0, r.hitFlash - dt); });

      // Update Rinse Water Valves (Level 6)
      state.valves.forEach(v => {
        v.cooldown = Math.max(0, v.cooldown - dt);
        if (v.activeTimer > 0) {
          v.activeTimer -= dt;
          if (Math.random() < 0.85) {
            const spread = rand(-0.28, 0.28);
            const a = Math.atan2(v.dirY, v.dirX) + spread;
            state.particles.push({
              x: v.x + v.dirX * 14,
              y: v.y + v.dirY * 14,
              vx: Math.cos(a) * rand(280, 420),
              vy: Math.sin(a) * rand(280, 420),
              color: pick(['#38bdf8', '#bae6fd', '#ffffff']),
              size: rand(3.5, 6.5),
              life: 0.42,
              maxLife: 0.42
            });
          }
          // Push & soak guards caught in jet!
          state.guards.forEach(g => {
            if (g.state !== 'active') return;
            const dx = g.x - v.x;
            const dy = g.y - v.y;
            const d = Math.hypot(dx, dy);
            if (d < 210 && d > 1) {
              const dot = (dx * v.dirX + dy * v.dirY) / d;
              if (dot > 0.72) {
                g.vx += v.dirX * 820 * dt;
                g.vy += v.dirY * 820 * dt;
                g.stunTimer = Math.max(g.stunTimer, 0.35);
                if (Math.random() < 0.08) {
                  damageGuard(g, 0.65, v.x, v.y, 140, true);
                }
              }
            }
          });
        }
      });

      // Update Ocean Trawlers / Crawlers (Level 8)
      state.trawlers.forEach(t => {
        t.hitFlash = Math.max(0, t.hitFlash - dt);
        if (t.destroyed) {
          if (Math.random() < 0.22) {
            spawnParticles(t.x + rand(-16, 16), t.y + rand(-16, 16), '#e2e8f0', 1, 35, 5.5, 0.65);
          }
          return;
        }
        t.phase += dt * t.speed;
        const nx = t.homeX + Math.cos(t.phase) * t.patrolR;
        const ny = t.homeY + Math.sin(t.phase * (t.kind === 'crawler' ? 0.5 : 1)) * (t.patrolR * 0.45);
        t.angle = Math.atan2(ny - t.y, nx - t.x);
        t.x = nx;
        t.y = ny;
        state.walls.forEach(w => resolveCircleRect(t, w.x, w.y, w.w, w.h));

        // Gentle bubble wake
        if (Math.random() < 0.25) {
          spawnParticles(t.x - Math.cos(t.angle) * 34, t.y - Math.sin(t.angle) * 34, 'rgba(224,242,254,0.7)', 1, 30, 3.5, 0.45);
        }

        // Bump pushback on player if not charging
        const pd = dist(p.x, p.y, t.x, t.y);
        if (pd < p.r + t.r && p.chargeTimer <= 0) {
          const a = Math.atan2(p.y - t.y, p.x - t.x);
          p.x = t.x + Math.cos(a) * (p.r + t.r + 1);
          p.y = t.y + Math.sin(a) * (p.r + t.r + 1);
          if (p.invuln <= 0) hurtPlayer(9, t.x, t.y);
        }
      });

      // Collect healing Sanctuary Snacks
      for (let i = state.snacks.length - 1; i >= 0; i--) {
        const sn = state.snacks[i];
        sn.bob += dt * 5;
        if (dist(p.x, p.y, sn.x, sn.y) < p.r + sn.r + 8) {
          const heal = Math.min(25, p.maxHp - p.hp);
          p.hp = Math.min(p.maxHp, p.hp + 25);
          sfx.playSnack();
          spawnPopup(sn.x, sn.y - 16, heal > 0 ? `+${Math.round(heal)} HP ♥` : 'YUM! SPEED+', '#4ade80', 13);
          spawnParticles(sn.x, sn.y, '#86efac', 7, 90, 3, 0.3);
          state.snacks.splice(i, 1);
        }
      }

      // Update Freed Animal Herd AI (with breadcrumb maze pathfinding!)
      const inGateYard = p.x > state.gateZoneX - 40;
      const activeGateGuards = state.guards.filter(g => g.state === 'active' && g.isGateGuard).length;

      state.herd.forEach((a, idx) => {
        a.attackCd = Math.max(0, a.attackCd - dt);
        a.rallyBoost = Math.max(0, a.rallyBoost - dt);

        const canSeePlayer = hasLOS(a.x, a.y, p.x, p.y, 4);
        const dpPlayer = dist(a.x, a.y, p.x, p.y);

        // Gently keep stragglers connected across huge mazes so your full army arrives together
        if (!canSeePlayer && dpPlayer > 1050 && state.trail.length > 8) {
          const respawnIdx = Math.max(0, state.trail.length - 8 - (idx % 5));
          const rp = state.trail[respawnIdx];
          a.x = rp.x + rand(-18, 18);
          a.y = rp.y + rand(-18, 18);
          a.trailIdx = respawnIdx;
        }

        // Pick best visible target: nearby guard, nearby trawler (Lv8), unlocked door, or player trail
        let targetX = p.x;
        let targetY = p.y;
        let targetGuard = null;
        let targetTrawler = null;
        let attackingDoor = false;

        const aggroRange = a.rallyBoost > 0 ? 460 : (inGateYard ? 360 : 250);
        let bestD = aggroRange;
        state.guards.forEach(g => {
          if (g.state !== 'active') return;
          const d = dist(a.x, a.y, g.x, g.y);
          if (d < bestD && dist(p.x, p.y, g.x, g.y) < 580 && hasLOS(a.x, a.y, g.x, g.y, 2)) {
            bestD = d;
            targetGuard = g;
          }
        });

        if (!targetGuard && lv.isOcean) {
          let bestTD = a.rallyBoost > 0 ? 400 : 230;
          state.trawlers.forEach(t => {
            if (t.destroyed) return;
            const d = dist(a.x, a.y, t.x, t.y);
            if (d < bestTD && hasLOS(a.x, a.y, t.x, t.y, 2)) {
              bestTD = d;
              targetTrawler = t;
            }
          });
        }

        const nearDoor = state.door.unlocked && !state.door.broken && activeGateGuards <= 2 &&
          dist(p.x, p.y, state.door.x, state.door.y + state.door.h / 2) < 420 && a.x > state.gateZoneX - 20;

        if (nearDoor && !targetGuard) {
          targetX = state.door.x - 10;
          targetY = state.door.y + 24 + ((idx * 29) % (state.door.h - 48));
          attackingDoor = true;
        } else if (targetGuard) {
          targetX = targetGuard.x;
          targetY = targetGuard.y;
        } else if (targetTrawler) {
          targetX = targetTrawler.x;
          targetY = targetTrawler.y;
        } else if (canSeePlayer) {
          a.trailIdx = Math.max(0, state.trail.length - 1);
          const ring = Math.floor(idx / 7) + 1;
          const slotAngle = p.angle + Math.PI + ((idx % 7) - 3) * 0.48;
          const sx = p.x + Math.cos(slotAngle) * (48 * ring);
          const sy = p.y + Math.sin(slotAngle) * (48 * ring);
          if (hasLOS(p.x, p.y, sx, sy, 6)) {
            targetX = sx; targetY = sy;
          } else {
            targetX = p.x; targetY = p.y;
          }
        } else if (state.trail.length > 0) {
          // Follow the farthest visible breadcrumb along the player's corridor trail!
          let chosen = a.trailIdx;
          const maxCheck = state.trail.length - 1;
          for (let ti = maxCheck; ti >= Math.max(0, a.trailIdx - 4); ti--) {
            const pt = state.trail[ti];
            if (dist(a.x, a.y, pt.x, pt.y) < 480 && hasLOS(a.x, a.y, pt.x, pt.y, 4)) {
              chosen = ti;
              break;
            }
          }
          a.trailIdx = chosen;
          const tp = state.trail[Math.min(maxCheck, chosen)];
          if (dist(a.x, a.y, tp.x, tp.y) < 34 && chosen < maxCheck) {
            a.trailIdx = chosen + 1;
          }
          const wp = state.trail[Math.min(maxCheck, a.trailIdx)];
          targetX = wp.x;
          targetY = wp.y;
        }

        const dx = targetX - a.x;
        const dy = targetY - a.y;
        const d = Math.hypot(dx, dy);
        const catchUp = dpPlayer > 360 ? 1.5 : 1.0;
        const sp = a.speed * (a.rallyBoost > 0 ? 1.48 : 1.0) * catchUp;

        if (d > 8) {
          a.vx += ((dx / d) * sp - a.vx) * Math.min(1, 9 * dt);
          a.vy += ((dy / d) * sp - a.vy) * Math.min(1, 9 * dt);
        } else {
          a.vx *= 0.85;
          a.vy *= 0.85;
        }

        // Soft separation from sibling herd animals (compact enough to stream through doorways!)
        state.herd.forEach(other => {
          if (other === a) return;
          const sx = a.x - other.x;
          const sy = a.y - other.y;
          const sd = Math.hypot(sx, sy);
          const minSep = a.r + other.r + 3;
          if (sd < minSep && sd > 0.01) {
            const push = (minSep - sd) * 5.2;
            a.vx += (sx / sd) * push * dt * 16;
            a.vy += (sy / sd) * push * dt * 16;
          }
        });

        a.x += a.vx * dt;
        a.y += a.vy * dt;
        if (Math.hypot(a.vx, a.vy) > 16) {
          a.angle = Math.atan2(a.vy, a.vx);
        }

        state.walls.forEach(w => resolveCircleRect(a, w.x, w.y, w.w, w.h));
        if (!state.door.broken) {
          resolveCircleRect(a, state.door.x, state.door.y, state.door.w, state.door.h);
        }

        // Herd attack interactions!
        if (targetGuard && a.attackCd <= 0 && dist(a.x, a.y, targetGuard.x, targetGuard.y) < a.r + targetGuard.r + 14) {
          const heavy = (a.species === 'cow' || a.species === 'pig' ||
            ['elephant', 'gorilla', 'lion', 'hippo', 'rhino', 'bear', 'polarbear', 'tiger'].includes(a.sub));
          const dmg = (heavy ? 1.55 : 1.0) * (a.rallyBoost > 0 ? 1.5 : 1.0);
          damageGuard(targetGuard, dmg, a.x, a.y, heavy ? 210 : 125, a.rallyBoost > 0);
          a.attackCd = a.species === 'mink' ? 0.5 : 0.78;
        }
        if (targetTrawler && a.attackCd <= 0 && dist(a.x, a.y, targetTrawler.x, targetTrawler.y) < a.r + targetTrawler.r + 12) {
          targetTrawler.hp -= a.rallyBoost > 0 ? 1.05 : 0.6;
          targetTrawler.hitFlash = 0.12;
          spawnParticles(a.x, a.y, '#bae6fd', 4, 90, 2.5, 0.25);
          if (targetTrawler.hp <= 0 && !targetTrawler.destroyed) {
            targetTrawler.destroyed = true;
            sfx.playDoorBreak();
            spawnPopup(targetTrawler.x, targetTrawler.y - 30, 'SWARM WRECKED!', '#38bdf8', 16);
            checkDoorUnlock();
          }
          a.attackCd = 0.7;
        }
        if (attackingDoor && a.attackCd <= 0 && dist(a.x, a.y, state.door.x, clamp(a.y, state.door.y, state.door.y + state.door.h)) < a.r + 24) {
          bashDoor(6.0);
          a.attackCd = 0.55;
        }
      });

      // Update Uniformed Facility Guards (Corridor Patrols + Heavy Final Gate Garrison + Ranged Bola Units)
      const isChaosLv = state.levelIdx >= 2;
      const guards = state.guards;
      for (let gi = 0; gi < guards.length; gi++) {
        const g = guards[gi];
        g.hitFlash = Math.max(0, g.hitFlash - dt);
        g.stunTimer = Math.max(0, g.stunTimer - dt);
        g.attackCd = Math.max(0, g.attackCd - dt);
        g.shootCd = Math.max(0, g.shootCd - dt);
        g.chaseMem = Math.max(0, g.chaseMem - dt);

        if (g.state === 'gone') continue;

        if (g.state === 'dizzy') {
          g.vx *= Math.pow(0.05, dt);
          g.vy *= Math.pow(0.05, dt);
          g.x += g.vx * dt;
          g.y += g.vy * dt;
          state.walls.forEach(w => resolveCircleRect(g, w.x, w.y, w.w, w.h));
          g.dizzyTimer -= dt;
          if (g.dizzyTimer <= 0) {
            g.state = 'fleeing';
            spawnPopup(g.x, g.y - 26, pick(FLEE_QUOTES), '#f8fafc', 12);
          }
          continue;
        }

        if (g.state === 'fleeing') {
          const away = Math.atan2(g.y - p.y, g.x - p.x);
          g.angle = away;
          g.x += Math.cos(away) * 300 * dt;
          g.y += Math.sin(away) * 300 * dt;
          if (g.x < 10 || g.x > lv.worldW - 10 || g.y < 10 || g.y > lv.worldH - 10) {
            g.state = 'gone';
          }
          continue;
        }

        // Active AI (skip expensive raycasts for far-offscreen guards to keep 60 FPS with 80+ units!)
        if (g.stunTimer <= 0) {
          const dp = dist(g.x, g.y, p.x, p.y);
          const sightRange = g.isGateGuard ? 620 : (isChaosLv ? 520 : 430);
          const seeP = dp < sightRange && hasLOS(g.x, g.y, p.x, p.y, 4);

          if (g.isGateGuard) {
            // Gate garrison holds defensive courtyard until player storms the threshold!
            if (p.x > state.gateZoneX - 115 || seeP) {
              const a = Math.atan2(p.y - g.y, p.x - g.x);
              g.angle = a;
              const desiredSpd = (g.isRanged && !g.isCaptain && dp < 200) ? g.speed * 0.25 : g.speed;
              g.vx += (Math.cos(a) * desiredSpd - g.vx) * Math.min(1, 6 * dt);
              g.vy += (Math.sin(a) * desiredSpd - g.vy) * Math.min(1, 6 * dt);
            } else {
              const dh = dist(g.x, g.y, g.homeX, g.homeY);
              if (dh > 12) {
                const a = Math.atan2(g.homeY - g.y, g.homeX - g.x);
                g.angle = a;
                g.vx += (Math.cos(a) * g.speed * 0.65 - g.vx) * Math.min(1, 4.5 * dt);
                g.vy += (Math.sin(a) * g.speed * 0.65 - g.vy) * Math.min(1, 4.5 * dt);
              } else {
                g.vx *= 0.8; g.vy *= 0.8;
                g.angle = Math.PI + Math.sin(state.time * 1.4 + g.id) * 0.25;
              }
            }
          } else if (seeP || (dp < (isChaosLv ? 310 : 210) && p.rallyActive > 0)) {
            g.lastSeenX = p.x;
            g.lastSeenY = p.y;
            g.chaseMem = isChaosLv ? 3.4 : 2.0;
            const a = Math.atan2(p.y - g.y, p.x - g.x);
            g.angle = a;
            const desiredSpd = (g.isRanged && dp < 185) ? g.speed * 0.2 : g.speed;
            g.vx += (Math.cos(a) * desiredSpd - g.vx) * Math.min(1, 6 * dt);
            g.vy += (Math.sin(a) * desiredSpd - g.vy) * Math.min(1, 6 * dt);
          } else if (g.chaseMem > 0 && dist(g.x, g.y, g.lastSeenX, g.lastSeenY) > 22) {
            const a = Math.atan2(g.lastSeenY - g.y, g.lastSeenX - g.x);
            g.angle = a;
            g.vx += (Math.cos(a) * g.speed * 0.9 - g.vx) * Math.min(1, 5.2 * dt);
            g.vy += (Math.sin(a) * g.speed * 0.9 - g.vy) * Math.min(1, 5.2 * dt);
          } else if (dp < 980) {
            g.patrolAngle += dt * (isChaosLv ? 1.15 : 0.85);
            const tx = g.homeX + Math.cos(g.patrolAngle) * 62;
            const ty = g.homeY + Math.sin(g.patrolAngle) * 48;
            const a = Math.atan2(ty - g.y, tx - g.x);
            g.angle = a;
            g.vx += (Math.cos(a) * g.speed * 0.48 - g.vx) * Math.min(1, 4 * dt);
            g.vy += (Math.sin(a) * g.speed * 0.48 - g.vy) * Math.min(1, 4 * dt);
          } else {
            g.vx *= 0.7; g.vy *= 0.7;
          }

          // Ranged capture-ring / foam bola throwers on Levels 3+!
          if (g.isRanged && seeP && dp > 110 && dp < 440 && g.shootCd <= 0) {
            const baseAng = Math.atan2(p.y - g.y, p.x - g.x);
            const spread = (g.isCaptain && state.levelIdx >= 4) ? [-0.18, 0.18] : [0];
            const projSpd = (lv.isOcean ? 265 : 295) + state.levelIdx * 10;
            spread.forEach(off => {
              state.projectiles.push({
                x: g.x + Math.cos(baseAng + off) * 18,
                y: g.y + Math.sin(baseAng + off) * 18,
                vx: Math.cos(baseAng + off) * projSpd,
                vy: Math.sin(baseAng + off) * projSpd,
                r: 7.5,
                dmg: g.isCaptain ? 13 : 9,
                spin: rand(0, 6),
                life: 2.1,
                ocean: !!lv.isOcean
              });
            });
            sfx.playBola();
            g.shootCd = g.isCaptain ? Math.max(1.5, 2.35 - state.levelIdx * 0.08) : Math.max(1.85, 2.85 - state.levelIdx * 0.09);
          }

          // Contact bump damage against player (never while player is charging!)
          if (dp < p.r + g.r + 4 && p.chargeTimer <= 0 && g.attackCd <= 0 && p.invuln <= 0) {
            const chaosAdd = state.levelIdx >= 5 ? 6 : isChaosLv ? 4 : 0;
            const hitDmg = (g.isCaptain ? 14 : g.hasShield ? 11 : g.isSprinter ? 9 : 8) + chaosAdd;
            hurtPlayer(hitDmg, g.x, g.y);
            g.attackCd = isChaosLv ? 0.68 : 1.0;
          }
        } else {
          g.vx *= Math.pow(0.08, dt);
          g.vy *= Math.pow(0.08, dt);
        }

        g.x += g.vx * dt;
        g.y += g.vy * dt;
        if (g.isGateGuard && g.x < state.gateZoneX - 28) {
          g.x = state.gateZoneX - 28;
          g.vx = Math.max(0, g.vx);
        }
        state.walls.forEach(w => resolveCircleRect(g, w.x, w.y, w.w, w.h));
        if (!state.door.broken) resolveCircleRect(g, state.door.x, state.door.y, state.door.w, state.door.h);
      }

      // Pairwise guard separation (half comparisons for smooth 60 FPS with 80+ guards!)
      for (let i = 0; i < guards.length; i++) {
        const a = guards[i];
        if (a.state !== 'active') continue;
        for (let j = i + 1; j < guards.length; j++) {
          const b = guards[j];
          if (b.state !== 'active') continue;
          const sx = a.x - b.x;
          const sy = a.y - b.y;
          const minSep = a.r + b.r + 3;
          if (Math.abs(sx) > minSep || Math.abs(sy) > minSep) continue;
          const sd = Math.hypot(sx, sy);
          if (sd < minSep && sd > 0.01) {
            const push = (minSep - sd) * 0.45;
            const nx = sx / sd;
            const ny = sy / sd;
            a.x += nx * push; a.y += ny * push;
            b.x -= nx * push; b.y -= ny * push;
          }
        }
      }

      // Update enemy capture-ring / foam bola projectiles!
      for (let i = state.projectiles.length - 1; i >= 0; i--) {
        const pr = state.projectiles[i];
        pr.x += pr.vx * dt;
        pr.y += pr.vy * dt;
        pr.spin += dt * 14;
        pr.life -= dt;
        if (pr.life <= 0) { state.projectiles.splice(i, 1); continue; }

        // Bounce/break on walls
        let hitWall = false;
        for (let wi = 0; wi < state.walls.length; wi++) {
          const w = state.walls[wi];
          if (pr.x + pr.r > w.x && pr.x - pr.r < w.x + w.w && pr.y + pr.r > w.y && pr.y - pr.r < w.y + w.h) {
            hitWall = true;
            break;
          }
        }
        if (hitWall) {
          spawnParticles(pr.x, pr.y, pr.ocean ? '#7dd3fc' : '#facc15', 4, 70, 2.5, 0.2);
          state.projectiles.splice(i, 1);
          continue;
        }

        // Player charge slashes through incoming capture rings!
        const pd = dist(pr.x, pr.y, p.x, p.y);
        if (pd < pr.r + p.r) {
          if (p.chargeTimer > 0) {
            spawnParticles(pr.x, pr.y, '#fef08a', 6, 120, 3, 0.25);
            spawnPopup(pr.x, pr.y - 16, 'CUT!', '#4ade80', 12);
            state.projectiles.splice(i, 1);
          } else if (p.invuln <= 0) {
            p.slowTimer = 0.45;
            hurtPlayer(pr.dmg, pr.x, pr.y);
            state.projectiles.splice(i, 1);
          }
        }
      }

      // Camera smooth follow
      const targetCamX = clamp(p.x - LOGICAL_W / 2 + p.vx * 0.14, 0, Math.max(0, lv.worldW - LOGICAL_W));
      const targetCamY = clamp(p.y - LOGICAL_H / 2 + p.vy * 0.14, 0, Math.max(0, lv.worldH - LOGICAL_H));
      state.camX += (targetCamX - state.camX) * Math.min(1, 7.5 * dt);
      state.camY += (targetCamY - state.camY) * Math.min(1, 7.5 * dt);

      updateEffects(dt);
    }

    function hurtPlayer(dmg, fromX, fromY) {
      const p = state.player;
      p.hp = Math.max(0, p.hp - dmg);
      p.invuln = state.levelIdx >= 2 ? 0.58 : 0.8;
      p.hitFlash = 0.2;
      const a = Math.atan2(p.y - fromY, p.x - fromX);
      p.vx = Math.cos(a) * 240;
      p.vy = Math.sin(a) * 240;
      sfx.playHurt();
      spawnParticles(p.x, p.y, '#fca5a5', 8, 130, 3.5, 0.3);
      spawnPopup(p.x, p.y - 26, `-${dmg}`, '#f87171', 15);

      if (p.hp <= 0) {
        state.shake = 0; // Never shake screen on defeat
        state.hitStop = 0;
        p.vx = 0;
        p.vy = 0;
        state.mode = 'defeat';
        el.statusTitle.textContent = 'Knocked Back!';
        el.statusDesc.textContent = 'The herd still believes in you. Free all the animals in the maze before storming the guarded final gate, use [E] Herd Rally, and break produce crates to heal!';
        el.statusPrimaryBtn.textContent = 'Retry Level [Space]';
        el.statusSecondaryBtn.textContent = 'Title / Levels';
        el.statusOverlay.classList.remove('hidden');
      } else {
        state.shake = Math.max(state.shake, 7);
      }
    }

    function updateEffects(dt) {
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const pt = state.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vx *= Math.pow(0.18, dt);
        pt.vy *= Math.pow(0.18, dt);
        pt.life -= dt;
        if (pt.life <= 0) state.particles.splice(i, 1);
      }
      for (let i = state.popups.length - 1; i >= 0; i--) {
        const pop = state.popups[i];
        pop.y += pop.vy * dt;
        pop.life -= dt;
        if (pop.life <= 0) state.popups.splice(i, 1);
      }
      for (let i = state.rings.length - 1; i >= 0; i--) {
        const rg = state.rings[i];
        rg.life -= dt;
        const progress = 1 - rg.life / rg.maxLife;
        rg.r = 14 + (rg.maxR - 14) * progress;
        if (rg.life <= 0) state.rings.splice(i, 1);
      }
    }

    // =========================================================================
    // RENDERING: GAMEPLAY WORLD, HUD, MINIMAP, REUNION CUTSCENES & PETA BOAT
    // =========================================================================

    function drawWorld() {
      const lv = LEVELS[state.levelIdx];
      const W = lv.worldW;
      const H = lv.worldH;

      const allowShake = (state.mode === 'playing' || state.mode === 'doorburst') && state.shake > 0.05;
      const sx = allowShake ? rand(-state.shake, state.shake) : 0;
      const sy = allowShake ? rand(-state.shake, state.shake) : 0;

      ctx.save();
      ctx.fillStyle = lv.floorBg;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
      ctx.translate(-state.camX + sx, -state.camY + sy);

      // Floor tiling / Ocean currents
      if (lv.isOcean) {
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, '#0e4f6b');
        grad.addColorStop(0.5, '#156280');
        grad.addColorStop(1, '#0c445c');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        // Animated light wave ribbons
        ctx.strokeStyle = 'rgba(186, 230, 253, 0.14)';
        ctx.lineWidth = 3;
        for (let wy = 70; wy < H; wy += 90) {
          ctx.beginPath();
          for (let wx = 0; wx <= W; wx += 80) {
            const yy = wy + Math.sin(wx * 0.012 + state.time * 1.8 + wy) * 14;
            if (wx === 0) ctx.moveTo(wx, yy);
            else ctx.lineTo(wx, yy);
          }
          ctx.stroke();
        }
      } else {
        ctx.strokeStyle = lv.floorLine;
        ctx.lineWidth = 1.5;
        const tile = 64;
        for (let x = 0; x <= W; x += tile) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
        }
        for (let y = 0; y <= H; y += tile) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }
        // High-contrast floor directional exit stencil
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('EXIT →', W - 150, H / 2 + 10);
      }

      // Fortified Final Gate Courtyard floor tint & hazard archway thresholds
      const gx = state.gateZoneX;
      const alarmPulse = state.alarmFlash > 0 ? (0.08 + Math.abs(Math.sin(state.time * 10)) * 0.12) : 0;
      ctx.fillStyle = lv.isOcean
        ? `rgba(185, 28, 28, ${0.16 + alarmPulse})`
        : `rgba(185, 28, 28, ${0.1 + alarmPulse})`;
      ctx.fillRect(gx, 46, W - gx - 46, H - 92);

      state.gateArchYs.forEach(ay => {
        ctx.save();
        ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
        ctx.fillRect(gx - 22, ay - 78, 44, 156);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
        for (let sy = ay - 74; sy < ay + 74; sy += 24) {
          ctx.fillRect(gx - 22, sy, 44, 10);
        }
        ctx.restore();
      });

      // Crisp readable floor banner signs inside courtyard
      const yardCx = gx + (W - gx - 46) / 2;
      ctx.save();
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.beginPath(); ctx.roundRect(yardCx - 122, 68, 244, 28, 6); ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.fillText('⚠ HEAVY GATE GARRISON', yardCx, 87);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.beginPath(); ctx.roundRect(yardCx - 80, H - 94, 160, 26, 6); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText('FINAL EXIT →', yardCx, H - 76);
      ctx.restore();

      // Daylight glow peeking past the Exit Door!
      const d = state.door;
      const exitGlow = ctx.createRadialGradient(d.x + d.w, d.y + d.h / 2, 10, d.x, d.y + d.h / 2, d.unlocked ? 220 : 95);
      exitGlow.addColorStop(0, d.unlocked ? 'rgba(250, 204, 21, 0.55)' : 'rgba(255, 251, 235, 0.25)');
      exitGlow.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = exitGlow;
      ctx.fillRect(d.x - 240, d.y - 120, 320, d.h + 240);

      // Zoo decorative enclosure floor patches (Level 9)
      if (lv.isZoo) {
        state.cages.forEach(c => {
          const zoneCol = {
            Savanna: 'rgba(217, 179, 108, 0.45)',
            Jungle: 'rgba(74, 150, 96, 0.35)',
            Arctic: 'rgba(186, 230, 253, 0.5)',
            Bamboo: 'rgba(134, 189, 114, 0.4)',
            Forest: 'rgba(101, 148, 86, 0.38)',
            Lagoon: 'rgba(103, 202, 224, 0.42)'
          }[c.zone] || 'rgba(200,200,200,0.3)';
          ctx.fillStyle = zoneCol;
          ctx.beginPath();
          ctx.roundRect(c.x - 52, c.y - 46, 104, 92, 14);
          ctx.fill();
        });
      }

      // Snow dust drift on Level 7 (Fur farm)
      if (lv.ambient === 'snow') {
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        for (let i = 0; i < 36; i++) {
          const fx = (i * 197 + state.time * 28) % W;
          const fy = (i * 131 + state.time * 22) % H;
          ctx.beginPath(); ctx.arc(fx, fy, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Draw Rinse Water Valves (Level 6)
      state.valves.forEach(v => {
        ctx.save();
        ctx.translate(v.x, v.y);
        // Aim chevron
        ctx.fillStyle = v.activeTimer > 0 ? '#38bdf8' : 'rgba(56,189,248,0.4)';
        ctx.beginPath();
        ctx.arc(v.dirX * 26, v.dirY * 26, 4.5, 0, Math.PI * 2);
        ctx.fill();
        // Valve wheel
        ctx.fillStyle = v.cooldown > 0 && v.activeTimer <= 0 ? '#64748b' : '#0284c7';
        ctx.strokeStyle = '#e0f2fe';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(0, 0, v.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
        ctx.restore();
        if (v.cooldown <= 0) {
          ctx.fillStyle = '#0c4a6e';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('VALVE', v.x, v.y + 31);
        }
      });

      // Draw Milking Rig hoses connecting rig -> cow stall (Level 6)
      state.rigs.forEach(rig => {
        const cage = state.cages.find(c => c.id === rig.cageId);
        if (!rig.destroyed && cage && !cage.opened) {
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 4;
          ctx.setLineDash([6, 4]);
          ctx.lineDashOffset = -state.time * 24;
          ctx.beginPath();
          ctx.moveTo(rig.x, rig.y);
          ctx.lineTo(cage.x, cage.y);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });

      // Draw Produce Crates
      state.crates.forEach(cr => {
        if (cr.broken) return;
        ctx.save();
        ctx.translate(cr.x, cr.y);
        drawShadow(ctx, 0, 8, 16, 7, 0.2);
        ctx.fillStyle = '#b45309';
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-15, -15, 30, 30, 4); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.moveTo(14, -14); ctx.lineTo(-14, 14); ctx.stroke();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Draw Healing Sanctuary Snacks
      state.snacks.forEach(sn => {
        const by = Math.sin(sn.bob) * 3;
        ctx.save();
        ctx.translate(sn.x, sn.y + by);
        ctx.fillStyle = 'rgba(74, 222, 128, 0.28)';
        ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
        if (sn.type === 'apple') {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath(); ctx.arc(0, 1, 7.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath(); ctx.ellipse(3, -7, 4, 2.2, -0.4, 0, Math.PI * 2); ctx.fill();
        } else if (sn.type === 'carrot') {
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.moveTo(-6, 5); ctx.lineTo(7, -4); ctx.lineTo(2, 7); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#22c55e';
          ctx.beginPath(); ctx.arc(7, -5, 3.2, 0, Math.PI * 2); ctx.fill();
        } else if (sn.type === 'kelp') {
          ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-3, 7); ctx.quadraticCurveTo(4, 0, -2, -7); ctx.stroke();
        } else {
          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.ellipse(0, 0, 8, 5.5, 0.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });

      // Draw Cages / Drift Nets
      state.cages.forEach(c => {
        if (c.opened) {
          // Broken open latch remnants
          ctx.strokeStyle = lv.isOcean ? 'rgba(186,230,253,0.28)' : 'rgba(71,85,105,0.32)';
          ctx.lineWidth = 2;
          ctx.strokeRect(c.x - 24, c.y - 20, 16, 8);
          return;
        }
        ctx.save();
        // Draw trapped animal inside
        drawAnimalSprite(ctx, {
          x: c.x, y: c.y, angle: 0.25,
          species: c.species, sub: c.sub, trait: c.trait,
          freed: false, time: state.time, underwater: lv.isOcean
        });

        // Cage bars or tangled drift net overlay
        ctx.translate(c.x, c.y);
        if (lv.isOcean) {
          ctx.strokeStyle = c.hitFlash > 0 ? '#ffffff' : 'rgba(226, 232, 240, 0.85)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, 29, 0, Math.PI * 2); ctx.stroke();
          for (let i = -20; i <= 20; i += 10) {
            ctx.beginPath(); ctx.moveTo(i, -22); ctx.lineTo(i + 8, 22); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(-22, i); ctx.lineTo(22, i - 6); ctx.stroke();
          }
        } else {
          ctx.fillStyle = c.hitFlash > 0 ? 'rgba(255,255,255,0.45)' : 'rgba(30,41,59,0.14)';
          ctx.strokeStyle = c.hitFlash > 0 ? '#ffffff' : '#334155';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(-29, -27, 58, 54, 6); ctx.fill(); ctx.stroke();
          ctx.lineWidth = 2.2;
          for (let bx = -18; bx <= 18; bx += 12) {
            ctx.beginPath(); ctx.moveTo(bx, -27); ctx.lineTo(bx, 27); ctx.stroke();
          }
          // Glowing padlock / stanchion indicator
          const pulse = 0.7 + Math.sin(state.time * 6 + c.id) * 0.3;
          ctx.fillStyle = lv.hasMilkingRigs ? '#94a3b8' : `rgba(250, 204, 21, ${pulse})`;
          ctx.beginPath(); ctx.roundRect(-6, 20, 12, 10, 2); ctx.fill();
        }
        ctx.restore();

        // Nameplate above cage
        ctx.fillStyle = lv.isOcean ? '#e0f2fe' : '#1e293b';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.name, c.x, c.y - 34);
      });

      // Draw Automated Milking Rigs (Level 6)
      state.rigs.forEach(rig => {
        ctx.save();
        ctx.translate(rig.x, rig.y);
        if (rig.destroyed) {
          ctx.fillStyle = '#475569';
          ctx.beginPath(); ctx.roundRect(-16, -12, 32, 24, 4); ctx.fill();
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(10, 8); ctx.moveTo(10, -8); ctx.lineTo(-10, 8); ctx.stroke();
        } else {
          drawShadow(ctx, 0, 10, 20, 8, 0.25);
          ctx.fillStyle = rig.hitFlash > 0 ? '#ffffff' : '#64748b';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.roundRect(-19, -18, 38, 36, 6); ctx.fill(); ctx.stroke();
          // Pulsing red industrial warning light
          ctx.fillStyle = Math.sin(state.time * 10 + rig.id) > 0 ? '#ef4444' : '#991b1b';
          ctx.beginPath(); ctx.arc(0, -4, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(-12, 7, 24, 5);
          // HP bar
          if (rig.hp < rig.maxHp) {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(-18, -28, 36, 5);
            ctx.fillStyle = '#38bdf8';
            ctx.fillRect(-18, -28, 36 * clamp(rig.hp / rig.maxHp, 0, 1), 5);
          }
          ctx.fillStyle = '#b91c1c';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('SMASH', 0, -32);
        }
        ctx.restore();
      });

      // Draw Industrial Trawlers / Seafloor Crawlers (Level 8)
      state.trawlers.forEach(t => {
        ctx.save();
        ctx.translate(t.x, t.y);
        ctx.rotate(t.angle);
        if (t.destroyed) {
          ctx.globalAlpha = 0.55;
        }
        if (t.kind === 'crawler') {
          // Heavy metal seabed crawler treads
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(-36, -34, 72, 14);
          ctx.fillRect(-36, 20, 72, 14);
          ctx.fillStyle = t.hitFlash > 0 ? '#ffffff' : '#475569';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.6;
          ctx.beginPath(); ctx.roundRect(-34, -24, 68, 48, 8); ctx.fill(); ctx.stroke();
          // Scraper teeth on front
          ctx.fillStyle = '#f97316';
          for (let ty = -20; ty <= 20; ty += 10) {
            ctx.fillRect(32, ty - 3, 10, 6);
          }
        } else {
          // Industrial Trawler hull
          ctx.fillStyle = t.hitFlash > 0 ? '#ffffff' : '#334155';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(46, 0);
          ctx.lineTo(22, -28);
          ctx.lineTo(-42, -26);
          ctx.lineTo(-42, 26);
          ctx.lineTo(22, 28);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#b91c1c';
          ctx.fillRect(-28, -18, 42, 36);
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(2, -13, 18, 26);
        }
        ctx.restore();

        if (!t.destroyed) {
          ctx.fillStyle = 'rgba(15,23,42,0.8)';
          ctx.fillRect(t.x - 32, t.y - 46, 64, 7);
          ctx.fillStyle = '#ef4444';
          ctx.fillRect(t.x - 32, t.y - 46, 64 * clamp(t.hp / t.maxHp, 0, 1), 7);
          ctx.fillStyle = '#fef08a';
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(t.kind === 'crawler' ? 'CRAWLER' : 'TRAWLER', t.x, t.y - 51);
        }
      });

      // Expanding rings
      state.rings.forEach(rg => {
        ctx.save();
        ctx.globalAlpha = clamp(rg.life / rg.maxLife, 0, 1);
        ctx.strokeStyle = rg.color;
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(rg.x, rg.y, rg.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      });

      // Draw Walls
      state.walls.forEach(w => {
        if (w.rock) {
          ctx.fillStyle = '#134e4a';
          ctx.strokeStyle = '#0f3f3c';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.roundRect(w.x, w.y, w.w, w.h, 24); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#2dd4bf';
          ctx.globalAlpha = 0.25;
          ctx.beginPath(); ctx.arc(w.x + w.w * 0.35, w.y + w.h * 0.4, 14, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        } else {
          ctx.fillStyle = lv.wallColor;
          ctx.fillRect(w.x, w.y, w.w, w.h);
          ctx.fillStyle = lv.wallTop;
          ctx.fillRect(w.x, w.y, w.w, Math.max(8, Math.min(14, w.h * 0.3)));
        }
      });

      // Draw Reinforced Exit Door
      if (!d.broken) {
        ctx.save();
        ctx.fillStyle = d.hitFlash > 0 ? '#ffffff' : (d.unlocked ? '#eab308' : '#475569');
        ctx.strokeStyle = d.unlocked ? '#fef08a' : '#1e293b';
        ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.roundRect(d.x, d.y, d.w, d.h, 5); ctx.fill(); ctx.stroke();
        // Horizontal bars
        ctx.fillStyle = d.unlocked ? '#a16207' : '#334155';
        for (let by = d.y + 22; by < d.y + d.h - 12; by += 32) {
          ctx.fillRect(d.x + 4, by, d.w - 8, 8);
        }
        ctx.restore();

        // Door status label
        ctx.save();
        ctx.textAlign = 'right';
        ctx.font = 'bold 13px sans-serif';
        if (d.unlocked) {
          ctx.fillStyle = '#fef08a';
          ctx.fillText('BASH TO BREAK FREE! →', d.x - 10, d.y + d.h / 2 - 10);
          ctx.fillStyle = 'rgba(15,23,42,0.8)';
          ctx.fillRect(d.x - 104, d.y + d.h / 2, 94, 9);
          ctx.fillStyle = '#4ade80';
          ctx.fillRect(d.x - 104, d.y + d.h / 2, 94 * (d.hp / d.maxHp), 9);
        } else {
          ctx.fillStyle = lv.isOcean ? '#bae6fd' : '#334155';
          ctx.fillText('LOCKED EXIT', d.x - 10, d.y + d.h / 2 + 4);
        }
        ctx.restore();
      } else {
        // Golden light spilling open!
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(d.x + 8, d.y, 40, d.h);
      }

      // Draw Freed Herd Animals
      state.herd.forEach(a => {
        drawAnimalSprite(ctx, {
          x: a.x, y: a.y, angle: a.angle,
          species: a.species, sub: a.sub, trait: a.trait,
          freed: true, time: state.time, underwater: lv.isOcean
        });
      });

      // Draw Guards
      state.guards.forEach(g => {
        if (g.state !== 'gone') drawGuardSprite(ctx, g, state.time, lv.isOcean);
      });

      // Draw Player Hero
      const p = state.player;
      drawHeroSprite(ctx, {
        x: p.x, y: p.y, angle: p.angle,
        heroId: state.heroId,
        tier: state.levelIdx + 1,
        time: state.time,
        moving: Math.hypot(p.vx, p.vy) > 25,
        charging: p.chargeTimer > 0,
        hitFlash: p.hitFlash > 0 ? 1 : (p.invuln > 0 && Math.floor(state.time * 18) % 2 === 0 ? 0.5 : 0),
        underwater: lv.isOcean
      });

      // Draw Enemy Capture-Ring / Bola Projectiles
      state.projectiles.forEach(pr => {
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.spin);
        ctx.strokeStyle = pr.ocean ? '#38bdf8' : '#facc15';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, pr.r, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = pr.ocean ? '#e0f2fe' : '#ef4444';
        ctx.beginPath();
        ctx.arc(-pr.r, 0, 2.8, 0, Math.PI * 2);
        ctx.arc(pr.r, 0, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Particles
      state.particles.forEach(pt => {
        ctx.save();
        ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
        ctx.fillStyle = pt.color;
        ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      // Comic Popups
      state.popups.forEach(pop => {
        ctx.save();
        ctx.globalAlpha = clamp(pop.life / pop.maxLife, 0, 1);
        ctx.font = `900 ${pop.size}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'rgba(15,23,42,0.88)';
        ctx.lineWidth = 4;
        ctx.strokeText(pop.text, pop.x, pop.y);
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      });

      ctx.restore();

      // Screen-space alarm corner pulse during lockdown reinforcement waves
      if (state.mode === 'playing' && state.alarmFlash > 0) {
        const a = Math.abs(Math.sin(state.time * 10)) * 0.26 * Math.min(1, state.alarmFlash);
        ctx.save();
        ctx.strokeStyle = `rgba(239, 68, 68, ${a})`;
        ctx.lineWidth = 18;
        ctx.strokeRect(0, 0, LOGICAL_W, LOGICAL_H);
        ctx.restore();
      }

      // Screen-space directional indicators so player never gets lost
      if (state.mode === 'playing') {
        drawOffscreenPointers();
        drawHud();
        drawMinimap();
      }
    }

    function drawOffscreenPointers() {
      const targets = [];
      state.cages.forEach(c => { if (!c.opened) targets.push({ x: c.x, y: c.y, color: '#facc15' }); });
      state.trawlers.forEach(t => { if (!t.destroyed) targets.push({ x: t.x, y: t.y, color: '#ef4444' }); });
      if (state.door.unlocked && !state.door.broken) {
        targets.push({ x: state.door.x, y: state.door.y + state.door.h / 2, color: '#4ade80', big: true });
      }

      targets.forEach(tg => {
        const sx = tg.x - state.camX;
        const sy = tg.y - state.camY;
        if (sx >= 24 && sx <= LOGICAL_W - 24 && sy >= 24 && sy <= LOGICAL_H - 24) return;
        const cx = LOGICAL_W / 2;
        const cy = LOGICAL_H / 2;
        const ang = Math.atan2(sy - cy, sx - cx);
        const px = clamp(cx + Math.cos(ang) * (LOGICAL_W / 2 - 28), 32, LOGICAL_W - 32);
        const py = clamp(cy + Math.sin(ang) * (LOGICAL_H / 2 - 28), 66, LOGICAL_H - 28);
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(ang);
        const sz = tg.big ? 12 : 8;
        ctx.fillStyle = tg.color;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sz, 0); ctx.lineTo(-sz * 0.7, -sz * 0.65); ctx.lineTo(-sz * 0.7, sz * 0.65); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.restore();
      });
    }

    function drawHud() {
      const lv = LEVELS[state.levelIdx];
      const p = state.player;
      const freed = state.cages.filter(c => c.opened).length;
      const outfit = OUTFIT_TIERS[state.levelIdx];

      // Top-left HP & Ability card
      ctx.save();
      const hudTitle = `${HEROES[state.heroId].name} · T${outfit.tier} ${outfit.name}`;
      ctx.font = 'bold 12px sans-serif';
      const cardW = Math.max(278, Math.ceil(ctx.measureText(hudTitle).width) + 26);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(14, 14, cardW, 72, 10); ctx.fill(); ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.textAlign = 'left';
      ctx.fillText(hudTitle, 24, 33);

      // HP bar
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath(); ctx.roundRect(24, 41, 178, 12, 6); ctx.fill();
      const hpRatio = clamp(p.hp / p.maxHp, 0, 1);
      ctx.fillStyle = hpRatio > 0.45 ? '#4ade80' : hpRatio > 0.22 ? '#facc15' : '#f87171';
      ctx.beginPath(); ctx.roundRect(24, 41, 178 * hpRatio, 12, 6); ctx.fill();
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`${Math.ceil(p.hp)}/${p.maxHp}`, 210, 51);

      // Rally cooldown bar
      const rallyReady = p.rallyCooldown <= 0;
      ctx.fillStyle = rallyReady ? '#facc15' : '#94a3b8';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(rallyReady ? '[E] HERD RALLY READY' : `[E] Rally in ${p.rallyCooldown.toFixed(1)}s`, 24, 72);
      ctx.restore();

      // Top-center Objective pill
      ctx.save();
      const trawlersLeft = state.trawlers.filter(t => !t.destroyed).length;
      const gateLeft = state.guards.filter(g => g.state === 'active' && g.isGateGuard).length;
      const totalGuardsLeft = state.guards.filter(g => g.state === 'active').length;
      const doorPct = Math.ceil((state.door.hp / state.door.maxHp) * 100);
      let objText = `L${lv.num}: Freed ${freed}/${lv.animalCount} ${lv.short} · Guards: ${totalGuardsLeft}`;
      if (lv.isOcean) objText += ` · Trawlers: ${trawlersLeft}`;
      if (state.door.unlocked) {
        objText = gateLeft > 0
          ? `STORM THE GATE! (${gateLeft} gate guards · Door ${doorPct}%)`
          : `BASH THE EXIT GATE TOGETHER! → (${doorPct}%)`;
      }
      ctx.font = 'bold 13px sans-serif';
      const tw = ctx.measureText(objText).width + 28;
      const minimapLeft = LOGICAL_W - 192 - 14;
      const pillCx = (14 + cardW + minimapLeft) / 2;
      ctx.fillStyle = state.door.unlocked
        ? (gateLeft > 0 ? 'rgba(180, 83, 9, 0.97)' : 'rgba(21, 128, 61, 0.97)')
        : 'rgba(15, 23, 42, 0.94)';
      ctx.strokeStyle = state.levelIdx >= 2 && !state.door.unlocked ? 'rgba(248, 113, 113, 0.75)' : 'rgba(226, 232, 240, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(pillCx - tw / 2, 14, tw, 34, 17); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(objText, pillCx, 36);
      ctx.restore();
    }

    function drawMinimap() {
      const lv = LEVELS[state.levelIdx];
      const mw = 192;
      const mh = Math.round(mw * (lv.worldH / lv.worldW));
      const mx = LOGICAL_W - mw - 14;
      const my = 14;
      const sx = mw / lv.worldW;
      const sy = mh / lv.worldH;

      ctx.save();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 8); ctx.fill(); ctx.stroke();

      // Highlight heavily guarded Final Gate Courtyard on minimap
      ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
      ctx.fillRect(mx + state.gateZoneX * sx, my + 2, (lv.worldW - state.gateZoneX) * sx - 2, mh - 4);

      // All maze walls & doorway jambs
      ctx.fillStyle = 'rgba(203, 213, 225, 0.62)';
      state.walls.slice(5).forEach(w => {
        ctx.fillRect(mx + w.x * sx, my + w.y * sy, Math.max(1.6, w.w * sx), Math.max(1.6, w.h * sy));
      });

      // Exit Door
      ctx.fillStyle = state.door.unlocked ? '#4ade80' : '#f8fafc';
      ctx.fillRect(mx + state.door.x * sx - 1, my + state.door.y * sy, 4, state.door.h * sy);

      // Unopened cages
      ctx.fillStyle = '#facc15';
      state.cages.forEach(c => {
        if (!c.opened) {
          ctx.beginPath(); ctx.arc(mx + c.x * sx, my + c.y * sy, 2.7, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Trawlers
      ctx.fillStyle = '#f43f5e';
      state.trawlers.forEach(t => {
        if (!t.destroyed) ctx.fillRect(mx + t.x * sx - 2.6, my + t.y * sy - 2.6, 5.2, 5.2);
      });

      // Active guards (red for gate captains, orange for guards)
      state.guards.forEach(g => {
        if (g.state === 'active') {
          ctx.fillStyle = g.isCaptain ? '#ef4444' : '#fb923c';
          ctx.beginPath(); ctx.arc(mx + g.x * sx, my + g.y * sy, g.isCaptain ? 2.6 : 1.7, 0, Math.PI * 2); ctx.fill();
        }
      });

      // Freed herd
      ctx.fillStyle = '#86efac';
      state.herd.forEach(a => {
        ctx.beginPath(); ctx.arc(mx + a.x * sx, my + a.y * sy, 1.7, 0, Math.PI * 2); ctx.fill();
      });

      // Player
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath(); ctx.arc(mx + state.player.x * sx, my + state.player.y * sy, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // =========================================================================
    // REUNION CUTSCENES (INCLUDING LEVEL 9 PETA RESCUE BOAT!)
    // =========================================================================

    function drawReunionScene() {
      const lv = LEVELS[state.levelIdx];
      const t = state.reunionTimer;
      const biome = lv.reunionBiome;

      ctx.save();

      if (biome === 'boat') {
        // GRAND FINALE: PETA RESCUE BOAT ("S.S. COMPASSION") AT SUNRISE HARBOR!
        const sky = ctx.createLinearGradient(0, 0, 0, 290);
        sky.addColorStop(0, '#1d4ed8');
        sky.addColorStop(0.55, '#fb923c');
        sky.addColorStop(1, '#fef08a');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, LOGICAL_W, 300);

        // Glowing sunrise sun
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.arc(760, 235, 68, 0, Math.PI * 2); ctx.fill();

        // Gliding seagulls
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const gx = ((i * 170 + t * 42) % (LOGICAL_W + 80)) - 40;
          const gy = 64 + (i % 3) * 34 + Math.sin(t * 4 + i) * 7;
          ctx.beginPath();
          ctx.moveTo(gx - 10, gy + 3);
          ctx.quadraticCurveTo(gx - 4, gy - 5, gx, gy);
          ctx.quadraticCurveTo(gx + 4, gy - 5, gx + 10, gy + 3);
          ctx.stroke();
        }

        // Sparkling ocean water
        const sea = ctx.createLinearGradient(0, 260, 0, LOGICAL_H);
        sea.addColorStop(0, '#0284c7');
        sea.addColorStop(1, '#0c4a6e');
        ctx.fillStyle = sea;
        ctx.fillRect(0, 260, LOGICAL_W, LOGICAL_H - 260);

        // Animated water shimmer
        ctx.strokeStyle = 'rgba(254, 249, 195, 0.35)';
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 14; i++) {
          const wy = 280 + i * 19;
          const wx = 40 + ((i * 113 + Math.sin(t * 2 + i) * 20) % 860);
          ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 70, wy); ctx.stroke();
        }

        // Wooden harbor pier on left
        ctx.fillStyle = '#78350f';
        ctx.fillRect(0, 315, 295, 110);
        ctx.fillStyle = '#92400e';
        for (let px = 0; px < 290; px += 22) {
          ctx.fillRect(px, 315, 19, 108);
        }

        // Boat sails out once all 18 zoo animals finish boarding (~6.6s)
        const sailProgress = Math.max(0, t - 6.6);
        const boatX = 485 + sailProgress * 36;
        const boatY = 305 + Math.sin(t * 2.4) * 5;

        // Gangplank while docked
        if (sailProgress < 0.25) {
          ctx.save();
          ctx.fillStyle = '#b45309';
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(260, 345);
          ctx.lineTo(368, boatY + 4);
          ctx.lineTo(368, boatY + 34);
          ctx.lineTo(260, 378);
          ctx.closePath();
          ctx.fill(); ctx.stroke();
          ctx.restore();
        }

        // THE PETA RESCUE BOAT!
        ctx.save();
        ctx.translate(boatX, boatY);
        // Cabin & bridge
        ctx.fillStyle = '#f8fafc';
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.roundRect(-95, -92, 190, 72, 10); ctx.fill(); ctx.stroke();
        // Upper wheelhouse
        ctx.beginPath(); ctx.roundRect(-48, -138, 104, 48, 8); ctx.fill(); ctx.stroke();
        // Windows
        ctx.fillStyle = '#38bdf8';
        for (let wx = -78; wx <= 56; wx += 34) {
          ctx.beginPath(); ctx.roundRect(wx, -76, 22, 18, 4); ctx.fill();
        }
        ctx.fillRect(-36, -124, 80, 18);

        // Tall mast & PETA sanctuary green flag
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, -138); ctx.lineTo(0, -196); ctx.stroke();
        const fw = Math.sin(t * 7) * 5;
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.moveTo(0, -194);
        ctx.lineTo(72, -182 + fw);
        ctx.lineTo(0, -162);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('PETA', 12, -174 + fw * 0.4);

        // Animals already boarded cheering along BOTH lower deck rail & upper balcony!
        state.reunionActors.forEach((a, i) => {
          const boardTime = 0.45 + i * 0.28;
          if (t >= boardTime + 0.9) {
            const upper = i >= 11;
            const slot = upper ? i - 11 : i;
            const dx = upper ? (-78 + slot * 26) : (-142 + slot * 26);
            const dy = upper ? -94 : (-17 + (i % 2) * 4);
            drawAnimalSprite(ctx, {
              x: dx, y: dy, angle: -0.2,
              species: a.species, sub: a.sub, freed: true,
              time: t + i, scale: 0.78
            });
            if (Math.sin(t * 4 + i) > 0.65) {
              ctx.fillStyle = '#fb7185';
              ctx.font = 'bold 14px sans-serif';
              ctx.fillText('♥', dx - 5, dy - 16 - (t * 14 + i * 7) % 16);
            }
          }
        });

        // Hero standing proudly at the bow once boarded!
        if (t >= 6.1) {
          drawHeroSprite(ctx, {
            x: 154, y: -22, angle: 0,
            heroId: state.heroId, tier: 9, time: t, scale: 1.05
          });
        }

        // Boat Hull
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#1e3a8a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-175, -18);
        ctx.lineTo(188, -18);
        ctx.lineTo(148, 52);
        ctx.lineTo(-148, 52);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Blue & teal waterline stripe
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath();
        ctx.moveTo(-158, 22);
        ctx.lineTo(166, 22);
        ctx.lineTo(148, 52);
        ctx.lineTo(-148, 52);
        ctx.closePath();
        ctx.fill();

        // Banner lettering on hull
        ctx.fillStyle = '#0f172a';
        ctx.font = '900 18px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PETA · S.S. COMPASSION', 6, 9);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('SAILING BACK TO NATIVE HABITATS', 6, 40);
        ctx.restore();

        // Animals marching up the pier & gangplank before boarding
        state.reunionActors.forEach((a, i) => {
          const boardTime = 0.45 + i * 0.28;
          if (t < boardTime + 0.9) {
            const p = clamp((t - (boardTime - 1.0)) / 1.9, 0, 1);
            const ax = -30 + p * 395;
            const ay = ax < 260 ? 355 + (i % 3) * 14 : 355 - ((ax - 260) / 110) * 45;
            drawAnimalSprite(ctx, {
              x: ax, y: ay, angle: 0,
              species: a.species, sub: a.sub, freed: true,
              time: t * 1.4 + i, scale: 0.86
            });
          }
        });

        // Hero cheering on pier until boarding last!
        if (t < 6.1) {
          const p = clamp((t - 5.0) / 1.1, 0, 1);
          const hx = 140 + p * 230;
          const hy = 352 - p * 42;
          drawHeroSprite(ctx, {
            x: hx, y: hy, angle: 0,
            heroId: state.heroId, tier: 9, time: t, moving: p > 0, scale: 1.12
          });
        }

        // Destination horizon banner
        ctx.fillStyle = 'rgba(15,23,42,0.7)';
        ctx.beginPath(); ctx.roundRect(18, 16, 405, 34, 17); ctx.fill();
        ctx.fillStyle = '#fef9c3';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Next Stops: Savanna · Rainforest · Bamboo Hills · Arctic Sea', 34, 37);

        ctx.restore();
        return;
      }

      // LEVELS 1–8: WILD SANCTUARY FAMILY REUNION SCENES
      if (biome === 'reef') {
        const bg = ctx.createLinearGradient(0, 0, 0, LOGICAL_H);
        bg.addColorStop(0, '#0ea5e9');
        bg.addColorStop(0.6, '#0369a1');
        bg.addColorStop(1, '#0f766e');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
        // Sun rays
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.12)';
          ctx.beginPath();
          const rx = 80 + i * 165 + Math.sin(t + i) * 18;
          ctx.moveTo(rx, 0); ctx.lineTo(rx + 60, 0); ctx.lineTo(rx + 150, LOGICAL_H); ctx.lineTo(rx - 40, LOGICAL_H);
          ctx.closePath(); ctx.fill();
        }
        // Colorful coral heads
        const corals = ['#fb7185', '#f59e0b', '#c084fc', '#34d399', '#f472b6'];
        for (let i = 0; i < 10; i++) {
          ctx.fillStyle = corals[i % corals.length];
          ctx.beginPath();
          ctx.arc(60 + i * 98, 435 + (i % 2) * 20, 38 + (i % 3) * 12, Math.PI, 0);
          ctx.fill();
        }
      } else {
        // Sky
        const sky = ctx.createLinearGradient(0, 0, 0, 210);
        if (biome === 'pasture') {
          sky.addColorStop(0, '#f97316'); sky.addColorStop(0.55, '#fbbf24'); sky.addColorStop(1, '#fef3c7');
        } else {
          sky.addColorStop(0, '#38bdf8'); sky.addColorStop(1, '#e0f2fe');
        }
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, LOGICAL_W, 220);

        // Warm sun & fluffy clouds
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(810, 88, 44, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (let i = 0; i < 4; i++) {
          const cx = ((i * 250 + t * 18) % (LOGICAL_W + 120)) - 60;
          const cy = 62 + (i % 2) * 32;
          ctx.beginPath();
          ctx.arc(cx, cy, 24, 0, Math.PI * 2);
          ctx.arc(cx + 24, cy - 6, 28, 0, Math.PI * 2);
          ctx.arc(cx + 52, cy, 22, 0, Math.PI * 2);
          ctx.fill();
        }

        // Distant mountains / hills
        if (biome === 'alpine' || biome === 'river') {
          ctx.fillStyle = '#64748b';
          for (let i = 0; i < 5; i++) {
            const mx = i * 230;
            ctx.beginPath(); ctx.moveTo(mx - 40, 220); ctx.lineTo(mx + 115, 78 + (i % 2) * 34); ctx.lineTo(mx + 260, 220); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#f8fafc';
            ctx.beginPath(); ctx.moveTo(mx + 82, 118 + (i % 2) * 24); ctx.lineTo(mx + 115, 78 + (i % 2) * 34); ctx.lineTo(mx + 148, 118 + (i % 2) * 24); ctx.closePath(); ctx.fill();
            ctx.fillStyle = '#64748b';
          }
        }

        // Lush rolling ground
        const groundCol = biome === 'forest' ? '#4d7c0f' : biome === 'alpine' ? '#65a30d' : biome === 'pasture' ? '#84cc16' : '#22c55e';
        ctx.fillStyle = groundCol;
        ctx.fillRect(0, 195, LOGICAL_W, LOGICAL_H - 195);

        // Biome signature detail
        if (biome === 'pond' || biome === 'river') {
          ctx.fillStyle = '#0ea5e9';
          ctx.beginPath();
          ctx.ellipse(540, 345, 360, 110, 0, 0, Math.PI * 2);
          ctx.fill();
          // Lily pads
          ctx.fillStyle = '#16a34a';
          for (let i = 0; i < 6; i++) {
            ctx.beginPath(); ctx.arc(280 + i * 95, 320 + (i % 2) * 52, 16, 0.3, Math.PI * 1.9); ctx.fill();
          }
        } else if (biome === 'forest') {
          // Cool happy mud wallow
          ctx.fillStyle = '#78350f';
          ctx.beginPath(); ctx.ellipse(560, 355, 190, 62, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          // Wildflowers / buttercups
          for (let i = 0; i < 28; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#fef08a' : '#ffffff';
            ctx.beginPath(); ctx.arc((i * 89) % LOGICAL_W, 225 + (i * 47) % 210, 3.6, 0, Math.PI * 2); ctx.fill();
          }
        }
      }

      // Proud hero standing on left hillside with flapping cape
      drawHeroSprite(ctx, {
        x: 112, y: 315, angle: 0,
        heroId: state.heroId, tier: state.levelIdx + 1,
        time: t, scale: 1.45, underwater: biome === 'reef'
      });

      // Freed animals rush in from the left & reunite with baby/family animals coming from the right!
      state.reunionActors.forEach((a, i) => {
        const p = clamp((t - i * 0.14) / 1.9, 0, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        const ax = a.startX + (a.targetX - a.startX) * ease;
        const fx = a.familyX + ((a.targetX + 36) - a.familyX) * ease;

        // Rescued animal
        drawAnimalSprite(ctx, {
          x: ax, y: a.y, angle: 0,
          species: a.species, sub: a.sub, freed: true,
          time: t * 1.2 + i, scale: 1.12, underwater: biome === 'reef'
        });

        // Waiting family member / baby!
        drawAnimalSprite(ctx, {
          x: fx, y: a.y + 4, angle: Math.PI,
          species: a.species, sub: a.sub, freed: true, baby: true,
          time: t * 1.5 + i + 2, scale: 1.15, underwater: biome === 'reef'
        });

        // Floating reunion hearts once together!
        if (p >= 0.92) {
          const lift = ((t * 28 + i * 19) % 44);
          const alpha = 1 - lift / 44;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#fb7185';
          ctx.font = 'bold 18px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('♥', a.targetX + 18, a.y - 14 - lift);
          ctx.restore();
        }
      });

      ctx.restore();
    }

    // =========================================================================
    // AUXILIARY PREVIEW CANVASES (TITLE, LEVEL INTRO, DIALOG PORTRAIT)
    // =========================================================================

    function drawPreviewCanvases() {
      // Title Hero Outfit Preview
      if (state.mode === 'title') {
        const w = previewCanvas.width;
        const h = previewCanvas.height;
        pCtx.clearRect(0, 0, w, h);
        // Subtle sunlit turf circle
        pCtx.fillStyle = state.themeDark ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.06)';
        pCtx.beginPath(); pCtx.ellipse(w / 2, h / 2 + 26, 78, 30, 0, 0, Math.PI * 2); pCtx.fill();

        drawHeroSprite(pCtx, {
          x: w / 2, y: h / 2 - 4,
          angle: Math.sin(state.time * 0.9) * 0.45,
          heroId: state.heroId,
          tier: state.previewTier,
          time: state.time,
          moving: true,
          scale: 2.15,
          underwater: state.previewTier === 8
        });
      }

      // Level Intro Hero Badge
      if (state.mode === 'intro') {
        const w = introHeroCanvas.width;
        const h = introHeroCanvas.height;
        iCtx.clearRect(0, 0, w, h);
        drawHeroSprite(iCtx, {
          x: w / 2 + 2, y: h / 2,
          angle: Math.sin(state.time * 1.4) * 0.25,
          heroId: state.heroId,
          tier: state.levelIdx + 1,
          time: state.time,
          moving: true,
          scale: 1.45,
          underwater: state.levelIdx === 7
        });
      }

      // Active Rescue Dialog Animal Portrait
      if (state.mode === 'dialog' && state.activeDialogAnimal) {
        drawDialogPortrait();
      }
    }

    function drawDialogPortrait() {
      const a = state.activeDialogAnimal;
      if (!a) return;
      dCtx.clearRect(0, 0, 76, 76);
      drawAnimalSprite(dCtx, {
        x: 36, y: 40, angle: 0,
        species: a.species, sub: a.sub, trait: a.trait,
        freed: true, time: state.time, scale: 1.65,
        underwater: LEVELS[state.levelIdx].isOcean
      });
    }

    // Animated peaceful title backdrop
    function drawTitleBackdrop() {
      const grad = ctx.createLinearGradient(0, 0, LOGICAL_W, LOGICAL_H);
      grad.addColorStop(0, state.themeDark ? '#0f172a' : '#e2e8f0');
      grad.addColorStop(1, state.themeDark ? '#1e293b' : '#cbd5e1');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);
    }

    // =========================================================================
    // MAIN RAF LOOP
    // =========================================================================

    let lastTs = performance.now();
    function frame(ts) {
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      update(dt);

      if (state.mode === 'title') {
        drawTitleBackdrop();
      } else if (state.mode === 'reunion') {
        drawReunionScene();
      } else {
        drawWorld();
      }

      drawPreviewCanvases();
      requestAnimationFrame(frame);
    }

    // =========================================================================
    // EVENTS & CONTROLS
    // =========================================================================

    el.previewTierSlider.addEventListener('input', (e) => {
      state.previewTier = Number(e.target.value);
      updatePreviewMeta();
    });

    el.autoBriefToggle.addEventListener('change', (e) => {
      state.autoBrief = e.target.checked;
    });

    el.muteBtn.addEventListener('click', () => {
      sfx.muted = !sfx.muted;
      el.muteBtn.textContent = sfx.muted ? 'SFX: Off' : 'SFX: On';
      if (!sfx.muted) sfx.unlock();
    });

    el.touchToggleBtn.addEventListener('click', () => {
      el.touchControls.classList.toggle('hidden');
    });

    el.startCampaignBtn.addEventListener('click', () => {
      sfx.unlock();
      openLevelIntro(0);
    });

    el.introHeroSelect.addEventListener('change', (e) => {
      state.heroId = e.target.value;
      buildLevel(state.levelIdx);
      renderHeroPicker();
    });

    el.beginLevelBtn.addEventListener('click', () => {
      sfx.unlock();
      hideAllOverlays();
      state.mode = 'playing';
      sfx.playRally();
    });

    el.dialogContinueBtn.addEventListener('click', () => {
      closeRescueDialog();
    });

    el.dialogQuickBtn.addEventListener('click', () => {
      state.autoBrief = true;
      el.autoBriefToggle.checked = true;
      closeRescueDialog();
    });

    el.nextLevelBtn.addEventListener('click', () => {
      sfx.unlock();
      if (state.levelIdx + 1 < LEVELS.length) {
        openLevelIntro(state.levelIdx + 1);
      } else {
        openLevelIntro(0);
      }
    });

    el.reunionMenuBtn.addEventListener('click', showTitle);
    el.menuBtn.addEventListener('click', showTitle);

    el.restartBtn.addEventListener('click', () => {
      sfx.unlock();
      buildLevel(state.levelIdx);
      hideAllOverlays();
      state.mode = 'playing';
    });

    el.statusPrimaryBtn.addEventListener('click', () => {
      sfx.unlock();
      if (state.mode === 'paused') {
        el.statusOverlay.classList.add('hidden');
        state.mode = 'playing';
      } else if (state.mode === 'defeat') {
        buildLevel(state.levelIdx);
        hideAllOverlays();
        state.mode = 'playing';
      }
    });

    el.statusSecondaryBtn.addEventListener('click', showTitle);

    function togglePause() {
      if (state.mode === 'playing') {
        state.mode = 'paused';
        state.shake = 0;
        el.statusTitle.textContent = 'Paused';
        el.statusDesc.textContent = `Level ${LEVELS[state.levelIdx].num}: ${LEVELS[state.levelIdx].title}`;
        el.statusPrimaryBtn.textContent = 'Resume [P]';
        el.statusSecondaryBtn.textContent = 'Title / Levels';
        el.statusOverlay.classList.remove('hidden');
      } else if (state.mode === 'paused') {
        el.statusOverlay.classList.add('hidden');
        state.mode = 'playing';
      }
    }

    window.addEventListener('keydown', (e) => {
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        if (document.activeElement && ['INPUT', 'SELECT'].includes(document.activeElement.tagName) && code !== 'Space') {
          return;
        }
        e.preventDefault();
      }
      sfx.unlock();
      input.keys.add(code);

      if (code === 'Space' || code === 'Enter') {
        if (state.mode === 'intro') {
          el.beginLevelBtn.click();
        } else if (state.mode === 'dialog') {
          closeRescueDialog();
        } else if (state.mode === 'reunion') {
          el.nextLevelBtn.click();
        } else if (state.mode === 'defeat') {
          el.statusPrimaryBtn.click();
        } else if (state.mode === 'playing' && code === 'Space') {
          triggerCharge();
        }
      } else if (code === 'KeyE' || code === 'ShiftLeft' || code === 'ShiftRight') {
        if (state.mode === 'dialog') closeRescueDialog();
        else if (state.mode === 'playing') triggerRally();
      } else if (code === 'KeyP' || code === 'Escape') {
        togglePause();
      } else if (code === 'KeyR' && state.mode === 'defeat') {
        el.statusPrimaryBtn.click();
      }
    });

    window.addEventListener('keyup', (e) => {
      input.keys.delete(e.code);
    });

    window.addEventListener('blur', () => {
      input.keys.clear();
      input.touchDirs.clear();
    });

    // Mouse / pointer aim & charge on canvas
    function updateCanvasPointer(e) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      input.mouseX = ((e.clientX - rect.left) / rect.width) * LOGICAL_W;
      input.mouseY = ((e.clientY - rect.top) / rect.height) * LOGICAL_H;
      input.mouseActive = true;
    }

    canvas.addEventListener('mousemove', updateCanvasPointer);
    canvas.addEventListener('mousedown', (e) => {
      sfx.unlock();
      updateCanvasPointer(e);
      if (state.mode === 'playing') {
        if (e.button === 2) {
          triggerRally();
        } else {
          const p = state.player;
          p.angle = Math.atan2(input.mouseY + state.camY - p.y, input.mouseX + state.camX - p.x);
          triggerCharge();
        }
      }
    });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    // Touch controls binding
    document.querySelectorAll('[data-dir]').forEach(btn => {
      const dir = btn.getAttribute('data-dir');
      const down = (e) => { e.preventDefault(); sfx.unlock(); input.touchDirs.add(dir); };
      const up = (e) => { e.preventDefault(); input.touchDirs.delete(dir); };
      btn.addEventListener('pointerdown', down);
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointerleave', up);
      btn.addEventListener('pointercancel', up);
    });
    el.touchChargeBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); sfx.unlock();
      if (state.mode === 'dialog') closeRescueDialog();
      else triggerCharge();
    });
    el.touchRallyBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault(); sfx.unlock(); triggerRally();
    });

    // Boot
    showTitle();
    requestAnimationFrame(frame);
  })();
  