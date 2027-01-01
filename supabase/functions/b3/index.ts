// @ts-nocheck
// 3nD Basketball server function. BUILT FILE: do not edit here, edit the parts and run build.py.

// ======================= engine.js =======================
// 3nD Basketball: the rules of the game. No screen code in here.
// This one file is loaded by the page (practice mode and drawing) and is copied into the server function,
// so a talk or a match gives the same result wherever it runs.
const R=()=>Math.random();
const pick=a=>a[Math.floor(R()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const ord=n=>n+(['st','nd','rd'][n-1]||'th');
const SYL=['bo','mi','ra','te','ku','zi','lo','pa','nu','gri','fla','sno','wib','dub','zog','pim','tok','mog','bel','faz','yub','nib','ruk','sha','vee','oz','kip','dax','lum','wug'];
const usedNames=new Set();
// Names (Harry, 19 Nov 2026, Winter League): a funny first name and a funny surname (basketball puns until 20 Nov 2026: not liked), and often (20%, Harry 20 Nov 2026;
// 3% before) a legend, a spoof of a film character (92 of them), each at most once in a league. Film characters only, never real people. Letters,
// spaces and hyphens only (an apostrophe can break the page). The gym shows the short form (`shortName`). Players from
// before keep their old one-word names (SYL, kept for them).
const FIRST=['Biff','Noodle','Gus','Pickles','Dorian','Waldo','Tibbs','Moxie','Sully','Ziggy','Bubba','Fergus','Mabel','Otis','Pip',
  'Rufus','Bertie','Clem','Doris','Fifi','Gertie','Hank','Iggy','Lulu','Mungo','Nell','Ozzie','Percy','Rocco','Stan',
  'Vinnie','Wanda','Chuck','Dudley','Edna','Floyd','Gladys','Hector','Jasper','Lenny','Nigel','Olive','Reggie','Sid','Trudy',
  'Wilbur','Crumpet','Muffin','Taco','Pudding','Biscuit','Sprout','Waffles','Nugget','Bean','Dotty','Fizz','Gumbo','Tater','Yolanda',
  // 14 Dec 2026 (Harry): 100 more, from cartoons, films and music
  'Elvis','Ringo','Fonzie','Scooby','Shaggy','Velma','Daphne','Garfield','Odie','Linus','Popeye','Bluto',
  'Elmer','Porky','Daffy','Tweety','Sylvester','Taz','Yogi','Fozzie','Kermit','Gonzo','Beaker','Grover',
  'Elmo','Ernie','Oscar','Homer','Marge','Bart','Ned','Milhouse','Krusty','Patrick','Squidward','Plankton',
  'Stewie','Cartman','Kenny','Butters','Beavis','Leela','Zoidberg','Ralph','Doug','Arnold','Tommy','Chuckie',
  'Angelica','Dexter','Courage','Eddy','Bubbles','Buttercup','Mojo','Marvin','Pepe','Speedy','Foghorn','Droopy',
  'Woody','Jessie','Hamm','Slinky','Mater','Donkey','Fiona','Gizmo','Elliott','Dude','Bluey','Bingo',
  'Ferdinand','Paddington','Gromit','Wallace','Barnaby','Fester','Gomez','Lurch','Herman','Grandpa','Bongo','Boomer',
  'Rizzo','Animal','Snuffy','Grumpy','Dopey','Sneezy','Bashful','Sleepy','Pongo','Bolt','Mushu','Abu',
  'Rajah','Meeko','Flounder','Sebastian'];
const LAST=['Snodgrass','Wobbles','Puddlefoot','Bumblesby','Noodleman','Picklesby','Waddleton','Wigglesby','Butterfoot','Pumpkinson',
  'McWobble','Fizzwick','Gobbleton','Snorkel','Puddingham','Muddlesby','Grumbleton','Bottomley','Sniffles','Wonkers',
  'Doodle','Fumbleton','Twiddle','Crumbsby','Jellybean','Pillowfort','Moonsock','Wafflesby','Toadley','Bogsworth',
  'Plopsby','Squishy','Burpington','Snoozle','Tumbleweed','Gigglesby','Hiccupson','Sockless','Bananas','Fiddlewick',
  'Honkwell','Quackers','Mumbles','Scramble','Bumbleford','Parsnip','Turnipseed','Spudsworth','Cabbage','Noodlehead',
  'Fuzzbucket','Lollipop','Kerfuffle','Hullabaloo','Brouhaha','Malarkey','Shenanigan','Rigmarole','Gobbledy','Dumpling',
  // 14 Dec 2026 (Harry): 100 more
  'Swishbottom','Dunkerdoo','Hoopsalot','Bricksby','Airballson','Reboundski','Jumpshottle','Layupski','Crossover','Buzzerbeater',
  'Alleyoopsy','Dribbleton','Slamwich','Backboardly','Rimrattle','Hookshotte','Fadeaway','Boxout','Bankshotte','Rockenroll',
  'Discoball','Moonwalker','Stardust','Funkytown','Boogaloo','Bebop','Hootenanny','Kazoo','Banjo','Ukulele',
  'Tambourine','Jukebox','Popcorn','Blockbuster','Cliffhanger','Sequel','Montage','Wafflecone','Jellyroll','Meatball',
  'Marshmallow','Cupcake','Bubblegum','Pancake','Sausage','Pickleback','Noodlesoup','Spaghetti','Meatloaf','Custard',
  'Crumble','Gravyboat','Biscotti','Fondue','Pretzel','Strudel','Burrito','Nachos','Guacamole','Doughnut',
  'Popover','Snickerdoodle','Gingersnap','Butterscotch','Fudgeworth','Toffeenose','Jellyfish','Wombat','Platypus','Narwhal',
  'Flamingo','Kangaroo','Walrus','Hedgehog','Pelican','Llama','Gerbil','Hamsterdam','Moosejaw','Goosebump',
  'Wigwam','Zigzag','Yo-Yo','Hokeypokey','Fiddlesticks','Hodgepodge','Whirligig','Thingamabob','Doohickey','Gizmondo',
  'Whatchamacallit','Lickety','Flapjack','Bamboozle','Skedaddle','Lollygag','Gobsmack','Hullabaloon','Razzmatazz','Dillydally'];
const LEGENDS=[['Donnie Darkio','Darkio'],['Donnie Dunko','Dunko'],['Dunk Skywalker','Skywalker'],['Hoop Solo','Solo'],['Darth Dribbler','Darth'],
  ['Forrest Dunk','Forrest'],['Rocky Rebound','Rocky'],['Indiana Hoops','Indiana'],['Marty McDunk','McDunk'],['Jack Sparrowball','Sparrowball'],
  ['Ferris Brickler','Ferris'],['Obi-Wan Swishobi','Obi-Wan'],['Hoopy Gilmore','Gilmore'],['Napoleon Dunkamite','Napoleon'],['Edward Swishorhands','Edward'],
  ['Jason Bounce','Bounce'],['Ace Rimtura','Ace'],['Austin Powerdunk','Austin'],['Sherlock Hoops','Sherlock'],['Harry Potshot','Potshot'],
  ['Gandalf the Swish','Gandalf'],['Frodo Bagshots','Frodo'],['Optimus Dunk','Optimus'],['James Bondball','Bondball'],['Jeffrey Lebounce','Lebounce'],
  ['Neo Dunkerson','Neo'],['The Dunkinator','Dunkinator'],['Maximus Rebound','Maximus'],['John Rimbo','Rimbo'],['Max Madball','Madball'],
  ['Chewbounce','Chewbounce'],['Master Hooda','Hooda'],['Princess Layup','Layup'],['Lando Calrimshot','Lando'],['Kylo Rebound','Kylo'],
  ['Jabba the Hoop','Jabba'],['Legolas Longshot','Legolas'],['Aragorn Alleyoop','Aragorn'],['Samwise Swishgee','Samwise'],['Bilbo Bankshot','Bilbo'],
  ['Hermione Grandunk','Hermione'],['Albus Dunkledore','Dunkledore'],['Severus Swipe','Severus'],['Hagrid Hooper','Hagrid'],['Bruce Wayneball','Wayneball'],
  ['Clark Kentshot','Kentshot'],['Peter Parkhoop','Parkhoop'],['Tony Starkdunk','Starkdunk'],['Thor Odunkson','Odunkson'],['Loki Layup','Loki'],
  ['Doc Brownball','Doc'],['Vito Dunkleone','Dunkleone'],['Maverick Swish','Maverick'],['Captain Hookshot','Hookshot'],['Shreck Rebound','Shreck'],
  ['Buzz Rimyear','Rimyear'],['Sheriff Woodball','Woodball'],['Simba Swish','Simba'],['Mufasa Dunk','Mufasa'],['Aladdunk','Aladdunk'],
  ['Genie Jumpshot','Genie'],['Peter Panball','Panball'],['Elsa Freezethrow','Elsa'],['Olaf Snowdunk','Olaf'],['Morpheus Rebound','Morpheus'],
  ['Agent Swishmith','Swishmith'],['Trinity Treys','Trinity'],['The Predunktor','Predunktor'],['Dunkzilla','Dunkzilla'],['King Konk','Konk'],
  ['ET Phonehoop','Phonehoop'],['John McSlam','McSlam'],['Vincent Vegadunk','Vegadunk'],['Dorothy Dunk','Dorothy'],['Scarecrow Swish','Scarecrow'],
  ['Willy Wonkashot','Wonkashot'],['Mary Hoppins','Hoppins'],['Jack Dunkson','Dunkson'],['William Wallball','Wallball'],['Count Dunkula','Dunkula'],
  ['Captain Kirkshot','Kirkshot'],['Mister Spockball','Spockball'],['Kung Fu Pandunk','Pandunk'],['Katniss Everdunk','Everdunk'],['Mrs Doubtswish','Doubtswish'],
  ['Frankendunk','Frankendunk'],['Jaws Rebound','Jaws'],['Smeagol Swish','Smeagol'],['Goose Bounce','Goose'],['Daniel Layusso','Layusso'],
  ['Ron Weaslam','Weaslam'],['The Ghostblocker','Ghostblock'],
  // 14 Dec 2026 (Harry): 100 more legends
  ['Boba Fettball','Fettball'],['R2 Dunk2','R2'],['Mace Swindu','Swindu'],['Padme Amidunk','Amidunk'],['Qui-Gon Jinkshot','Qui-Gon'],
  ['General Grievhoops','Grievhoops'],['Emperor Palpadunk','Palpadunk'],['Saruman the Swish','Saruman'],['Draco Malfloy','Malfloy'],['Sirius Blackboard','Sirius'],
  ['Luna Lovedunk','Lovedunk'],['Neville Longshot','Neville'],['Dobby Dribbles','Dobby'],['Voldedunk','Voldedunk'],['Bruce Bankner','Bankner'],
  ['Natasha Romadunk','Romadunk'],['Steve Rimgers','Rimgers'],['Wanda Maxidunk','Maxidunk'],['Groot Shot','Groot'],['Rocket Rebounder','Rocket'],
  ['Drax the Dunker','Drax'],['Star-Lord Layup','Star-Lord'],['Black Panthoop','Panthoop'],['Doctor Strangeshot','Strange'],['Ant-Man Alleyoop','Ant-Man'],
  ['Wade Wilsonball','Wilsonball'],['Joker Jumpshot','Joker'],['Harley Hoopinn','Hoopinn'],['Alfred Pennydunk','Pennydunk'],['Wonder Hooper','Wonder'],
  ['Aquadunk','Aquadunk'],['Lex Luthoop','Luthoop'],['Nemo Netfinder','Nemo'],['Dory Dribblefin','Dory'],['Lightning McQueenshot','McQueen'],
  ['Rapunzunk','Rapunzunk'],['Moana Waveshot','Moana'],['Maui Megadunk','Maui'],['Stitch Swish','Stitch'],['Baloo Bounce','Baloo'],
  ['Mowgli Hoops','Mowgli'],['Scar Swipe','Scar'],['Pumbaa Pivot','Pumbaa'],['Timon Tipoff','Timon'],['Ursula Undunk','Ursula'],
  ['Cruella de Swish','Cruella'],['Hercudunk','Hercudunk'],['Mike Wazadunk','Wazadunk'],['Wall-E Ballie','Wall-E'],['Mr Incredunk','Incredunk'],
  ['Ellen Ripdunk','Ripdunk'],['Sarah Connorshot','Connorshot'],['Tyler Durdunk','Durdunk'],['The Dunk Abides','Abides'],['Gozer the Goaltender','Gozer'],
  ['Slimer Swish','Slimer'],['Stay Puft Rebound','Puft'],['Beetledunk','Beetledunk'],['Freddy Kruegdunk','Kruegdunk'],['Wolverhoop','Wolverhoop'],
  ['Professor X-Over','X-Over'],['Magneto Swish','Magneto'],['Mothra Rebound','Mothra'],['Homer Slampson','Slampson'],['Bart Swishson','Swishson'],
  ['Scooby Dunk','Scooby Dunk'],['Fred Flintshot','Flintshot'],['Barney Rubbleball','Rubbleball'],['George Jetsonball','Jetsonball'],['SpongeBob Squareshot','SpongeBob'],
  ['Patrick Starshot','Starshot'],['Bugs Bunnyhop','Bunnyhop'],['Road Runner Rebound','Road Runner'],['Wile E Coyshot','Coyshot'],['Tom Catshot','Catshot'],
  ['Jerry Mousedunk','Mousedunk'],['Popeye Powerdunk','Powerdunk'],['Garfield Lasagnashot','Lasagna'],['Charlie Brownball','Brownball'],['Kermit the Swish','Kermit'],
  ['Miss Piggyback','Piggyback'],['Big Bird Rebound','Big Bird'],['Megadunktron','Megadunk'],['He-Man Hoops','He-Man'],['Skeledunk','Skeledunk'],
  ['Johnny Bravoball','Bravo'],['Dexter Labshot','Labshot'],['Rick Slamchez','Slamchez'],['Morty Smithshot','Morty'],['Bender Bendunk','Bender'],
  ['Peter Griffinball','Griffinball'],['Pinky Brainball','Brainball'],['Ziggy Stardunk','Stardunk'],['Major Tomshot','Major Tom'],['Sgt Pepperdunk','Pepper'],
  ['Eleanor Rigbounce','Rigbounce'],['Johnny B Dunk','B Dunk'],['Bohemian Rhapsodunk','Rhapsodunk'],['Tiny Dancer Dunk','Tiny Dancer'],['Roxanne Rebound','Roxanne']];
const LEGEND_ODDS=0.2,RECENT_LAST=[];
function makeName(){
  if(R()<LEGEND_ODDS){const free=LEGENDS.filter(l=>!usedNames.has(l[0]));if(free.length){const n=pick(free)[0];usedNames.add(n);return n;}}
  for(let t=0;t<200;t++){const l=pick(LAST);if(t<60&&RECENT_LAST.includes(l))continue;const n=pick(FIRST)+' '+l;if(!usedNames.has(n)){usedNames.add(n);RECENT_LAST.push(l);if(RECENT_LAST.length>12)RECENT_LAST.shift();return n;}}   // no surname twice among the last twelve: a pool of fourteen is mixed
  for(let t=0;t<80;t++){let n=pick(SYL)+pick(SYL)+pick(SYL);n=n[0].toUpperCase()+n.slice(1);if(!usedNames.has(n)){usedNames.add(n);return n;}}   // all 3600 taken: the old kind
  return 'Zed '+Math.floor(R()*9999);}
const isLegend=n=>LEGENDS.some(l=>l[0]===n);
const shortName=n=>{const l=LEGENDS.find(x=>x[0]===n);if(l)return l[1];const i=String(n).indexOf(' ');return i<0?n:n.slice(i+1);};   // the gym's name tag
const TEAM_NAMES=['The Lanterns','Greyhound Row','Salt Street','Old Mill','Pickle Yard','The Wet Socks','Bin Lids United','Noodle Arms','Friday Leftovers','The Slow Clappers','Moon Boots','Soggy Biscuits','Elbow Room','The Loud Sneezers','Third Floor Flat'];

// ───────────────────────── temperaments ─────────────────────────
// reply: [line, mood after, trust change]
const TONES=['praise','comfort','challenge','demand','shout','joke','honest','calm','space'];
const TONE_LABEL={praise:'Praise',comfort:'Comfort',challenge:'Challenge',demand:'Demand more',shout:'Shout',joke:'Joke',honest:'Be honest',calm:'Calm down',space:'Give space'};
const TONE_SAY={praise:'You were brilliant out there.',comfort:'It is all right. I believe in you.',challenge:'Prove to me you belong on that court.',demand:'I expect more. Do your job.',shout:'WHAT WAS THAT?!',joke:'Did you leave your hands at home?',honest:'Straight talk. Here is where you stand.',calm:'Breathe. No pressure this week.',space:'I will leave you be.'};
// reply: [line, mood after, trust change]. The same words land differently on each character.
const TEMPS={
  showoff:{r:{
    praise:['Say it again. Slower.','happy',1],comfort:['I do not need a hug. I need the BALL.','ok',0],challenge:['Watch me. No really, WATCH me.','happy',1],demand:['Fine. But the ball comes to ME.','ok',0],shout:['Then find another superstar!','angry',-2],joke:['Are you laughing at ME?','angry',-1],honest:['I was NOT bad. The others were bad.','angry',-1],calm:['I am calm. I am ALWAYS calm.','ok',0],space:['You are... ignoring me?','sad',-1]}},
  worrier:{r:{
    praise:['Now I have to live up to that...','nervous',0],comfort:['Thanks. I needed that.','happy',1],challenge:['What if I cannot?','nervous',-1],demand:['Okay. Okay. Okay. I can do that.','nervous',0],shout:['...','sad',-1],joke:['Are you... making fun of me?','nervous',-1],honest:['I would rather know. Thank you.','cool',1],calm:['In... out... okay. Okay.','cool',1],space:['Did I do something wrong?','nervous',0]}},
  veteran:{r:{
    praise:['Do not butter me up.','ok',-1],comfort:['I am not a child.','ok',-1],challenge:['Hm. All right. One more time.','cool',1],demand:['Fair.','cool',1],shout:['I have been shouted at by better.','ok',0],joke:['Heh. Not bad.','ok',0],honest:['Good. That I can work with.','happy',2],calm:['I was calm before you were born.','ok',0],space:['Finally. Peace.','ok',1]}},
  hothead:{r:{
    praise:['Damn right.','ok',0],comfort:['...Fine. FINE. Thanks.','cool',1],challenge:['You think I CANNOT?!','angry',-1],demand:['Do NOT tell me what to do!','angry',-1],shout:['Say that again and I WALK!','angry',-2],joke:['HA! All right, all right.','happy',1],honest:['So I am the problem?!','angry',-1],calm:['...Breathing. I am breathing.','cool',1],space:['Good. I need to punch a pillow.','cool',0]}},
  joker:{r:{
    praise:['I know. I am adorable.','happy',1],comfort:['Aw, coach! Hug?','happy',1],challenge:['Is this the serious bit?','ok',0],demand:['Where did the fun go?','sad',-1],shout:['...okay.','sad',-1],joke:['That one was actually good!','happy',2],honest:['Huh. Did not expect that.','ok',0],calm:['Calm is SO boring.','sad',0],space:['But who will laugh at my jokes?','sad',-1]}},
  loner:{r:{
    praise:['Stop. Everyone is looking.','nervous',-1],comfort:['Are we done?','ok',0],challenge:['Fine.','cool',1],demand:['Understood.','cool',1],shout:['Noted.','sad',-2],joke:['...','ok',0],honest:['Thank you for not wasting my time.','happy',2],calm:['I am never anything else.','ok',0],space:['Thank you.','happy',2]}},
  pleaser:{r:{
    praise:['You really mean it?!','happy',2],comfort:['You are the best coach ever!','happy',1],challenge:['I will try! But what if I let you down?','nervous',0],demand:['Yes coach! Sorry coach! Sorry!','nervous',0],shout:['*sniff*','sad',-2],joke:['Hahaha! Good one, coach!','happy',1],honest:['Do you... still like me?','nervous',0],calm:['Okay. If you say so. Okay.','cool',1],space:['Did I upset you?','sad',-1]}},
  fighter:{r:{
    praise:['Do not go soft on me.','sad',-1],comfort:['Do I look like I need a blanket?','sad',-1],challenge:['OH, IS THAT SO?! WATCH ME!','angry',1],demand:['Now we are talking.','cool',1],shout:['FINALLY, some passion!','angry',1],joke:['Funny. Real funny.','ok',0],honest:['Good. Straight at me. I like it.','happy',1],calm:['You are putting my fire out.','sad',-1],space:['Suit yourself.','ok',0]}},
  easygoing:{r:{
    praise:['Cheers, coach.','ok',0],comfort:['I am good, honestly.','ok',0],challenge:['Sure, why not.','ok',0],demand:['Whoa. Bit intense, coach.','ok',0],shout:['Deep breath, coach. It is only a game.','ok',0],joke:['Ha! Nice one.','happy',1],honest:['Fair enough.','cool',1],calm:['Already there.','ok',0],space:['Cool. See you Sunday.','ok',0]}},
};
// what the manager is told about each character: a name, a colour, one line
const CHAR={
  showoff:['Proud','#ffd43b','Lives for praise and a stage, rises to the big moment. Cannot take a joke or criticism.'],
  worrier:['Worrier','#a5d8ff','Easily rattled. Even praise can weigh on them.'],
  veteran:['Old hand','#d0bfff','Seen it all. Flattery annoys them.'],
  hothead:['Hot-tempered','#ffa8a8','Blows up when pushed. A laugh cools them down.'],
  joker:['Joker','#b2f2bb','Runs on laughs. Wilts when things get serious.'],
  loner:['Loner','#ced4da','Wants few words. Hates attention.'],
  pleaser:['People-pleaser','#fcc2d7','Desperate to be liked. Pressure makes them anxious.'],
  fighter:['Fighter','#ffc078','Runs on anger. Kindness puts the fire out.'],
  easygoing:['Easy-going','#96f2d7','Hard to upset, hard to fire up.'],
};
const LOVE_LINES=['That... actually got through to me.','Huh. Nobody ever says that to me.','I needed to hear exactly that.'];
const HATE_LINES=['Never say that to me again.','Not that. Anything but that.','That is the one thing I cannot stand.'];
const chip=p=>`<span class="chr" style="background:${CHAR[p.temp][1]}">${CHAR[p.temp][0]}</span>`;
// every minion also has a personal soft spot and a sore spot on top of their character
function quirks(p){const t=[...TONES].sort(()=>R()-0.5);p.love=t[0];p.hate=t[1];p.notes=p.notes||{};}
const TEMPKEYS=Object.keys(TEMPS);
const WORD={happy:'buzzing',ok:'fine',angry:'fuming',sad:'sulking',nervous:'anxious',cool:'locked in'};
// mood -> [shooting, turnover, obey, defence]
const MOODFX={happy:[0.042,0,1,0],cool:[0.014,-0.03,1,0.03],ok:[0,0,0.95,0],nervous:[-0.028,0.05,0.9,0],sad:[-0.056,0,0.8,-0.04],angry:[-0.021,0.03,0.55,0.05]};   // shooting effects were 0.06/0.02/-0.04/-0.08/-0.03 until 9 Nov 2026 (30% less now, so that the dots count for more)

// ───────────────────────── rules of the week ─────────────────────────
const RULES=[
  {k:'attack',txt:"Attackers' week: Attack counts double!",why:'Helps teams full of attackers. Defence counts half. Start your best shooters.'},
  {k:'defence',txt:"Defenders' week: every steal is a point!",why:'Helps defensive teams. Defence counts double, and a press that works is gold.'},
  {k:'speed',txt:"Runners' week: fast breaks score three!",why:'Helps quick teams. Speed counts double and the faster three break away all game.'},
  {k:'tiny_court',txt:'The court is the size of a rug!',why:'Helps tall teams. Height decides everything, speed counts for nothing.'},
  {k:'low_ceiling',txt:'The ceiling is very low!',why:'Helps small teams. Tall players have to duck and shoot worse.'},
  {k:'three5',txt:'Long shots count FOUR!',why:'Helps outside shooters. A zone defence gets punished.'},
  {k:'bench',txt:'Bench week: substitutes score double, for half a match!',why:'Helps deep squads. Who you name as substitute matters most.'},
  {k:'slippery',txt:'The ball is buttered!',why:'Twice the fumbles. Helps pressing teams and calm heads.'},
  {k:'hotheads',txt:'Furious players score +1!',why:'Helps a team with angry players. Do you dare make someone fume?'},
  {k:'party',txt:'Happy players score +1!',why:'Helps a happy locker room. Your talks are worth points this week.'},
  {k:'no_dribble',txt:'No dribbling. Passes only!',why:'Speed is useless and more balls are lost. A team that trusts its coach passes better; players who ignore the plan ruin everything.'},
  {k:'oldhands',txt:"Veterans' night: players aged 30 or more score +1!",why:'Helps a squad with experience. Start your veterans.'},
  {k:'heavy',txt:"Heavyweights' night: fat players score +1!",why:'Helps the big bodies. Start your heaviest players.'},
  {k:'rookies',txt:"Rookies' night: players aged 23 or younger score +1!",why:'Helps a young squad. Start your rookies.'},
  {k:'medium',txt:"Medium players' night: players of medium height score +1!",why:'Helps the middle sizes: not tiny, not tall. Start your medium players.'},
  {k:'top_out',txt:'The top scorer sits out!',why:'Each team plays without the player who has scored the most points for it in this league. Helps deep squads. Before a first match it is the best attacker.'},
  {k:'rebounds',txt:'Rebound frenzy: every offensive rebound is a point!',why:'Helps tall and heavy teams. Crash the boards.'},
  {k:'freshlegs',txt:'Well-rested night: rested players score +1!',why:'Helps the team that rested its players: +1 a basket for anyone with at least three and a half energy dots before the match.'},
  {k:'underdog',txt:'Underdog week: the team lower in the table starts 5 points up!',why:'Helps the underdog. Lower winning percentage, five points before tip-off.'},
  {k:'first20',txt:'First to twenty wins!',why:'A short match that costs half the energy. Half-time comes when a team has ten points, and four points apart is already ahead or behind. A coin toss gives the first ball.'},
  // two rules by Harry (1 Jan 2027). Only ever add at the end: the knockout hands are dealt from this order
  {k:'inside_only',txt:'Inside only: long shots do not count!',why:'Every long shot is waved off, so choose to shoot from inside: then nobody shoots from far. On a mixed or an outside plan your players still shoot from far, and those shots are thrown away. Helps tall teams; range is worth nothing.'},
  {k:'streak',txt:'Hot streak: a team with three or more wins in a row starts 5 points down!',why:'Three or more league wins in a row, up to your last match? You tip off at −5. One defeat ends the streak. If both teams are on such a streak, both start at −5. Never drawn for the first three matches, a play-off game or a cup match.'},
];
// rules the knockouts (play-offs and cup) and a league's first matches never draw: a streak is made of league matches
const STREAK={wins:3,from:4};
// "First to twenty" (Harry, 17 Dec 2026): the old "First to eleven" back, longer, with a half-time and the playing-time plan followed.
// to: the points that win; ht: half-time when a team has these; margin: ahead or behind from here at half-time; en: the energy it
// costs against a whole match; pts: what a point is worth where a match is judged by its score (moods and form after it)
const SHORT={to:20,ht:10,margin:4,en:0.5,pts:2,cap:120};
const marginOf=rule=>rule==='first20'?SHORT.margin:ORDER_MARGIN;
// rules taken out of the draw (Harry, 26 Nov 2026, Winter League): "Close shots count three" made the most blowouts and was a
// second rule for tall teams; "The tallest player sits out" changed nothing measurable; "Iron legs" and "First to eleven" do not
// use the playing-time plan (a manager's minutes were ignored without a word). Kept here so that a league already
// playing under one of them still finds it.
const RETIRED_RULES=[
  {k:'iron',txt:'Iron legs: no substitutions!',why:'Your three starters play every minute. Slow tempo saves legs, a press burns them.'},
  {k:'first11',txt:'First to eleven wins!',why:'Short game. Helps a fast tempo and a strong first three.'},
  {k:'paint',txt:'Close shots count three, long shots only two!',why:'Helps tall teams that play inside. A zone protects the hoop.'},
  {k:'tall_out',txt:'The tallest player sits out!',why:'Hurts teams built around one giant. Yours cannot play, theirs neither.'},
];
const ruleOf=k=>RULES.find(r=>r.k===k)||RETIRED_RULES.find(r=>r.k===k);
// how strong two rules are (26 Nov 2026: both kept their promise too weakly; tuned on 3000 matches each)
const RULE_FX={lowCeil:1.1,lowFrom:0.42,five:0.12,fiveTake:0.25,reb:0.5,rebFat:0.05,freshFrom:3.5,head:5,long:4,pass:1,passMid:0.93,passLo:-0.2,passHi:0.1};   // long: what a long shot is worth under three5 (five until 17 Dec 2026: half its matches ended 20 or more apart). pass...: under no_dribble the three on court pass as well as they follow the plan (trust and mood; Harry, 17 Dec 2026)
// reb, rebFat: under Rebound frenzy height and weight win more of the rebounds
// ───────────────────────── half-time orders ─────────────────────────
// The manager leaves one order for each way the first half can end. At half-time the engine looks at the score and
// the second half is played with the changed plan. Every order has its cost from the ordinary rules (a press tires,
// fresh legs are weaker legs...). "First to eleven" has no half-time, so no orders there.
const ORDERS=[
  {k:'press',txt:'Press them',why:'The defence becomes a press: steals the ball from tall, slow or tired players, bothers long shots, tires your own legs.'},
  {k:'zone',txt:'Drop into a zone',why:'Guards the hoop and hides weak defenders; leaves long shots open and gives up second shots, since nobody boxes out.'},
  {k:'slow',txt:'Slow the game down',why:'Fewer possessions for both teams and legs are saved. Protects a lead, kills your own comeback.'},
  {k:'fast',txt:'Speed the game up',why:'More possessions for both teams and fast breaks if you are quicker. Tires the legs.'},
  {k:'outside',txt:'Shoot from outside',why:'Long shots for three. Attack dots and range decide; a zone leaves them open, a press bothers them.'},
  {k:'inside',txt:'Shoot from inside',why:'Close shots for two. Height and attack dots decide; a press gives them up, a zone guards the hoop.'},   // 19 Dec 2026 (Harry): the mirror of shooting from outside
  {k:'fresh',txt:'Fresh legs',why:'Both substitutes come on for the two most tired players on the court.'},
  {k:'star',txt:'Everything through one player',why:'Star ball for the second half, to the player you name; from the bench they come on. Pays for a player who is buzzing or locked in, sinks a cold, anxious or sulking one.'},
];
const ORDER_WHEN={behind:'If we are behind at half-time',close:'If it is close at half-time',ahead:'If we are ahead at half-time'};
// The half-time talk: one tone, said to the whole team in the locker room. Each character reacts as it always does
// (moods only: no trust and no form change at half-time). A sharp talk also lifts the whole second half a little,
// as a 304-game study of half-time speeches found, but shouting overshoots: it lifts less and makes the wrong players fume.
const TALK_SHARP={honest:1,challenge:1,demand:1,shout:2};
const TALK_WORD={praise:'praised them',comfort:'comforted them',challenge:'challenged them',demand:'demanded more',shout:'shouted at them',joke:'cracked a joke',honest:'gave it to them straight',calm:'calmed them down',space:'left them alone'};
// Trash talk (Harry, 25 Nov 2026): three lines. Each rattles three characters and fires up one; the three "rattles" lists do not
// overlap, so every character has exactly one weak line and none is immune. The other team's characters are hidden, so each line is
// a one-in-three gamble; the ban (no talks to your own players in the next match) is the price. Until 25 Nov 2026 the four lines
// were talk tones read through each character's reactions. Only the players named for the match hear it; a team that has heard
// the same manager before is harder to rattle; the sender is banned for the next match: no talks with their players, no team talk,
// no half-time talk, no trash talk (the plan is set as usual).
const TRASH=[
  {txt:'Hope you are ready for the big stage: everyone will be watching.',at:'team',kind:'pressure',
   fx:{worrier:'nervous',pleaser:'nervous',loner:'sad',showoff:'happy'}},
  {txt:'Relax. Nobody expects anything from you.',at:'team',kind:'dismissal',
   fx:{fighter:'sad',veteran:'angry',easygoing:'sad',worrier:'cool'}},
  {txt:'We have watched your matches. We laughed.',at:'team',kind:'mockery',
   fx:{showoff:'sad',hothead:'angry',joker:'sad',fighter:'angry'}},
];
const TRASH_REACH={team:0.7,star:0.95,others:0.3},TRASH_FIRE=0.28;   // firing up about two times in ten (0.4 until 23 Nov 2026: the four lines lost about 0.1 of a win per use; now a random line now and then is even over a season, +0.1 +-0.35)   // a line at the team reaches each named player seven times in ten (an opponent's words land
// at 70% of the coach's own, Alex); a line at the star reaches the star almost surely and the others three times in ten
const trashGood=(m,t)=>m==='happy'||m==='cool'||(m==='angry'&&t==='fighter');   // fired up; sad, nervous and (for all but fighters) angry are rattled
const trashMood=(l,p)=>l.fx?(l.fx[p.temp]||null):(l.tone==='calm'&&p.temp==='hothead'&&p.mood!=='angry')?'angry':(TEMPS[p.temp]&&TEMPS[p.temp].r[l.tone]?TEMPS[p.temp].r[l.tone][1]:null);   // as replyTo: "calm down" to a hot-tempered player who is not fuming makes him fume (a new reader of the help found the line did the opposite, 23 Nov 2026)
// apply one trash line to a team; `heard` = how often this team has heard that manager before. Returns who was rattled and who was fired up.
function trashTeam(team,line,starId,heard){
  const rattled=[],fired=[];const l=TRASH[line];if(!l)return {rattled,fired};
  // only the players named for the match hear it (Harry, 22 Nov 2026: it used to land on players who did not even play)
  const named=new Set([...(team.starters||[]),...(team.subs||[])]);const ps=named.size?team.players.filter(p=>named.has(p.id)):team.players;
  for(const p of ps){
    const mood=trashMood(l,p);if(!mood||mood==='ok'||p.mood===mood)continue;
    const up=trashGood(mood,p.temp),isStar=p.id===starId;
    const reach=l.at==='star'?(isStar?TRASH_REACH.star:TRASH_REACH.others):TRASH_REACH.team;
    // an opponent's words rattle more easily than they inspire: firing up 0.4 as often as rattling (23 Nov 2026, measured over
    // whole leagues with the ban: a random line now and then comes out even over a season; the protection for well-run
    // teams of 22 Nov is not needed with tones and the ban, and made every line a loss)
    const chance=Math.min(0.95,(up?reach*TRASH_FIRE:reach/(1+(heard||0)))*ageImp(p));   // the young are moved more, the old less   // a team that has heard it before is harder to rattle
    if(R()>=chance)continue;
    p.mood=mood;(up?fired:rattled).push(p.n);
  }
  return {rattled,fired};
}
const TALK_REACH=0.45;   // chance that a player is moved by the half-time talk (a short moment in a locker room; 0.6 made "be honest" worth +5 points when close)
const TALK_LIFT=[0,0.02,0.008];   // shot quality for the rest of the match, by sharpness (0.03 made "be honest" worth +5 points of win chance when close: too much of a default)
const ORDER_KEYS=['behind','close','ahead'];
const ORDER_MARGIN=8;   // behind or ahead from this many points on (5 with the ten-minute match, Harry, 9 Nov 2026; 8 since the twenty-minute match, 14 Nov 2026); anything less than that apart is "close"
// A match is twenty minutes of three-on-three: about 38 possessions a side (30 slow, 46 fast), twice the ten-minute
// match of before (Harry, 14 Nov 2026: scores were too small for the friends). In-match tiring per possession is halved
// to keep a whole match worth the same.
const POSS=[30,38,46],POSS_SCALE=0.5;
// Comebacks (Harry, 19 Nov 2026: "around 15-20%", for a really good team whose manager gives good orders). A team behind
// at half-time plays the second half with urgency while it is still behind, if its manager left an order for that case
// (not "slow", which gives up the chase), worth more the better its players are than the leader's. A team ahead at
// half-time eases off while it is still ahead, half as much if its manager left an order to keep it busy. Before this,
// 5% of teams behind by 8+ won; now about 14%, 21% from 8-11 down, 25-30% for a stronger team with a fitting order.
const CB={ease:0.06,push:0.14};
const orderOf=k=>ORDERS.find(o=>o.k===k);
// From 17 to 18 Nov 2026 the half-time card took up to two changes per case, {ch:{dial:value},free,star,talk}; Harry's friends
// found it too complicated, so it is one order per case again. An order saved in that format becomes one order: the player
// named for everything through, else the first dial change that is one of the orders (press, zone, slow, fast, outside, inside).
const HALF_DIAL={press:['def',2],zone:['def',1],slow:['tempo',0],fast:['tempo',2],outside:['shots',2],inside:['shots',0]};
const oneOrder=x=>{if(!x||typeof x!=='object'||x.k!==undefined||(x.ch===undefined&&x.star===undefined&&x.free===undefined))return x;
  const talk=x.talk||null;if(x.star!=null)return {k:'star',pid:x.star,talk};
  const ch=x.ch&&typeof x.ch==='object'?x.ch:{};for(const k of Object.keys(HALF_DIAL))if(ch[HALF_DIAL[k][0]]===HALF_DIAL[k][1])return {k,talk};
  return talk?{k:null,talk}:null;};
// orders as stored on a team: {behind:{k,pid}|null, close:..., ahead:...}; anything unknown is dropped
// Deny the ball (Harry and friends, 3 Dec 2026; replaced the double team, which sent two of three defenders onto one player).
// Their quickest defender stays between their dangerous player and the ball: when the attack looks for him, the pass is
// often denied and someone else has to shoot. A quick, fresh denier against a slower man denies more; his defence dots
// count for about a fifth (Harry, 3 Dec 2026: speed decides most). Now and then the
// man slips behind him on a back-door cut for an easy close shot, and with one defender busy the others help less.
// It pays most against star ball (the ball keeps looking for the star), little against sharing. Tiring for the denier.
const SHADOW={get base(){return BAL.shBase;},get df(){return BAL.shDf;},get tire(){return BAL.shTire;}};   // the shadow is as good as the defender: a great one (4 defence dots) holds their man, an average one does not (3 Dec 2026)
const DENY={base:0.24,sp:0.26,df:0.3,cutSp:0.10,fit:0.25,mood:{happy:0.03,cool:0.05,ok:0,nervous:-0.03,sad:-0.10,angry:0.02},cut:0.20,cutQ:0.22,help:[0.05,0.03,0.04]};
const denyEdge=(dn,man)=>(nrm(dn.sp)-nrm(man.sp))+DENY.df*nrm(dn.df);   // speed against his man, and a little defence
const denierOf=D=>[...D.court].sort((p,q)=>(q.sp+DENY.df*q.df-2*tiredOf(q))-(p.sp+DENY.df*p.df-2*tiredOf(p)))[0];
const denyChance=(man,dn,D)=>clamp(DENY.base+DENY.sp*denyEdge(dn,man)-DENY.fit*((D.st&&D.st[dn.id])?D.st[dn.id].f:0.3*tiredOf(dn))+(DENY.mood[dn.mood]||0),0.1,0.75);
function cleanOrders(team,rule){
  const o=team.orders&&typeof team.orders==='object'?team.orders:{};const out={};
  for(const w of ORDER_KEYS){const x=oneOrder(o[w]);const talk=x&&TONES.includes(x.talk)?x.talk:null;
    if(!x||!orderOf(x.k)){out[w]=talk?{k:null,talk}:null;continue;}
    if(x.k==='star'){const p=byId(team,x.pid);if(!p||(rule==='tall_out'&&tallestId(team)===p.id)){out[w]=talk?{k:null,talk}:null;continue;}out[w]={k:'star',pid:p.id,talk};}
    else out[w]={k:x.k,talk};}
  team.orders=out;return out;
}
const orderWords=(o,team)=>!o||!o.k?'':orderOf(o.k).txt+(o.k==='star'&&team&&byId(team,o.pid)?' ('+byId(team,o.pid).n+')':'');

// ───────────────────────── players & teams ─────────────────────────
const COLS=['#ff7aa8','#6ec6ff','#f4a259','#ef6f6c','#8ce99a','#b197fc','#63e6be','#ffd43b','#74c0fc','#a9e34b','#da77f2','#ffa8a8','#66d9e8','#ff8787','#ffc078','#96f2d7',
  '#f6c9a0','#e0a878','#c68642','#9c6b43','#7a5236','#d0bfff','#b2f2bb','#ffe3a3','#c5d0e6','#f1aeb5','#9bd4c8','#e8d5b0'];   // the last twelve (skin and pastel tones) came with the players update of the Winter League 2026/27
const TOPS=['bun','band','cap','horns','antenna','mohawk','tuft','propeller','cone','duck','sprout','crown','pan',
  'afro','spikes','ponytail','flat','beanie','curls','visor','bald','bow','feather','sidepart',
  // 11 Dec 2026: twelve hairstyles and twelve hats (like every list here: only ever add at the end, players keep the number or the name)
  'long','wavy','dreads','bowl','quiff','mullet','cornrows','manbun','buzz','slick','receding','longhawk',
  'cowboy','tophat','chef','pirate','viking','wizard','party','beret','headphones','halo','bunny','earflaps'];
const SHAPES=['pill','pill','pear','bean'];
// Looks that came with the players update: hair colour, beard, glasses, sweatbands, socks, shoes, cheeks. Numbers into
// these lists are kept with the player; the page draws them (toon in index.html).
const HAIRS=['#2b2233','#5c3a21','#a0522d','#e8b04a','#d9480f','#f1f3f5','#ff6fb5','#3bc9db','#f7e3a1','#e03131','#51cf66','#9775fa','#868e96','#f08c00'];
const BEARDS=['none','moustache','goatee','beard','stubble','long beard','braided beard','forked beard','handlebar moustache','walrus moustache','sideburns','thin moustache'];
const SPECS=['none','glasses','shades','goggles','square glasses','heart glasses','star glasses','monocle','eye patch','3D glasses',
  'clear mask','black mask','hero mask'];   // 15 Dec 2026: masks (a mask takes the glasses' place)
const ACCS=['none','headband','wristbands','both','gold chain','scarf','bow tie','earrings','medal'];
const SOCKS=['none','short','high','striped','rainbow','odd pair'];
const SHOES=['#ffffff','#2b2233','#ff6b6b','#ffd43b','#4dabf7','#69db7c','#b197fc','#ff922b','#f783ac','#e0b000'];
const CHEEKS=['none','freckles','blush','plaster','mole','war paint','star','heart','scar'];
// 15 Dec 2026 (Harry): scars, piercings and tattoos, each its own slot (a player may have a scar, a piercing, a tattoo and glasses);
// looks only. Players made before have none of them (only new players get them)
const SCARS=['none','eyebrow scar','nose scar','stitches'];   // lip scar, long scar and lip ring dropped before release (Harry: they cover other parts)
const PIERCES=['none','nose ring','nose stud','eyebrow ring'];
const TATS=['none','arm band','sleeve','two sleeves','teardrop','neck star','neck letters'];
// Body types (Harry, 12 Nov 2026): four heights by three builds, drawn so that they can be seen, and they matter.
//   height (`ht`): tall players tire faster and tend to be slow, tiny ones tire slower and tend to be quick
//   build (`bd`): fat players tire faster but rebound better and are tougher to score on close to the hoop; slim ones tire slower
// `h` (0..1, used by every height rule of the match) and `bulk` (0..1, the drawing) follow from them.
// Players from before the update have no `ht`/`bd`: for them nothing changes (TIRE 1, no fat rules).
const HEIGHTS=['tiny','medium','tall','very tall'],BUILDS=['slim','normal','fat'];
const HT_ODDS=[0.2,0.35,0.3,0.15],BD_ODDS=[0.3,0.45,0.25];
const HT_H=[0.08,0.38,0.68,0.94],BD_BULK=[0.08,0.5,0.95];
// Set against real basketball (12 Nov 2026): bigs are 6-12% taller and 17-25% heavier than guards, have a 21-26% lower
// aerobic capacity and slower repeated sprints, and play about a quarter fewer minutes (EuroLeague centres ~21 of 40,
// guards ~28); guards cover almost twice the high-intensity distance. So a typical big tires about a quarter faster than
// a typical guard, the extremes (very tall and fat against tiny and slim) not quite twice as fast; the height-speed link
// is a tendency of a dot, weight slows a little as well; height and weight both win rebounds.
const SP_SHIFT=[0.6,0,0.65,0.85],BD_SP=[0.2,0,0.4];   // chance that the body moves the speed by a dot: tiny and slim up, tall, very tall and fat down
// (7 Dec 2026, Harry: quick giants came too often, 55% of draft pools had a tall or very tall player with 4 speed dots; tall 0.3 -> 0.65,
// very tall 0.6 -> 0.85 brings that to about 34%. Players made before keep their speed.)
const TIRE_HT=[0.9,1,1.1,1.2],TIRE_BD=[0.9,1,1.2];   // how fast a body tires, in a match and from match to match: 0.81 (tiny, slim) to 1.44 (very tall, fat)
const FAT={reb:0.5,team:0.03,inside:0.04};
const TALL3=[0,0,0.03,0.06];   // what a long shot loses by height: real centres shoot worse from range than guards (Harry, 12 Nov 2026)
const tall3=p=>p.ht===undefined?0:TALL3[p.ht];
// Range (Harry, 19 Nov 2026): a touch from outside that a player is born with or not, hidden; found out from the 3s in the
// box scores. Most small players have it, few tall ones, very few very tall ones, so a giant who scores from outside is
// rare and a real find. With range a long shot is a little better whatever the height; without it the tall shoot worse
// and the very tall much worse. It does not change a player's value. Players from before it (no `rg`) keep TALL3.
const RANGE_ODDS=[0.6,0.4,0.15,0.05],RANGE={yes:0.07,no:[0,0,0.04,0.08]};   // yes: 0.03 until 19 Dec 2026
// Range as a rare gift (Harry, 12 Dec 2026: "many players have range; it should be rare like clutch and big game"). Every player
// made by this code also gets `rg2`: about 1 in 12 (more often a small one, RANGE2.odds by height), worth RANGE2.yes on long shots.
// It counts at once (also in Winter, for the mid-season free agents: Harry, 12 Dec 2026), only for players who have `rg2`; a player
// made before (no `rg2`) keeps the range he was born with. Without range the height part is as before: tall -4, very tall -8.
const RANGE2={odds:[0.14,0.10,0.05,0.025],yes:0.09};   // yes: 0.05 until 19 Dec 2026
// The counter table (Harry, 19 Dec 2026: "everything should have a counter, but very good players can break it, like in real
// basketball"; 3nD-tests/BALANCE.md). Until then a zone beat an inside team 58-63% of the time and nothing beat an outside team.
//  - a press bothers long shots (BAL.press3) and gives up easier close shots when it is beaten (BAL.pressIn): the answer to outside;
//  - set plays run by players who trust the coach take up to BAL.playZone of a zone's grip on close shots: the answer to a zone;
//  - on long shots attack dots count a little less (BAL.sh3, 0.085 until then) and range more (RANGE.yes, RANGE2.yes); long shots are
//    a little easier for everybody (BAL.three 0.27, was 0.24) so that outside and small shooters are as strong as before.
// Two hidden traits for the Spring League (Harry, 1 and 9 Dec 2026), never sent to the page, found out by playing:
//  - Springs: a rare tiny or medium player jumps 0.4 of a height higher on close shots (shooting and guarding them) and rebounds.
//    Nothing else: he tires and runs as his body says. About 1 in 15 tiny players, 1 in 20 medium ones, never tall ones.
//  - Lockdown defender: when his team shadows the other side's star and he is on court, he takes that job, and holds the star much
//    better (LOCK.shadow off the star's shot); he takes it only if that makes him the better shadow than the best defender (a
//    lockdown defender with poor dots forced onto the star cost 14 points of win chance, 9 Dec 2026). About 1 in 12 players. Without the shadow order he defends as his dots say.
// TRAITS_LIVE: the server turns them on from CFG.TRAITS_FROM (players can have them before, they matter only from then).
const SPRING_ODDS=[1/15,1/20,0,0],SPRING_UP=0.4,LOCK={odds:1/12,shadow:0.05};   // measured 9 Dec 2026: a whole height up was worth +11 points of win chance, over the +5 limit
let TRAITS_LIVE=true;
function newTraits(p){if(p.t2)return p;p.t2=1;if(p.ht!==undefined&&R()<(SPRING_ODDS[p.ht]||0))p.spr=true;if(R()<LOCK.odds)p.lock=true;return p;}
const jh=p=>TRAITS_LIVE&&p.spr&&p.ht<3?p.h+SPRING_UP*(HT_H[p.ht+1]-HT_H[p.ht]):p.h;   // how high he plays near the hoop: 0.4 of a height up (0.5 measured +6 points, 9 Dec 2026)
const range3=p=>p.ht===undefined?-tall3(p):p.rg2!==undefined?(p.rg2?RANGE2.yes:-RANGE.no[p.ht]):p.rg===undefined?-tall3(p):p.rg?RANGE.yes:-RANGE.no[p.ht];   // what height and range add to a long shot (the rare range for players who have rg2)
// ───────────────────────── the wage cap ─────────────────────────
// Every team has the same cap (Harry, 12 Nov 2026). A player's value comes from the dots they were drafted with (attack
// most, then defence, then speed), their height and build, and a little from character; never from mood or form. The
// cap binds every time a squad changes: the draft, the one change between leagues, the mid-season window. The lower half
// of a table gets a little extra room for the next league. Values are shown as millions.
const CAP=125,CAP_WINDOW=125,CAP_BONUS=8;   // the same line at the windows (Harry, 13 Nov 2026: "make the market cap 125M");   // measured 12 Nov 2026: at 125 the free best seven of a pool fit in 3% of pools and a drafter gives up about one good player's worth to fit; at 130 it was 11% and little sacrifice (Harry: too easy);   // seven average players are worth about 122: the draft cap leaves room for one dear player, not for seven; at the two windows (between leagues, mid-season) the cap is tighter, so a change is a trade (Harry, 12 Nov 2026)
const CHAR_VALUE={veteran:1,easygoing:0.5,hothead:-1,worrier:-0.5};
// the balance knobs: see the comment above `DOT` further down
// 14 Dec 2026 (Harry, "more like in real life"): mood 0.45->0.40, dot 2.5->2.9, tempoFit 0.2->0.28 (core_study mix 3, 167 leagues): private talks
// 31.7%->28.7% of the differences in wins, squad dots 5.5->7.6%, the plan 5.3->6.6%, resting 6.3->7.1%, team talk 3.1->1.4% (+1.2 wins)
const BAL={room:0.08,mood:0.40,trust:0.04,neglect:0.3,talkStat:0.45,dot:2.9,tempoFit:0.28,starFit:0.25,three:0.27,sh3:0.074,press3:-0.08,pressIn:0.09,man3:-0.03,zone3:0.08,playZone:0.5,fastTire:0.001,setPlay:0.03,zone:0.025,shadow:0.02,shBase:0.025,shDf:0.075,shTire:0.006,shotTire:0.03,dnTire:0.008,speedBy:[0,0.3,1],spPrice:0.9,hPrice:10,priceK:1.98};   // speedBy: the speed edge by tempo (slow, steady, fast); spPrice, priceK: the price of a dot of speed and the price scale   // shadow: a cost on every shot under a shadow (the stopper's dots count more since dot 2.5)   // setPlay: a flat edge for set plays when they are run
// speed is priced closer to the other dots (Harry, 24 Nov 2026: at 0.6 a slow squad bought more attack and defence for the same
// money and slow squads playing slow were the strongest teams in 1000 simulated leagues); x1.98 keeps the average price as it was
function valueOf(p){const b=p.base||p;const dots=(b.sh||p.sh)*1.2+(b.df||p.df)+(b.sp||p.sp)*BAL.spPrice;
  return Math.max(6,Math.round(dots*BAL.priceK+2+(p.h-0.5)*BAL.hPrice+(p.bd===2?1:0)+(CHAR_VALUE[p.temp]||0)));}   // height: h*4 ($0-4M) until 3 Dec 2026; then 2+(h-0.5)*10 (Harry, 3 Dec 2026: tall squads won 4.5 matches more than short ones in 1000 Winter Leagues; now 1.7), the same average price
const squadValue=ps=>(ps||[]).reduce((s,p)=>s+valueOf(p),0);
const money=v=>'$'+v+'M';
const capOf=(d,window)=>(d&&d.capBase)||(window?CAP_WINDOW:CAP);   // no extra between leagues: the $8M for the lower half is for the mid-season window only (Harry, 14 Dec 2026)   // capBase: the budget of a team's division (divisions, from the Summer League 2027)   // a fat player: weight in who takes a rebound, the side's chance of a second shot per fat player more on the court, and what a close shot loses against them
const bodyOf=p=>p.ht===undefined||p.bd===undefined?null:{ht:p.ht,bd:p.bd};
const tireOf=p=>{const b=bodyOf(p);return b?TIRE_HT[b.ht]*TIRE_BD[b.bd]:1;};
const isFat=p=>p.bd===2&&p.ht!==undefined;
const bodyWords=p=>{const b=bodyOf(p);return b?HEIGHTS[b.ht]+(b.bd===1?'':' and '+BUILDS[b.bd]):'';};
const odds=a=>{let x=R();for(let i=0;i<a.length;i++){x-=a[i];if(x<=0)return i;}return a.length-1;};
// Team kits: two colours and a badge, chosen by the manager (a team without one gets a kit from its name).
const KIT_COLS=['#e03131','#f76707','#f59f00','#ffd43b','#74b816','#2f9e44','#0ca678','#1098ad','#1c7ed6','#3b5bdb','#7048e8','#ae3ec9','#d6336c','#f783ac','#ffffff','#ced4da','#495057','#212529','#7f5539','#0b3d91'];
const BADGES=['🦉','🦁','🔥','🏀','🐺','🦅','🐻','🐝','🦈','🐉','⚡','⭐','🌵','🍕','🚀','👑','🐙','🦊','🐸','🌙','💀','🐢','🦄','🍩',
  '🐯','🐼','🐵','🐧','🦖','🐍','🦇','🐗','🦍','🐊','🐳','🦂','🐔','🦋','🌋','🌊','🍀','🍉','🍔','🎸','🤖','👻','👽','💎'];   // the second row added 10 Dec 2026; only ever add at the end: teams keep the number
// the badge maker (Harry, 28 Nov 2026): instead of an emoji, a team may wear its own badge: 1 to 3 letters or digits (its
// initials) on a shape, in its two colours. `t` = the letters, `s` = the shape; without `t` the emoji `g` is the badge.
const BADGE_SHAPES=['circle','shield','diamond','hexagon','star','square','round shield','pennant','ball','crest','heart','octagon','flower','shirt','house','ribbon'];   // the last six added 6 Dec 2026 (Harry: "more options")
// a symbol over the letters (6 Dec 2026), `y` = its number; without `y` the letters stand alone
const BADGE_SYMS=['ball','star','crown','flame','bolt','wing','moon','heart',
  'sun','paw','trophy','mountain','pine tree','fish','anchor','skull','cat','clover','rocket','gem','music note','snowflake','sword','drop'];   // the last sixteen added 10 Dec 2026; only ever add at the end: teams keep the number
// shirt patterns (Harry, 14 Dec 2026: "it is fun"): plain, vertical stripes, hoops, a sash, in the team's two colours; looks only
const KIT_PATS=['plain','stripes','hoops','sash'];
// drawn mascots (Harry, 29 Dec 2026): a badge drawn in the game's own style, the same on every phone (an emoji looks different on each).
// `m` = its number; it stands where the emoji would. Only ever add at the end: teams keep the number. The drawings are in index.html.
const MASCOTS=['owl','lion','wolf','eagle','bear','bee','shark','dragon','fox','frog','tiger','panda','skull','bull','devil','viking','pirate','dino','ram','rooster','stag','horse','knight','wizard','king','pelican','rocket','sun','flame','thunder'];   // the last ten: 29 Dec evening, the kinds of mascots real basketball clubs have (no club's own logo)   // the last eight added the same day (Harry: "about 20")
// a pattern inside the badge (29 Dec 2026), `q` = its number, in the team's two colours; 0 (plain) is not stored
const BADGE_PATS=['plain','halves','quarters','stripes','hoops','sash','pinstripes','chevron','sunburst','checks'];
// lettering for a badge with letters (29 Dec 2026 evening), `f` = its number; 0 (the plain bold letters) is not stored. The letters are
// drawn as shapes kept in index.html (BADGE_GLYPHS), not with a font of the phone, so they look the same everywhere.
const BADGE_FONTS=['plain','script','brush','gothic','varsity','slab','stencil','poster'];
function cleanKit(k){if(!k||typeof k!=='object')return null;const a=k.a,b=k.b,g=k.g;
  if(!Number.isInteger(a)||!Number.isInteger(b)||!Number.isInteger(g)||a<0||b<0||g<0||a>=KIT_COLS.length||b>=KIT_COLS.length||g>=BADGES.length||a===b)return null;
  const out={a,b,g};
  if(Number.isInteger(k.p)&&k.p>0&&k.p<KIT_PATS.length)out.p=k.p;   // 0 (plain) is not stored
  if(k.t!==undefined&&k.t!==null&&k.t!==''){const t=String(k.t).toUpperCase();if(!/^[A-Z0-9]{1,3}$/.test(t))return null;out.t=t;out.s=Number.isInteger(k.s)&&k.s>=0&&k.s<BADGE_SHAPES.length?k.s:0;if(Number.isInteger(k.y)&&k.y>=0&&k.y<BADGE_SYMS.length)out.y=k.y;if(Number.isInteger(k.f)&&k.f>0&&k.f<BADGE_FONTS.length)out.f=k.f;}
  else{if(Number.isInteger(k.s)&&k.s>0&&k.s<BADGE_SHAPES.length)out.s=k.s;if(Number.isInteger(k.m)&&k.m>=0&&k.m<MASCOTS.length)out.m=k.m;}   // an emoji on a shape (10 Dec 2026); no shape or 0: the two-colour circle, as always
  if(Number.isInteger(k.q)&&k.q>0&&k.q<BADGE_PATS.length)out.q=k.q;
  return out;}
function nameKit(name){let x=7;for(const ch of String(name||''))x=(x*31+ch.codePointAt(0))%1000003;const a=x%KIT_COLS.length;let b=Math.floor(x/20)%KIT_COLS.length;if(b===a)b=(b+7)%KIT_COLS.length;return {a,b,g:Math.floor(x/400)%24};}   // always the first 24 emojis: a team that never chose a badge must not see it change when emojis are added
const kitOf=(kit,name)=>cleanKit(kit)||nameKit(name);
const randomKit=()=>{const a=Math.floor(R()*KIT_COLS.length);let b=Math.floor(R()*KIT_COLS.length);if(b===a)b=(b+1)%KIT_COLS.length;return {a,b,g:Math.floor(R()*BADGES.length)};};
let NEXT_ID=1;
const LOOKS=['col','top','shape','hair','beard','specs','acc','socks','shoe','cheek','num','ph','eye','teeth','scar','pierce','tat'];
function newLooks(p){const f=makePlayer0();usedNames.delete(f.n);for(const k of LOOKS)p[k]=f[k];}   // a fresh face and outfit, nothing else changes
// hidden gifts (Harry, 28 Nov 2026): about one player in twelve is clutch (shoots better in crunch time and never freezes),
// about one in twelve a big-game player (shoots better in the play-offs); never shown, found out from the reports and the box
// scores. With range or a tough body on top, a real talent.
const GIFT={odds:0.083,clutch:0.10,big:0.06};
function makePlayer(){const q=makePlayer0();quirks(q);newTraits(q);q.rg2=R()<RANGE2.odds[q.ht];if(q.ht===3&&q.bd===2&&R()<INJ.toughOdds)q.tough=true;else if(R()<INJ.frailOdds)q.frail=true;
  if(R()<GIFT.odds)q.clutch=true;if(R()<GIFT.odds)q.biggame=true;return q;}   // a rare very tall, fat body that seldom breaks; one player in ten whose body breaks easily (both hidden; never both)
// Age (Harry, 23 Nov 2026): every new player is born with one, mostly 21-29, a few young ones and veterans. One year is a whole
// season of four leagues (Winter, Spring, Summer, Autumn): everybody turns a year older at the start of each Winter League.
// What age does (young players improve, older ones slow down, careers end) comes before the Spring League.
const AGE_ODDS=[[18,1],[19,2],[20,3],[21,5],[22,6],[23,7],[24,7],[25,7],[26,7],[27,6],[28,6],[29,5],[30,4],[31,3],[32,2],[33,1.5],[34,1]];
// What age does (Harry, 23 Nov 2026, in the Winter League; tuned by simulated leagues):
//  - impressionability `ageImp`: talks, team and half-time talks and trash talk move young players more and older ones less
//  - recovery `ageRec`: younger players get their energy back more easily, older ones more slowly
//  - speed: older players are born with less speed more often, and lose a little each Winter (the birthday)
const AGE_FX={imp:0.04,impMin:0.65,impMax:1.3,rec:0.02,recMin:0.9,recMax:1.2,spFrom:28,spBirth:0.12,spYear:0.08};
const ageImp=p=>p&&p.age?clamp(1+AGE_FX.imp*(25-p.age),AGE_FX.impMin,AGE_FX.impMax):1;
const ageRec=p=>p&&p.age?clamp(1+AGE_FX.rec*(25-p.age),AGE_FX.recMin,AGE_FX.recMax):1;   // the young get their energy back more easily (Harry, 23 Nov 2026)
function birthday(p){if(!p.age)return;p.age++;   // a year older; from 29 on a growing chance of half a dot less speed (on the base, talks and form stay)
  if(p.age>AGE_FX.spFrom&&R()<AGE_FX.spYear*(p.age-AGE_FX.spFrom)){p.base=p.base||{};if(p.base.sp===undefined)p.base.sp=p.sp;
    p.base.sp=Math.max(1,p.base.sp-0.5);const t=(p.tk&&p.tk.sp)||0,f=(p.fm&&p.fm.sp)||0;p.sp=clamp(clamp(p.base.sp+t+f,p.base.sp-STAT_BAND,p.base.sp+STAT_BAND),1,4);}}
// old hands have seen it all because they have been around: most are over 30, a few 27 to 29 (Harry, 23 Nov 2026)
const AGE_ODDS_OLDHAND=[[27,1],[28,1.5],[29,2],[30,3],[31,3],[32,3],[33,2.5],[34,2]];
const newAge=temp=>{const T=temp==='veteran'?AGE_ODDS_OLDHAND:AGE_ODDS;let x=R()*T.reduce((s,a)=>s+a[1],0);for(const [a,w] of T){x-=w;if(x<=0)return a;}return 25;};
function makePlayer0(){
  const temp=pick(TEMPKEYS);const ht=odds(HT_ODDS),bd=odds(BD_ODDS);
  const h=clamp(HT_H[ht]+(R()-0.5)*0.1,0,1),d4=()=>1+Math.floor(R()*4);
  // speed follows the height as a tendency, not a rule: after the dots are drawn, a tiny player usually gains a dot of
  // speed, a very tall one usually loses one, a tall one sometimes. A quick tall player exists, but is rare.
  let sh,df,sp,tries=0;do{sh=d4();df=d4();sp=d4();tries++;}while((sh+df+sp<6||sh+df+sp>9)&&tries<50);
  if(R()<SP_SHIFT[ht])sp=clamp(sp+(ht===0?1:-1),1,4);if(R()<BD_SP[bd])sp=clamp(sp+(bd===0?1:-1),1,4);
  const age=newAge(temp);if(age>AGE_FX.spFrom&&R()<AGE_FX.spBirth*(age-AGE_FX.spFrom))sp=clamp(sp-1,1,4);   // the years take the speed first
  return {id:NEXT_ID++,n:makeName(),age,temp,ht,bd,h,bulk:clamp(BD_BULK[bd]+(R()-0.5)*0.12,0,1),col:pick(COLS),top:pick(TOPS),shape:pick(SHAPES),num:1+Math.floor(R()*98),
    hair:Math.floor(R()*HAIRS.length),beard:R()<0.62?0:1+Math.floor(R()*(BEARDS.length-1)),specs:R()<0.04?10+Math.floor(R()*3):R()<0.72?0:1+Math.floor(R()*9),acc:R()<0.5?0:1+Math.floor(R()*(ACCS.length-1)),
    socks:Math.floor(R()*SOCKS.length),shoe:Math.floor(R()*SHOES.length),cheek:R()<0.55?0:1+Math.floor(R()*(CHEEKS.length-1)),
    scar:R()<0.08?1+Math.floor(R()*(SCARS.length-1)):0,pierce:R()<0.1?1+Math.floor(R()*(PIERCES.length-1)):0,tat:R()<0.22?1+Math.floor(R()*(TATS.length-1)):0,
    sh,df,sp,rg:R()<RANGE_ODDS[ht],base:{sh,df,sp},tk:{sh:0,df:0,sp:0},fm:{sh:0,df:0,sp:0},mood:'ok',trust:0,talked:false,ph:R()*10,eye:R()*0.3-0.15,teeth:R()<0.35,x:null,tr:{sh:0,df:0,sp:0},idle:0,notes:{},en:4};
}
const rating=p=>p.sh*1.2+p.df+p.sp*0.6+p.h*1.5;
// Energy runs from 4 (fresh) down to 1 (worn out). Playing costs it, a match off gives it back.
const energyOf=p=>p.en===undefined?4:p.en;
// The table in the season leagues (Harry, 26 Nov 2026), as in the NBA: wins, losses, winning percentage (PCT) and games behind
// (GB), ranked by PCT. A team that has played fewer than half the regular season (13 of 26 in the Winter League) is ranked after
// the teams that have, so a hot late start cannot take a play-off place; while nobody has played that many, nobody is held back
// and all are ranked by PCT alone (until 13 Dec 2026 the bar was then the most matches anyone had played, so a team one match
// behind, e.g. Sicarias del cierzo at 1-0 after match 2, was put below even teams without a win). Ties: see rankTeams below. League 1 keeps its points table to the end.
const PO_MIN_SHARE=0.5;
const pctOf=t=>((t.w||0)+(t.l||0))?(t.w||0)/((t.w||0)+(t.l||0)):0;
function tableNeed(ts,reg){const most=Math.max(0,...ts.map(t=>(t.w||0)+(t.l||0))),half=Math.ceil((reg||0)*PO_MIN_SHARE);return half&&most>=half?half:0;}
// Ties (Harry, 27 Dec 2026, as in the NBA): teams level on PCT are ranked by their winning percentage in the matches among
// themselves, two teams or five alike; teams still level start again among themselves only; then +/-, then points scored. Until then: head-to-head wins (only when the seeds were made),
// wins, +/-, points. The server works the percentages out after every match day (tieMarks, kept in pub.hh = {lg,p}), so the table
// shows the same order all season that the seeds will have; with `results` given they are counted afresh.
const hhOf=(t,no)=>{const h=t.hh!==undefined?t.hh:t.pub&&t.pub.hh;return h&&typeof h.p==='number'&&(no===undefined||h.lg===no)?h.p:0.5;};
function tieGroups(ts,reg){
  const need=tableNeed(ts,reg),short=t=>((t.w||0)+(t.l||0))<need?1:0;
  const s=[...ts].sort((a,b)=>short(a)-short(b)||pctOf(b)-pctOf(a));const out=[];
  for(let i=0;i<s.length;){let j=i;while(j<s.length&&short(s[j])===short(s[i])&&Math.abs(pctOf(s[j])-pctOf(s[i]))<1e-9)j++;out.push(s.slice(i,j));i=j;}
  return out;}
// THE NBA'S TIE-BREAK PROCEDURE (Harry, 27 Dec 2026: "exactly the same"; nba.com/standings, paragraphs L.2.a to L.2.c), with a 3nD
// division standing for the NBA's division and conference at once, so the criteria on division and conference records fall away
// (they are the overall PCT, already level) and so does "division winner". What is left, for two teams and for more alike:
//   1. the winning percentage in the matches among the tied teams (this league's regular season)
//   2. the winning percentage against the teams in a play-off place, teams level with the last such place included
//   3. the points difference against all opponents
// Applied in order. As soon as a criterion splits the group, the better go above, and every set of teams it left level starts
// again from criterion 1 among themselves only (L.2.c.2). The NBA then draws lots; here: points scored, then the name.
// A team with no such match counts as half (the NBA has no rule for it: there everybody has met).
const tieLast=(a,b)=>(b.pf||0)-(a.pf||0)||(a.name<b.name?-1:1);
function tiePct(g,results,opp){const ids=opp||new Set(g.map(t=>t.id)),w=new Map(),n=new Map();   // opp: the opponents that count (default: the tied teams themselves)
  const mine=new Set(g.map(t=>t.id));
  for(const m of results||[]){if(m.score_a===m.score_b)continue;
    for(const [me,o,won] of [[m.a,m.b,m.score_a>m.score_b],[m.b,m.a,m.score_b>m.score_a]])if(mine.has(me)&&ids.has(o)){n.set(me,(n.get(me)||0)+1);if(won)w.set(me,(w.get(me)||0)+1);}}
  return new Map(g.map(t=>[t.id,n.get(t.id)?(w.get(t.id)||0)/n.get(t.id):0.5]));}
// the teams in a play-off place by their record: the first 8 (6, 4, 2 in a small table) and everybody level with the last of them
function tieElig(ts,reg){const need=tableNeed(ts,reg),ok=ts.filter(t=>((t.w||0)+(t.l||0))>=need).sort((a,b)=>pctOf(b)-pctOf(a)),n=ok.length,k=n>=8?8:n>=6?6:n>=4?4:n>=2?2:0;
  if(!k)return new Set();const bar=pctOf(ok[k-1]);return new Set(ok.filter(t=>pctOf(t)>=bar-1e-9).map(t=>t.id));}
function tieOrder(g,results,elig){if(g.length<2)return g;
  const crit=[()=>tiePct(g,results),()=>tiePct(g,results,elig||new Set()),()=>new Map(g.map(t=>[t.id,(t.pf||0)-(t.pa||0)]))];
  for(const c of crit){const v=c(),s=[...g].sort((a,b)=>v.get(b.id)-v.get(a.id)),parts=[];
    for(let i=0;i<s.length;){let j=i;while(j<s.length&&Math.abs(v.get(s[j].id)-v.get(s[i].id))<1e-9)j++;parts.push(s.slice(i,j));i=j;}
    if(parts.length>1)return parts.flatMap(p=>tieOrder(p,results,elig));}   // split: those still level start again from the top
  return [...g].sort(tieLast);}
// the marks the server keeps for the table: a team's place inside its tied group as a number, the first the highest
function tieMarks(ts,reg,results){const out=new Map(),el=tieElig(ts,reg);for(const g of tieGroups(ts,reg))if(g.length>1)tieOrder(g,results,el).forEach((t,i)=>out.set(t.id,(g.length-i)/g.length));return out;}
function rankTeams(ts,reg,results,no){const out=[],el=results?tieElig(ts,reg):null;
  for(const g of tieGroups(ts,reg))out.push(...(g.length<2?g:results?tieOrder(g,results,el):[...g].sort((a,b)=>hhOf(b,no)-hhOf(a,no)||((b.pf||0)-(b.pa||0))-((a.pf||0)-(a.pa||0))||tieLast(a,b))));
  return out;}
const gamesBehind=(t,lead)=>lead?(((lead.w||0)-(t.w||0))+((t.l||0)-(lead.l||0)))/2:0;
const pctText=t=>{const g=(t.w||0)+(t.l||0);if(!g)return '.000';const p=pctOf(t);return p>=1?'1.000':p.toFixed(3).replace(/^0/,'');};
const tiredOf=p=>(4-energyOf(p))/3;      // 0 = fresh, 1 = worn out
const ENERGY={COST:1.0,REST:1.5,PART_REST:0.5,NIGHT:0.3};   // a whole match played; a whole match off; the bench time of someone who played part of it; what everybody gets back between two match days whatever they did (Harry, 14 Nov 2026: three matches a week left too many at two dots)
const STATNAME={sh:'attack',df:'defence',sp:'speed'};
const nrm=v=>(v-2.5)/1.5; // a stat of 1..4 as -1..1
// nudge a stat; returns +1/-1 when a whole dot is gained or lost
// A stat = the player's natural level (`base`, the dots they were drafted with) + what talks have done (`tk`, stays
// until another talk moves it) + match form (`fm`, fades by FORM_FADE a week, as a hot or cold game does in real
// basketball: skill does not change from one game to the next, only form), all within STAT_BAND of the base.
// Players from before 9 Nov 2026 get their base the first time a stat moves.
const STAT_BAND=0.5,FORM_FADE=0.3;
// p.tr = the real change of the dot since before the last match, for the arrow (20 Dec 2026: it counted moves cut off at the band and missed the fading)
function bump(p,k,d,kind){
  p.base=p.base||{};if(p.base[k]===undefined)p.base[k]=p[k];p.tk=p.tk||{};p.fm=p.fm||{};if(p.tk[k]===undefined)p.tk[k]=0;if(p.fm[k]===undefined)p.fm[k]=0;
  if(kind==='talk')p.tk[k]=clamp(p.tk[k]+d,-STAT_BAND,STAT_BAND);else p.fm[k]=clamp(p.fm[k]+d,-STAT_BAND,STAT_BAND);
  const before=Math.round(p[k]),old=p[k];p[k]=clamp(clamp(p.base[k]+p.tk[k]+p.fm[k],p.base[k]-STAT_BAND,p.base[k]+STAT_BAND),1,4);p.tr[k]+=p[k]-old;const after=Math.round(p[k]);return after>before?1:after<before?-1:0;}
// match form fades a little every week; the talks' part stays
function fadeForm(p){if(!p.fm||!p.base)return;for(const k of ['sh','df','sp']){if(!p.fm[k])continue;p.fm[k]*=1-FORM_FADE;if(Math.abs(p.fm[k])<0.01)p.fm[k]=0;const old=p[k];p[k]=clamp(clamp(p.base[k]+(p.tk&&p.tk[k]||0)+p.fm[k],p.base[k]-STAT_BAND,p.base[k]+STAT_BAND),1,4);if(p.tr)p.tr[k]+=p[k]-old;}}
function makeTeam(name,players,human){return {name,players,kit:randomKit(),starters:[],subs:[],ball:null,sheet:{tempo:1,shots:1,def:0,off:0,guard:0,boards:1},w:0,l:0,pf:0,pa:0,human:!!human,skill:0.25+0.75*R(),style:{tempo:Math.floor(R()*3),shots:Math.floor(R()*3),def:Math.floor(R()*3),off:Math.floor(R()*3),guard:Math.floor(R()*3),boards:Math.floor(R()*3)},lastSheet:null,lastDay:''};}
const byId=(team,id)=>team.players.find(p=>p.id===id);
// ───────────────────────── playing time ─────────────────────────
// A manager may give each of the five named players a share of the match in quarters (none, a quarter, a half, three
// quarters, the whole match), twelve quarters in all since three are on the court the whole time, and the coach rotates
// to those shares; who goes in and out when is the computer's. Kept as minutes of 40 in steps of 10. Without a plan
// the bench works as described in `subs` (idea of a friend of Harry's, 12 Nov 2026; quarters: Harry, same day).
const MINS={game:40,total:120,step:10};
function cleanMins(team){const m=team.mins;if(!m||typeof m!=='object'){team.mins=null;return null;}
  const ids=[...(team.starters||[]),...(team.subs||[])];if(ids.length!==5){team.mins=null;return null;}
  const out={};let sum=0;for(const id of ids){const v=m[id];if(!Number.isInteger(v)||v<0||v>MINS.game||v%MINS.step){team.mins=null;return null;}out[id]=v;sum+=v;}
  if(sum!==MINS.total){team.mins=null;return null;}team.mins=out;return out;}
function tallestId(team){return team.players.reduce((a,b)=>a.h>b.h?a:b).id;}
// "The top scorer sits out" (Harry, 17 Dec 2026): the player with the most points for this team in this league. team.topS is set by
// the caller from the league's tally; without one (a new team, a computer team) it is the best attacker. He may stay named in the
// line-up: like an injured player he is replaced for the match, by the best player left, who takes over his playing time
function sitsOut(team,rule){if(rule!=='top_out'||!team.players.length)return null;if(team.topS!=null&&byId(team,team.topS))return team.topS;
  return [...team.players].sort((a,b)=>b.sh-a.sh||rating(b)-rating(a)||a.id-b.id)[0].id;}
const isMedium=p=>p.ht===undefined?p.h>0.25&&p.h<=0.5:p.ht===1;
function enforceRule(team,rule){
  if(rule==='tall_out'){const t=tallestId(team);team.starters=team.starters.filter(id=>id!==t);team.subs=team.subs.filter(id=>id!==t);if(team.ball===t)team.ball=null;}
  team.starters=team.starters.filter(id=>byId(team,id));
  team.subs=team.subs.filter(id=>byId(team,id)&&!team.starters.includes(id)).slice(0,2);
  cleanOrders(team,rule);cleanMins(team);
  if(team.ball&&!team.starters.includes(team.ball))team.ball=null;
}
function weekReset(team,first){for(const p of team.players){p.talked=false;p.lastRes='';if(!first)fadeForm(p);if(!first&&R()<0.3&&p.mood!=='ok'&&!p.ignored)p.mood='ok';}team.teamTalked=false;team.room=0;team.roomRep=false;}

// ───────────────────────── bots ─────────────────────────
function botPrepare(team,opp,rule,oppLast){
  const sk=team.skill===undefined?0.5:team.skill;
  for(const p of team.players){
    if(R()<0.6)p.mood=R()<0.3+0.65*sk?pick(['happy','happy','cool','cool','ok']):pick(['ok','ok','nervous','sad','angry']);
    if(R()<0.3)p.trust=clamp(p.trust+(R()<0.25+0.6*sk?1:-1),-2,2);
    if(R()<0.35){const k=pick(['sh','df','sp']);p[k]=clamp(p[k]+(R()<(0.25+0.55*sk)*clamp((4-p[k])/1.5,0.15,1)?0.15:-0.1),1,4);}
  }
  const sheet={...team.style};
  const r=rule,wise=()=>R()<0.5+0.5*sk;
  team.orders={behind:wise()?{k:pick(['press','fast','outside']),talk:wise()?pick(['honest','challenge','demand']):null}:null,close:wise()&&R()<0.4?{k:null,talk:'honest'}:null,ahead:wise()&&R()<0.6?{k:'slow',talk:null}:null};
  if(r==='attack'){if(wise())sheet.tempo=2;if(wise()&&sheet.shots===0)sheet.shots=1;}
  if(r==='defence'&&wise())sheet.def=2;
  if(r==='speed'&&wise())sheet.tempo=2;
  if(r==='paint'&&wise())sheet.shots=0;
  if(r==='iron'){if(wise())sheet.tempo=0;if(wise()&&sheet.def===2)sheet.def=0;}
  if(r==='three5'){if(wise())sheet.shots=2;if(wise())sheet.def=0;}
  if(r==='moving_hoop'||r==='tiny_court'){if(wise())sheet.shots=0;}
  if(r==='tiny_court'&&wise())sheet.tempo=0;
  if(r==='slippery'&&wise())sheet.def=2;
  if(r==='first11'&&wise())sheet.tempo=2;
  if(r==='no_dribble'&&wise())sheet.tempo=0;
  if(r==='low_ceiling'&&wise())sheet.shots=2;
  if(r==='inside_only'){if(wise())sheet.shots=0;if(team.orders.behind&&team.orders.behind.k==='outside')team.orders.behind.k=wise()?'press':'outside';}
  let avail=team.players;if(r==='tall_out'){const t=tallestId(team);avail=avail.filter(p=>p.id!==t);}{const o=sitsOut(team,r);if(o!==null)avail=avail.filter(p=>p.id!==o);}
  const score=p=>-1.3*(4-energyOf(p))+rating(p)+(r==='attack'?p.sh:0)+(r==='defence'?p.df:0)+(r==='speed'?p.sp:0)+(r==='paint'?p.h*2:0)+(r==='tiny_court'?p.h*2:0)-(r==='low_ceiling'?p.h*1.5:0)+(p.mood==='sad'||p.mood==='nervous'?-1:0)+(p.mood==='happy'?0.5:0)+(r==='hotheads'&&p.mood==='angry'?1.5:0)+(r==='party'&&p.mood==='happy'?1.5:0);
  const ranked=[...avail].sort((a,b)=>score(b)-score(a));const top=ranked.slice(0,3);
  team.starters=top.map(p=>p.id);team.subs=ranked.slice(3,5).map(p=>p.id);team.ball=[...top].sort((a,b)=>b.sh-a.sh)[0].id;
  // the newer dials: fit them to the players' state and to what the opponent showed last Sunday
  const star=byId(team,team.ball),ro=top.reduce((x,p)=>x+MOODFX[p.mood][2]+0.08*p.trust,0)/3;
  const ls=oppLast||null;
  if(wise()){
    if(sheet.off===1&&(star.mood==='nervous'||star.mood==='sad'||star.sh<2.5))sheet.off=0;
    if(sheet.off===2&&ro<0.95)sheet.off=0;
    if(sheet.off===0&&ro>=1.04)sheet.off=2;
    if(sheet.off!==1&&star.sh>=3.5&&(star.mood==='happy'||star.mood==='cool'))sheet.off=1;
  }
  if(ls){
    if(wise())sheet.guard=ls.off===1?2:(ls.off===0&&sheet.guard===2?0:sheet.guard);
    if(wise()&&ls.guard===2&&sheet.off===1)sheet.off=0;
    if(wise()&&ls.def===1&&sheet.shots===0)sheet.shots=1;
    if(ls.off===2&&sheet.def!==2&&r!=='iron'&&R()<0.5*sk)sheet.def=2;
  }
  if(opp&&wise()){
    const ot=[...opp.players].sort((a,b)=>rating(b)-rating(a)).slice(0,3);const av=(a,f)=>a.reduce((x,p)=>x+f(p),0)/a.length;
    if(av(ot,p=>p.sp)>av(top,p=>p.sp)&&ls&&ls.tempo===2)sheet.boards=0;
    else if(av(top,p=>p.h)>av(ot,p=>p.h)+0.12)sheet.boards=2;
    else if(sheet.boards===2&&av(ot,p=>p.sp)>av(top,p=>p.sp))sheet.boards=1;
    else if(sheet.boards===0&&av(ot,p=>p.sp)<=av(top,p=>p.sp))sheet.boards=1;
    if(sheet.tempo===2&&av(ot,p=>p.sp)>=av(top,p=>p.sp)&&r!=='first11'&&r!=='attack')sheet.tempo=1;
  }
  if(sheet.off===2&&sheet.tempo===2&&wise())sheet.tempo=1;
  if(r==='tiny_court'||r==='no_dribble'){if(sheet.boards===0&&wise())sheet.boards=1;}
  team.sheet=sheet;
}

// ───────────────────────── the match ─────────────────────────
function obey(p){return clamp(MOODFX[p.mood][2]+BAL.trust*p.trust,0.2,1);}
// how much the dots weigh in a shot, against moods, energy and tactics: attack on long shots, attack on close shots, height, defence.
// All 1 in the first release: the squad then explained ~2% of a season and the manager ~65% (season simulator, 9 Nov 2026).
const DOT={sh3:1.6,sh2:3,h:2.5,df:2.5};
// The balance knobs (24 Nov 2026, Harry: tactics that fit the squad, talks about a quarter of the results, the draft and the
// transfers mattering more).
//  mood: how much a mood moves a shot (shooter and defender, the star's mood under star ball, the tempo by mood)
//  trust: how much trust moves obedience; neglect: trust lost per match by an ignored player; talkStat: the stat lift of a talk
//  dot: how much a dot of shooting, defence and height moves a shot (the draft and the transfers)
//  tempoFit: fast tempo pays for the quicker team and costs the slower one (slow tempo the other way round)
//  starFit: star ball pays by how much better the star shoots than his teammates; three: the base of a long shot
// Before (until 24 Nov 2026): {mood:1,trust:0.08,neglect:1,talkStat:1,dot:1,tempoFit:0,starFit:0,three:0.33,fastTire:0.009,setPlay:0,zone:0}:
// talks explained 45% of the differences between teams and the draft 2%; slow tempo, sharing and shooting from outside were best for
// everyone. Tuned in 5 rounds of 160 leagues (3nD-tests/localseason/tune.sh), then proved over 1000 leagues (grand_study.js).
const PRESS_MID={h:0.5,sp:0,tired:0.15};
// one of a list, by weight (weights below zero count as zero)
function wpick(arr,f){const w=arr.map(p=>Math.max(0,f(p)));let x=R()*w.reduce((s,v)=>s+v,0);for(let i=0;i<arr.length;i++){x-=w[i];if(x<=0)return arr[i];}return arr[arr.length-1];}
// The box score of one side after a match: a row per player who was named or played: the three who started first (also
// one who filled a gap in the line-up), then the other named players, then anyone else who played (12 Dec 2026).
// [id, name, possessions on the court, points, shots made, shots taken, threes made, threes taken, rebounds, steals,
// ball losses, shots guarded, shots allowed]. "Stops" on the page = guarded - allowed. About 60 bytes a player.
function boxOf(X){
  const T=X.T,first=(X.start||[]).map(id=>byId(T,id)).filter(Boolean);
  const named=[...(T.starters||[]),...(T.subs||[])].map(id=>byId(T,id)).filter(p=>p&&!first.includes(p));
  const extra=T.players.filter(p=>!first.includes(p)&&!named.includes(p)&&X.st[p.id]&&X.st[p.id].min>0);
  // box rows: [13], [14] = shots made and taken in crunch time (since 14 Dec 2026)
  return [...first,...named,...extra].map(p=>{const s=X.st[p.id];return s?[p.id,p.n,s.min,s.pts,s.fgm,s.fga,s.m3,s.a3,s.reb,s.stl,s.to,s.dg,s.da,s.lateM||0,s.lateA||0]:null;}).filter(Boolean);
}   // an average ball handler: height, speed (as -1..1) and tiredness
function playMatch(A,B,ruleKey){
  const rule=ruleKey;
  const mk=T=>{
    const out=sitsOut(T,rule);
    let avail=T.players.filter(p=>!(p.inj>0)&&p.id!==out);if(avail.length<3)avail=[...avail,...T.players.filter(p=>p.inj>0&&p.id!==out).sort((a,b)=>a.inj-b.inj).slice(0,3-avail.length)];   // never fewer than three: the least hurt play
    if(rule==='tall_out'){const t=tallestId(T);avail=avail.filter(p=>p.id!==t);}   // the tallest sits out (until 12 Dec 2026 this line sat inside the comment above and never ran)
    const court=T.starters.map(id=>avail.find(p=>p.id===id)).filter(Boolean);
    // a manager who named nobody is punished: the three weakest players start (a line-up cut short by the rule of the
    // week is still filled with the best of the rest)
    const noLineup=!(T.starters||[]).length;
    const rest=avail.filter(p=>!court.includes(p)).sort((a,b)=>noLineup?rating(a)-rating(b):rating(b)-rating(a));
    while(court.length<3&&rest.length)court.push(rest.shift());
    const bench=(T.subs||[]).map(id=>avail.find(p=>p.id===id)).filter(p=>p&&!court.includes(p)).slice(0,2);
    // a named player who cannot play (injured, or the tallest in a tallest-out week; 14 Dec 2026: the tallest left a hole on the bench):
    // the bench is filled back up to the substitutes the manager named, with the best left
    if([...(T.starters||[]),...(T.subs||[])].some(id=>T.players.some(q=>q.id===id)&&!avail.some(q=>q.id===id))){
      const want=Math.min(2,(T.subs||[]).length);for(const p of avail.filter(p=>!court.includes(p)&&!bench.includes(p)).sort((a,b)=>rating(b)-rating(a))){if(bench.length>=want)break;bench.push(p);}}
    const st={};for(const p of avail)st[p.id]={pts:0,fga:0,fgm:0,a3:0,m3:0,to:0,free:0,bonus:0,bench:!court.includes(p),f:0.3*tiredOf(p),min:0,den:0,cut:0,cutM:0,shad:0,shadM:0,reb:0,stl:0,dg:0,da:0};
    // the playing-time plan, as shares of the match, when it is whole and the rules allow substitutions
    // a named player who cannot play (injured, or the tallest in a tallest-out week): the one who steps in takes over his share
    // (14 Dec 2026, Harry: "everything should be trusted"; until then an injured or sat-out starter dropped the whole plan without
    // a word, and an injured substitute's share went to the starters)
    const named=[...(T.starters||[]),...(T.subs||[])],five=[...court,...bench],gone=named.filter(id=>!five.some(p=>p.id===id)),fresh=five.filter(p=>!named.includes(p.id));
    const plan=(!noLineup&&rule!=='iron'&&rule!=='first11'&&court.length===3&&bench.length===2&&fresh.length===gone.length&&cleanMins(T))?Object.fromEntries(five.map(p=>[p.id,T.mins[named.includes(p.id)?p.id:gone[fresh.indexOf(p)]]/MINS.game])):null;
    const head=rule==='underdog'||rule==='streak'?(T.head||0):0;   // Hot streak (1 Jan 2027): the caller sets a head start below zero   // Underdog week: the lower team starts with points (set by the caller from the table)
    // tip-off with a playing-time plan (14 Dec 2026): the three with the most time start, a named starter first when level, so a
    // starter set to none never plays and a substitute set to the whole match plays all of it (until then one swap a possession)
    if(plan){const five=[...court,...bench].sort((p,q)=>plan[q.id]-plan[p.id]||(court.includes(q)?1:0)-(court.includes(p)?1:0));court.splice(0,3,...five.slice(0,3));bench.splice(0,bench.length,...five.slice(3));
      for(const p of five)st[p.id].bench=!court.includes(p);}
    // a star who cannot play (14 Dec 2026): the player who stepped into the starting three is the star (until then star ball quietly became sharing)
    const ball=T.ball&&!avail.some(p=>p.id===T.ball)?((court.find(p=>!(T.starters||[]).includes(p.id))||{}).id||null):T.ball;
    return {T,court,bench,st,noLineup,poGame:!!T.poGame,sheet:{...T.sheet},ball,half:null,lift:0,head,score:head,steals:0,oreb:0,fast:0,rb:rule==='streak'?0:head,playQ:0,playN:0,len:0,out,short:rule==='first20',plan,planOff:false,start:court.map(p=>p.id),room:T.room||0};
  };
  const a=mk(A),b=mk(B);
  const short=rule==='first20',MARGIN=marginOf(rule);let htDone=false;
  let P=short?SHORT.cap:rule==='first11'?60:Math.round((POSS[A.sheet.tempo]+POSS[B.sheet.tempo])/2);
  const half=short||rule==='first11'?-1:Math.floor(P/2);
  const noRun=rule==='no_dribble'||rule==='tiny_court';
  const hMul=rule==='tiny_court'?3.5:rule==='paint'?1.8:1;
  const aMul=rule==='attack'?2:1,dMul=rule==='attack'?0.5:rule==='defence'?2:1,sMul=rule==='speed'?2:1;
  const avg=(arr,f)=>arr.reduce((s,p)=>s+f(p),0)/arr.length;
  const rawObey=p=>MOODFX[p.mood][2]+BAL.trust*p.trust;
  const shadowOf=p=>SHADOW.df*nrm(p.df)+(TRAITS_LIVE&&p.lock?LOCK.shadow:0);   // how well he shadows: his defence, and lockdown
  const stopperOf=X=>[...X.court].sort((p,q)=>shadowOf(q)-shadowOf(p)||q.df-p.df)[0];   // the best shadow takes the job
  function possession(O,D,late,second){
    const os=O.sheet,ds=D.sheet;
    const star=O.court.find(p=>p.id===O.ball)||null;
    const focus=star&&os.off===1?star:[...O.court].sort((p,q)=>q.sh-p.sh)[0]; // the one the defence worries about: the star when the team plays star ball, else its best shooter (Harry, 19 Nov 2026: a weak player named star as a decoy drew the double)
    // who shoots
    let shooter=null,hog=false;
    for(const p of [...O.court].sort(()=>R()-0.5)){if(R()>obey(p)&&R()<0.5){shooter=p;hog=true;break;}}
    if(!shooter){
      if(star&&R()<(late?0.6:[0,0.55,0.3][os.off]))shooter=star;
      else{const w=O.court.map(p=>p.sh+0.5);let x=R()*w.reduce((s,v)=>s+v,0);for(let i=0;i<w.length;i++){x-=w[i];if(x<=0){shooter=O.court[i];break;}}shooter=shooter||O.court[0];}
    }
    // deny the ball: the pass to their dangerous player is often cut off, and someone else shoots; now and then he cuts behind
    let cut=false,denier=null;
    if(ds.guard===2&&shooter===focus&&O.court.length>1){denier=denierOf(D);
      if(R()<denyChance(focus,denier,D)){const fs=O.st[focus.id];fs.den=(fs.den||0)+1;
        if(R()<clamp(DENY.cut-DENY.cutSp*denyEdge(denier,focus),0.05,0.4)){cut=true;fs.cut=(fs.cut||0)+1;}
        else{shooter=wpick(O.court.filter(p=>p!==focus),p=>p.sh+0.5);hog=false;}}}
    const sst=O.st[shooter.id];if(hog)sst.free++;
    const fx=MOODFX[shooter.mood],m=shooter.mood;
    const isF=shooter===focus,deny=ds.guard===2,shadow=ds.guard===1;
    // turnover
    // A press works best on those who handle the ball badly anyway: the tall, the slow and the tired. Against quick,
    // small, fresh players it wins little. `loose` is about -1..1 and close to zero for an average player, so a press
    // is worth the same as before on average. A team's ball losses in its match reports therefore say how to play it.
    const loose=1.4*(shooter.h-PRESS_MID.h)-0.5*(nrm(shooter.sp)-PRESS_MID.sp)+0.6*(tiredOf(shooter)-PRESS_MID.tired);
    let pTO=0.10+0.06*(shooter.h-0.5)+fx[1]+(ds.def===2?clamp(0.07+0.08*loose,0.01,0.17):0)-(noRun?0:0.02*nrm(shooter.sp)*sMul);
    if(ds.def===2)for(const d of D.court)pTO+=d.mood==='angry'?0.025:d.mood==='sad'?-0.025:0; // the furious hound the ball, the sulking jog
    pTO+=0.04*tiredOf(shooter);
    if(os.tempo===2&&m==='nervous')pTO+=0.05;
    if(ds.def===2&&m==='nervous')pTO+=0.03;
    if(rule==='slippery')pTO*=2;if(rule==='no_dribble')pTO*=1.4;
    if(R()<pTO){sst.to++;if(ds.def===2||rule==='defence'){D.steals++;const thief=D.st[wpick(D.court,d=>d.df+(d.mood==='angry'?1.5:0)+(d.mood==='sad'?-0.8:0)).id];thief.stl++;if(rule==='defence'){D.score++;D.rb++;thief.pts++;}}return;}
    let q=(O.lift||0)+(O.room||0)*BAL.room+swing(O,D);   // reading the room: the team talk lifts or drags the whole match (13 Dec 2026)
    if(ds.def===2)q+=0.035+0.012*D.court.filter(d=>d.mood==='sad').length; // broke the press
    if(os.tempo===0)q+=m==='nervous'?0.04:-0.015; // a slow attack meets a set defence
    if(os.tempo===2)q+=BAL.mood*(m==='happy'?0.03:m==='sad'?-0.06:0);
    if(rule==='no_dribble')q+=clamp(RULE_FX.pass*(avg(O.court,rawObey)-RULE_FX.passMid),RULE_FX.passLo,RULE_FX.passHi);   // passes only: trust moves the ball
    // how the attack is run
    let playK=0;   // how well a set play is run, 0 to 1: rehearsed moves open a zone
    if(hog)q-=(rule==='no_dribble'?0.16:0.08);
    else if(os.off===0)q+=0.03;
    else if(os.off===2){const pq=BAL.setPlay+clamp(0.7*(avg(O.court,rawObey)-0.93),-0.15,0.09)+(os.tempo===2?-0.04:os.tempo===0?0.02:0)-(ds.def===2?0.05:0);q+=pq;O.playQ+=pq;O.playN++;playK=clamp(pq/0.12,0,1);}
    else if(shooter===star){const rest=O.court.filter(p=>p!==star);q+=0.02+BAL.mood*(m==='happy'||m==='cool'?0.08:m==='nervous'?-0.11:m==='sad'?-0.09:m==='angry'&&shooter.temp!=='fighter'?-0.06:0)+(rest.length?BAL.starFit*(star.sh-avg(rest,p=>p.sh)):0);}   // star ball pays by how much better the star shoots
    else q+=0.03;
    // fast break
    let forceInside=false;
    const spAdv=avg(O.court,p=>p.sp-tiredOf(p))-avg(D.court,p=>p.sp-tiredOf(p));   // tired legs do not run
    if(!noRun)   // "speed is useless": until 17 Dec 2026 this line still counted it under the two rules without running
      q+=BAL.tempoFit*(avg(O.court,p=>p.sp)-avg(D.court,p=>p.sp))*BAL.speedBy[os.tempo];   // on the speed dots: tiredness already costs shots, balls and fast breaks   // being quicker always helps: a fast game makes the most of it, a steady one part, a slow one keeps a quicker opponent's edge small (24 Nov 2026; until then a slow game rewarded being slow and speed was worth nothing in itself)
    let pFB=0;
    if(!noRun&&!second){
      if(spAdv>0)pFB=(os.tempo===2?0.20:0)+(rule==='speed'?0.16:0)+(ds.boards===2?0.25:0); // crash against a quicker team and they are gone
      else if(spAdv>-0.4&&ds.boards===2)pFB=0.06;
      pFB+=0.03*D.court.filter(d=>d.mood==='sad').length-(ds.boards===0?0.20:0)-(ds.tempo===0?0.08:0); // getting back, or slowing the game, takes the running out of them
    }
    if(R()<pFB){q+=0.20;forceInside=true;O.fast++;}
    if(cut){q+=DENY.cutQ;forceInside=true;}   // a back-door cut: an easy close shot
    // who guards him
    const stp=shadow&&!forceInside?stopperOf(D):null;
    let def;if(cut&&denier)def=denier;else if(stp){if(isF)def=stp;else{const o=D.court.filter(d=>d!==stp);def=o.length?pick(o):stp;}}else def=pick(D.court);
    const dfx=MOODFX[def.mood];
    const three=!forceInside&&!(rule==='inside_only'&&os.shots===0)&&R()<[0.15,0.4,0.65][os.shots]+(shooter.sh>=3.5?0.05:0)+(rule==='three5'?RULE_FX.fiveTake*nrm(shooter.sh):0);   // long shots for four: good shooters take them, poor ones go inside
    const zoneIn=(ds.def===1?(def.mood==='angry'?0:def.mood==='cool'?-0.19:-0.17):0)*(1-BAL.playZone*playK);const dW=ds.def===1?0.4:1; // a furious defender wanders out of the zone; a zone guards the hoop, hides weak defenders and wastes strong ones (inside -0.17 balances the second shots it gives up under DOTW 3, measured 9 Nov 2026)
    let pm;
    if(three){pm=BAL.three+BAL.dot*(BAL.sh3*DOT.sh3*nrm(shooter.sh)*aMul-0.04*DOT.df*nrm(def.df)*dMul*dW)+(ds.def===1?BAL.zone3:ds.def===0?BAL.man3:BAL.press3)+range3(shooter);}   // a zone leaves long shots open, a press bothers them (19 Dec 2026); range: a touch some players have
    else{pm=0.52+BAL.dot*(0.03*DOT.sh2*nrm(shooter.sh)*aMul+0.13*DOT.h*(jh(shooter)-jh(def))*hMul-0.05*DOT.df*nrm(def.df)*dMul*dW)+zoneIn-(isFat(def)?FAT.inside:0)+(ds.def===2?BAL.pressIn:0);}   // a fat defender holds their ground under the hoop
    if(rule==='low_ceiling')pm-=RULE_FX.lowCeil*Math.max(0,shooter.h-RULE_FX.lowFrom);   // only those taller than medium have to duck
    if(rule==='three5'&&three)pm+=RULE_FX.five*nrm(shooter.sh);   // long shots for four: the shooters' week
    pm+=-(three?0.10:0.07)*tiredOf(shooter)+0.05*tiredOf(def);   // tired legs miss, long shots most of all (meta-analysis of shooting under fatigue, 2025)
    if(ds.def===1)pm-=BAL.zone;   // a zone that is set
    pm+=(q+BAL.mood*(fx[0]-dfx[3])-0.12*sst.f+0.08*D.st[def.id].f)*(three?0.67:1); // a long shot is worth more, so the same edge moves it less
    let tag=0;
    if(!forceInside){
      if(shadow){pm+=BAL.shadow;if(isF){pm+=SHADOW.base-SHADOW.df*nrm(def.df)-(TRAITS_LIVE&&def.lock?LOCK.shadow:0)+(def.mood==='cool'?-0.05:def.mood==='angry'&&def.temp!=='fighter'?0.09:def.mood==='sad'?0.07:0);tag=1;sst.shad++;(sst.shadBy=sst.shadBy||{})[def.id]=(sst.shadBy[def.id]||0)+1;}else pm+=[0.04,0.03,0.06][os.off];}   // the shadow is a smaller bet than the double (Harry, 19 Nov 2026: it gained against every attack, about +11 against star ball, +4 against sharing, +8 against set plays; on the twenty-minute match now about +5, -2, 0, the double +9, -5, +3)
      if(deny&&!isF)pm+=DENY.help[os.off];   // one defender busy denying: the others get less help
    }
    if(shooter.temp==='fighter'&&shooter.mood==='angry')pm+=0.08;   // a fighter shoots better when angry (0.11 until 14 Nov 2026: challenging a fighter was worth more than any other talk, and trash talk at fighters cost the sender 11 points; Harry: unfair)
    if(late){if(shooter.mood==='happy'||shooter.mood==='cool')pm+=0.04;if(shooter.mood==='nervous'&&!shooter.clutch)pm-=0.08;if(shooter.temp==='showoff')pm+=0.04;if(shooter.clutch)pm+=GIFT.clutch;}   // a clutch player rises in crunch time and never freezes
    if(O.poGame&&shooter.biggame)pm+=GIFT.big;   // a big-game player in a play-off game   // a proud player rises to the big moment (narcissism and performance under pressure)
    sst.fga++;if(BAL.shotTire)sst.f=Math.min(1,sst.f+BAL.shotTire);   // shooting tires you (Harry, 27 Dec 2026: a player on 60 with teammates on 2 to 5 was not basketball): every shot adds to the tiredness of this match, so a player who takes most of his team's shots misses more as it goes on and defends worse; 240 leagues: 50+ games 0.93% to 0.53%, the core holds (BALANCE.md)
    if(three)sst.a3++;if(late)sst.lateA=(sst.lateA||0)+1;const dst=D.st[def.id];dst.dg++;   // lateA: shots taken in crunch time (14 Dec 2026, shown under the box score)
    if(rule==='inside_only'&&three)O.waved=(O.waved||0)+1;   // Inside only (Harry, 1 Jan 2027): a long shot is waved off, in or not
    if(!(rule==='inside_only'&&three)&&R()<clamp(pm,0.05,0.9)){dst.da++;
      let pts=three?(rule==='three5'?RULE_FX.long:rule==='paint'?2:3):(rule==='paint'?3:2);
      if(rule==='three5'&&three)O.rb+=RULE_FX.long-3;if(rule==='paint'&&!three)O.rb+=1;
      if(rule==='speed'&&forceInside){pts=3;O.rb+=1;}
      if(rule==='hotheads'&&shooter.mood==='angry'){pts++;sst.bonus++;O.rb++;}
      if(rule==='oldhands'&&(shooter.age||0)>=30){pts++;sst.bonus++;O.rb++;}   // Old hands' night (26 Nov 2026)
      if(rule==='heavy'&&shooter.bd===2){pts++;sst.bonus++;O.rb++;}   // Heavyweights' night (26 Nov 2026)
      if(rule==='freshlegs'&&energyOf(shooter)>=RULE_FX.freshFrom){pts++;sst.bonus++;O.rb++;}   // Fresh legs night (26 Nov 2026): energy before the match
      if(rule==='medium'&&isMedium(shooter)){pts++;sst.bonus++;O.rb++;}   // Medium players' night (17 Dec 2026)
      if(rule==='rookies'&&shooter.age&&shooter.age<=23){pts++;sst.bonus++;O.rb++;}   // Rookies' night (26 Nov 2026)
      if(rule==='party'&&shooter.mood==='happy'){pts++;sst.bonus++;O.rb++;}
      if(rule==='bench'&&sst.bench&&sst.min<=half){O.rb+=pts;pts*=2;}   // only his first half of the match on the court (14 Dec 2026: two substitutes planned for the whole match won 63% instead of 50%)
      sst.fgm++;if(three)sst.m3++;sst.pts+=pts;O.score+=pts;if(late)sst.lateM=(sst.lateM||0)+1;   // made in crunch time (a clue to clutch players)
      if(tag===1)sst.shadM++;if(cut)sst.cutM=(sst.cutM||0)+1;
    }else{
      // the miss: a second shot for the attack, or the defence takes the ball. The rebound goes to a player: the tall
      // ones and the ones sent to crash (or to get back) take most of them.
      let kept=false;
      if(!second){
        const hAdv=avg(O.court,jh)-avg(D.court,jh);
        const pr=0.22+0.13*hAdv*hMul+(rule==='rebounds'?RULE_FX.reb*hAdv+RULE_FX.rebFat*(O.court.filter(isFat).length-D.court.filter(isFat).length):0)+(os.boards===2?0.10+0.20*hAdv:os.boards===0?-0.07:0)+(ds.def===1?0.05:0)+0.03*(O.court.filter(p=>p.mood==='angry').length-O.court.filter(p=>p.mood==='sad').length)+FAT.team*(O.court.filter(isFat).length-D.court.filter(isFat).length);   // nobody boxes out in a zone: more second shots (Syracuse's 2-3 zone gave up ~33% of misses against a normal ~28%)
        if(R()<clamp(pr,0.03,0.6)){kept=true;O.oreb++;const rbr=O.st[wpick(O.court,p=>0.25+jh(p)+(os.boards===2?0.4:0)+(isFat(p)?FAT.reb:0)).id];rbr.reb++;if(rule==='rebounds'){O.score++;O.rb++;rbr.pts++;rbr.bonus++;}possession(O,D,late,true);}   // Rebound frenzy (26 Nov 2026): a point for the offensive rebound
      }
      if(!kept)D.st[wpick(D.court,p=>0.25+jh(p)+(ds.boards===0?0.3:0)+(isFat(p)?FAT.reb:0)).id].reb++;
    }
  }
  function tire(X){X.len++;const sh=X.sheet;const stp=sh.guard===1?stopperOf(X):sh.guard===2?denierOf(X):null;
    for(const p of X.court){X.st[p.id].min++;X.st[p.id].f=Math.min(1,X.st[p.id].f+POSS_SCALE*tireOf(p)*(0.011+(sh.tempo===2?BAL.fastTire:sh.tempo===0?-0.003:0)+(sh.def===2?0.011:0)+(sh.boards===2?0.005:0)+(sh.off===1&&p.id===X.ball?0.008:0)+(p===stp?(sh.guard===1?SHADOW.tire:BAL.dnTire):0)));}}   // big and heavy bodies tire faster
  // The bench works like a real one: a substitute comes on for a starter who has tired enough, and only when the fresh
  // player is worth more on the court right now (dots against tiredness; under the bench rule a substitute scores
  // double, so they are worth more). Named substitutes can only help; weak ones simply stay seated. Until 11 Nov 2026
  // the most tired starter was swapped for a substitute whatever their quality, so naming no substitutes paid 6 points.
  const worth=(X,p)=>rating(p)-3*X.st[p.id].f-2*tiredOf(p)+(rule==='bench'&&X.st[p.id].bench&&X.st[p.id].min<=half?4:0);
  // an injury: the player limps off at once and the best substitute comes on; never fewer than two on the court
  function hurt(X,i){
    const sh=X.sheet,hard=1+(sh.tempo===2?0.2:sh.tempo===0?-0.15:0)+(sh.def===2?0.2:0)+(sh.boards===2?0.08:0);
    for(const p of [...X.court]){const s=X.st[p.id];
      if(!(R()<injRate(p,clamp(tiredOf(p)+0.4*s.f,0,1),hard)))continue;
      const fresh=rule==='iron'?null:[...X.bench].sort((u,v)=>worth(X,v)-worth(X,u))[0];
      if(!fresh&&X.court.length<=2)return;   // nobody can come on and only two are left: they play on
      s.injured=(short?!htDone:i<half||half<0)?'first half':'second half';s.injAt=i;X.hurt=(X.hurt||[]).concat(p.id);
      const k=X.court.indexOf(p);
      if(fresh){X.court[k]=fresh;X.bench.splice(X.bench.indexOf(fresh),1);}else X.court.splice(k,1);
      if(X.keep===p.id)X.keep=null;
      return;}}
  function subs(X){for(const p of X.bench)X.st[p.id].f=Math.max(0,X.st[p.id].f-0.25);
    if(!X.bench.length)return;
    const tired=[...X.court].filter(p=>p.id!==X.keep).sort((p,q)=>worth(X,p)-worth(X,q))[0];   // the player named at half-time stays on
    const fresh=[...X.bench].sort((p,q)=>worth(X,q)-worth(X,p))[0];
    if(tired&&fresh&&X.st[fresh.id].f<X.st[tired.id].f-0.07&&worth(X,fresh)>worth(X,tired)+0.1){X.court[X.court.indexOf(tired)]=fresh;X.bench[X.bench.indexOf(fresh)]=tired;}}
  // the playing-time plan: after every possession the three most owed minutes are on the court (one change at a time,
  // and only for a whole possession's difference, so nobody yo-yos); a bench player's legs recover meanwhile
  function rotate(X,i,sw=0){if(!X.plan||X.planOff)return;
    if(!sw)for(const p of X.bench)X.st[p.id].f=Math.max(0,X.st[p.id].f-0.04*POSS_SCALE);
    const owed=p=>(X.plan[p.id]||0)*(i+1)-X.st[p.id].min;
    const c=[...X.court].filter(p=>p.id!==X.keep).sort((p,q)=>owed(p)-owed(q))[0],b=[...X.bench].filter(p=>X.plan[p.id]!==undefined).sort((p,q)=>owed(q)-owed(p))[0];
    if(c&&b&&owed(b)-owed(c)>=1){X.court[X.court.indexOf(c)]=b;X.bench[X.bench.indexOf(b)]=c;if(sw<2)rotate(X,i,sw+1);}}   // up to three changes at once (14 Dec 2026)
  // half-time: each side reads the score and follows the order left for that case
  const bringOn=(X,p)=>{   // a bench player comes on for the most tired player on the court
    if(!X.bench.includes(p))return false;const tired=[...X.court].sort((u,v)=>X.st[v.id].f-X.st[u.id].f)[0];
    X.court[X.court.indexOf(tired)]=p;X.bench[X.bench.indexOf(p)]=tired;return true;};
  const swing=(O,D)=>{if(!O.half||!D.half)return 0;const g=O.score-D.score;let s=0;
    if(O.half.cond==='behind'&&g<0){const k=clamp(1+5*(avg(O.court,rating)/avg(D.court,rating)-1),0.3,1.7);   // the better the team, the more the urgency is worth
      s+=(O.half.order&&O.half.order!=='slow'?CB.push*k:0)+CB.ease*(D.half.order?0.5:1);}
    if(O.half.cond==='ahead'&&g>0)s-=CB.ease*(O.half.order?0.5:1);
    return s;};
  const halfTime=()=>{
    const m=a.score-b.score;
    for(const [X,d] of [[a,m],[b,-m]]){
      const cond=d>=MARGIN?'ahead':d<=-MARGIN?'behind':'close';
      X.half={us:X.score,them:X===a?b.score:a.score,cond,order:null,pid:null,failed:null,talk:null,gagged:false,up:[],down:[]};
      const o=oneOrder(X.T.orders&&X.T.orders[cond]);if(!o)continue;   // an order saved in the two-change format of 17-18 Nov 2026 counts as one order
      if(TONES.includes(o.talk)&&(X.T.ban||0)>0)X.half.gagged=true;
      else if(TONES.includes(o.talk)){X.half.talk=o.talk;X.lift=TALK_LIFT[TALK_SHARP[o.talk]||0];
        for(const p of X.T.players){const r=replyTo(p,o.talk);if(R()<Math.min(0.95,TALK_REACH*ageImp(p))&&p.mood!==r[1]){const was=p.mood;p.mood=r[1];
          const good=m=>m==='happy'||m==='cool',bad=m=>m==='sad'||m==='angry'||m==='nervous';
          if(good(p.mood)||(bad(was)&&!bad(p.mood)))X.half.up.push(p.n);else if(bad(p.mood)&&p.temp!=='fighter')X.half.down.push(p.n);}}}
      if(!orderOf(o.k))continue;
      if(o.k==='press')X.sheet.def=2;else if(o.k==='zone')X.sheet.def=1;else if(o.k==='slow')X.sheet.tempo=0;else if(o.k==='fast')X.sheet.tempo=2;else if(o.k==='outside')X.sheet.shots=2;else if(o.k==='inside')X.sheet.shots=0;
      else if(o.k==='fresh'){if(rule==='iron'||!X.bench.length){X.half.failed=rule==='iron'?'no substitutions under this rule':'nobody on the bench';continue;}for(const p of [...X.bench])bringOn(X,p);X.planOff=true;}   // the order outranks the playing-time plan
      else if(o.k==='star'){const p=X.court.find(q=>q.id===o.pid)||X.bench.find(q=>q.id===o.pid);
        if(!p){X.half.failed=X.st[o.pid]&&X.st[o.pid].injured?'that player is injured':o.pid===X.out?'that player had to sit out':'that player is not available';continue;}
        if(!X.court.includes(p)){if(rule==='iron'){X.half.failed='no substitutions under this rule';continue;}bringOn(X,p);X.planOff=true;}
        X.ball=p.id;X.sheet.off=1;X.half.pid=p.id;X.keep=p.id;}   // and they stay on the court to the end
      X.half.order=o.k;
    }
    if(!short)P=half+Math.round((POSS[a.sheet.tempo]+POSS[b.sheet.tempo])/4);   // the second half is as long as the new tempos say
  };
  // who has the first ball: side a, as always, when both play the same number of attacks; a coin toss when the first to a score wins
  const wonBy=short?SHORT.to:rule==='first11'?11:0,[F,G]=short&&R()<0.5?[b,a]:[a,b];
  for(let i=0;i<P;i++){
    if(i===half)halfTime();
    if(short&&!htDone&&Math.max(a.score,b.score)>=SHORT.ht){htDone=true;halfTime();}
    const late=(short?Math.max(a.score,b.score)>=SHORT.to*0.8:i>=P*0.8)&&Math.abs(a.score-b.score)<=MARGIN;
    possession(F,G,late);tire(F);rotate(F,i);hurt(F,i);
    if(wonBy&&F.score>=wonBy)break;
    possession(G,F,late);tire(G);rotate(G,i);hurt(G,i);
    if(wonBy&&G.score>=wonBy)break;
    if(short&&(i+1)%5===0){if(!a.plan||a.planOff)subs(a);if(!b.plan||b.planOff)subs(b);}
    if(!short&&rule!=='first11'&&rule!=='iron'&&(i+1)%Math.ceil(P/4)===0&&i<P-1){if(!a.plan||a.planOff)subs(a);if(!b.plan||b.planOff)subs(b);}
    if(rule==='first11'&&(i+1)%5===0){subs(a);subs(b);}
  }
  let guard=0;while(a.score===b.score&&guard++<40){possession(a,b,true);if(a.score!==b.score)break;possession(b,a,true);}
  if(a.score===b.score)a.score++;
  return {a,b};
}
// after a match, the player the defence went after: the one who was most denied and shadowed; if nobody did, the star
// (or the best shooter on the court)
// who shadowed their star: the one who guarded most of his shadowed shots (10 Dec 2026: until then the best defence dots were named, so a
// lockdown defender, or one replaced at the end, was never mentioned)
const shadowedBy=(X,yst)=>{const by=yst.shadBy||{},id=Object.keys(by).sort((a,b)=>by[b]-by[a])[0];return (id&&X.T.players.find(p=>String(p.id)===id))||[...X.court].sort((p,q)=>q.df-p.df)[0];};
const dblTarget=Z=>{const ps=Z.T.players.filter(p=>Z.st[p.id]),n=p=>(Z.st[p.id].den||0)+(Z.st[p.id].shad||0);
  const top=[...ps].sort((p,q)=>n(q)-n(p))[0];if(top&&n(top)>0)return top;
  return Z.T.players.find(p=>p.id===Z.ball&&Z.st[p.id])||[...Z.court].sort((p,q)=>q.sh-p.sh)[0];};
function reportLines(X,Y,won,rule){
  // X = our side, Y = theirs. Returns up to two short cause lines.
  const L=[];const ps=X.T.players.filter(p=>X.st[p.id]);
  const st=p=>X.st[p.id];
  const top=[...ps].sort((p,q)=>st(q).pts-st(p).pts)[0];
  const cold=[...ps].filter(p=>st(p).fga>=5&&st(p).fgm/st(p).fga<0.3).sort((p,q)=>st(q).fga-st(p).fga)[0];
  const hog=[...ps].filter(p=>st(p).free>=3).sort((p,q)=>st(q).free-st(p).free)[0];
  const benchHero=[...ps].filter(p=>st(p).bench&&st(p).pts>=12).sort((p,q)=>st(q).pts-st(p).pts)[0];
  const my3=ps.reduce((s,p)=>s+st(p).m3,0);
  const their3=Y.T.players.filter(p=>Y.st[p.id]).reduce((s,p)=>s+Y.st[p.id].m3,0);
  const tiredAvg=X.court.reduce((s,p)=>s+st(p).f,0)/X.court.length;
  const bonus=ps.reduce((s,p)=>s+st(p).bonus,0);
  const moodWhy=p=>p.mood==='sad'?'still sulking':p.mood==='nervous'?'a bundle of nerves':p.mood==='angry'&&p.temp!=='fighter'?'too angry to think':st(p).f>0.6?'running on fumes':'ice cold';
  const good=[],bad=[];
  if(X.out!=null){const o=X.T.players.find(p=>p.id===X.out);if(o)bad.push([4,`${o.n} had to sit out: the top scorer does not play under this rule.`]);}
  if(top&&st(top).pts>=14)good.push([st(top).pts,`${top.n}${top.mood==='happy'?', buzzing,':top.mood==='cool'?', locked in,':top.mood==='angry'&&top.temp==='fighter'?', furious and loving it,':''} scored ${st(top).pts}.`]);
  if(benchHero&&benchHero!==top)good.push([st(benchHero).pts+2,`${benchHero.n} came off the bench with ${st(benchHero).pts}.`]);
  {const cl=ps.filter(p=>(st(p).lateM||0)>=2).sort((p,q)=>st(q).lateM-st(p).lateM)[0];if(cl)good.push([st(cl).lateM+5,`${cl.n} made ${st(cl).lateM} shots in crunch time.`]);}   // a fact; over a few close games it points to a clutch player
  if(X.sheet.def===2&&X.steals>=4)good.push([X.steals+2,`Your press stole the ball ${X.steals} times.`]);
  if(Y.sheet.def===1&&my3>=4)good.push([my3+1,`Their zone left your shooters open outside.`]);
  if(X.oreb-Y.oreb>=3)good.push([X.oreb-Y.oreb+2,`You grabbed ${X.oreb} second chances under the hoop.`]);
  if(X.fast>=3)good.push([X.fast+1,`Your fast breaks outran them ${X.fast} times.`]);
  if(X.rb-Y.rb>=3)good.push([X.rb-Y.rb+5,`The rule was worth ${X.rb} points to you and ${Y.rb} to them.`]);
  if(Y.rb-X.rb>=3)bad.push([Y.rb-X.rb+5,`The rule was worth ${Y.rb} points to them and only ${X.rb} to you.`]);
  const LU={attack:[p=>p.sh,'attackers','Attack counted double'],defence:[p=>p.df,'defenders','Defence counted double'],speed:[p=>p.sp,'runners','Speed counted double'],tiny_court:[p=>p.h*4,'giants','height ruled'],low_ceiling:[p=>-p.h*4,'small ones','tall players had to duck']}[rule];
  if(LU){const sum=Z=>Z.T.starters.map(id=>Z.T.players.find(p=>p.id===id)).filter(Boolean).reduce((a,p)=>a+LU[0](p),0);const d=sum(X)-sum(Y);
    if(d>=1.2)good.push([d*3+4,`You started the better ${LU[1]} in a week when ${LU[2]}.`]);
    if(d<=-1.2)bad.push([-d*3+4,`They started the better ${LU[1]} in a week when ${LU[2]}.`]);}
  // the newer dials
  const xs=X.sheet,ys=Y.sheet;
  const foc=Z=>dblTarget(Z);
  const mf=foc(X),yf=foc(Y),ms=X.st[mf.id],yst=Y.st[yf.id];
  if(ys.guard===2&&(ms.den||0)>=5)bad.push([ms.den+3,`They kept the ball away from ${mf.n}: ${ms.den} passes to him denied.${xs.off===1?' Star ball kept looking for him.':''}`]);
  if(ys.guard===2&&(ms.cutM||0)>=2)good.push([ms.cutM*2+3,`${mf.n} cut behind their denial for ${ms.cutM} easy baskets.`]);
  if(ys.guard===1&&ms.shad>=4&&ms.shadM/ms.shad<0.3)bad.push([ms.shad+4,`Their best defender shadowed ${mf.n} all game: ${ms.shadM} of ${ms.shad}.`]);
  if(xs.guard===2&&(yst.den||0)>=5)good.push([yst.den+3,`${denierOf(X).n} kept the ball away from ${yf.n}: ${yst.den} passes denied.`]);
  if(xs.guard===2&&(yst.cutM||0)>=2)bad.push([yst.cutM*2+4,`${yf.n} cut behind your denial for ${yst.cutM} easy baskets.${ys.off===0?' They share the ball: little to deny.':''}`]);
  const stopper=shadowedBy(X,yst);
  if(xs.guard===1&&yst.shad>=4&&yst.shadM/yst.shad<0.3)good.push([yst.shad+4,`${stopper.n} shadowed ${yf.n} out of the game: ${yst.shadM} of ${yst.shad}.`]);
  if(xs.guard===1&&yst.shad>=4&&yst.shadM/yst.shad>=0.6)bad.push([yst.shad+3,`${yf.n} scored over ${stopper.n}${stopper.mood==='angry'?', too furious to guard cleanly,':stopper.mood==='sad'?', who was sulking,':''} all afternoon.`]);
  if(xs.off===2&&X.playN>=6){const pq=X.playQ/X.playN;const worst=[...X.court].sort((p,q)=>(MOODFX[p.mood][2]+0.08*p.trust)-(MOODFX[q.mood][2]+0.08*q.trust))[0];
    if(pq>=0.035)good.push([9,'Your set plays ran like clockwork. They trust you.']);
    if(pq<=-0.035)bad.push([10,xs.tempo===2&&pq>-0.07?'Set plays at a fast tempo: nobody had time to run them.':`Your set plays fell apart: ${worst.n} ${worst.mood==='angry'?'was too angry to follow them':worst.mood==='sad'?'was sulking and forgot them':'does not trust you enough'}.`]);}
  if(xs.off===1&&ms.fga>=6&&ms.fgm/ms.fga<0.3&&(mf.mood==='nervous'||mf.mood==='sad'))bad.push([ms.fga+5,`Everything went through ${mf.n}, ${mf.mood==='nervous'?'who froze under the weight of it':'who was sulking'}: ${ms.fgm} of ${ms.fga}.`]);
  if(Y.fast>=3)bad.push([Y.fast+3,xs.boards===2?`You sent everyone to the hoop and they ran past you ${Y.fast} times.`:`They outran you on ${Y.fast} fast breaks.${xs.boards!==0?' Nobody got back.':''}`]);
  if(xs.boards===2&&X.oreb>=4&&X.oreb-Y.oreb>=2)good.push([X.oreb+3,`Crashing the hoop won you ${X.oreb} second shots.`]);
  if(xs.boards===0&&ys.tempo===2&&Y.fast<=1)good.push([5,'You got back early and their fast game had nowhere to run.']);
  if(cold)bad.push([st(cold).fga+3,`${cold.n}, ${moodWhy(cold)}, missed ${st(cold).fga-st(cold).fgm} of ${st(cold).fga}.`]);
  if(hog)bad.push([st(hog).free+4,`${hog.n} ignored the plan and kept shooting.`]);
  if(Y.sheet.def===2&&Y.steals>=4)bad.push([Y.steals+2,`Their press took the ball off you ${Y.steals} times.`]);
  if(X.sheet.def===1&&their3>=4)bad.push([their3+2,`Your zone left their shooters open: ${their3} long ones went in.`]);
  if(tiredAvg>0.62)bad.push([6,`${X.sheet.def===2?'The press':X.sheet.tempo===2?'Fast tempo':'A long game'} wore your players out by the end.`]);
  if(Y.oreb-X.oreb>=3)bad.push([Y.oreb-X.oreb+2,xs.boards===0?`You got back early and left them the rebounds: ${Y.oreb} second shots.`:`They owned the rebounds: ${Y.oreb} second shots.`]);
  const tos=ps.reduce((s,p)=>s+st(p).to,0);if(tos>=6&&!(Y.sheet.def===2&&Y.steals>=4))bad.push([tos,`You fumbled the ball away ${tos} times.`]);
  if(X.half){const h=X.half,gap=Math.abs(h.us-h.them),chase=h.order&&h.order!=='slow';   // comebacks (see CB)
    if(h.cond==='behind'&&won)good.push([30,`${gap} down at half-time and your players never stopped chasing${chase?": your order gave them something to chase":""}.`]);
    if(h.cond==='behind'&&!won&&!chase)bad.push([7,`${gap} down at half-time with ${h.order==='slow'?'the game slowed down':'no order for it'}: nothing to chase with.`]);
    if(h.cond==='ahead'&&!won)bad.push([30,`${gap} up at half-time, your players eased off${h.order?'':', with no order to keep them busy'}.`]);}
  good.sort((x,y)=>y[0]-x[0]);bad.sort((x,y)=>y[0]-x[0]);
  if(won){if(good[0])L.push(good[0][1]);if(good[1])L.push(good[1][1]);else if(bad[0])L.push('Even so: '+bad[0][1]);}
  else{if(bad[0])L.push(bad[0][1]);if(bad[1])L.push(bad[1][1]);else if(good[0])L.push('Still: '+good[0][1]);}
  if(!L.length)L.push(won?'A scrappy win. Nothing pretty about it.':'Close, but they wanted it more.');
  // a team without a line-up: the report names the three who started, not those on the court at the end (until 12 Dec 2026 a
  // substitute who came on was named instead of the starter he replaced)
  if(X.noLineup){L.unshift(`You named no starters, so your three weakest players started: ${(X.start||[]).map(id=>X.T.players.find(p=>p.id===id)).filter(Boolean).map(p=>p.n).join(', ')}.`);L.length=Math.min(L.length,2);}
  if(X.half&&(X.half.order||X.half.failed||X.half.talk||X.half.gagged)){const h=X.half,o=h.order&&orderOf(h.order);
    const talk=h.gagged?' Banned, you were not in the locker room: no half-time talk.':h.talk?` You ${TALK_WORD[h.talk]}${h.up.length||h.down.length?': '+[h.up.length?h.up.join(', ')+(h.up.length>1?' were':' was')+' lifted':'',h.down.length?h.down.join(', ')+(h.down.length>1?' were':' was')+' put off':''].filter(Boolean).join(', ')+'.':'. Nobody blinked.'}`:'';
    const order=o?` Your order kicked in: ${o.txt.toLowerCase()}${h.pid?' ('+(byId(X.T,h.pid)||{}).n+')':''}.`:h.failed?` Your order "${orderWords(X.T.orders[h.cond],X.T)}" could not be followed: ${h.failed}.`:'';
    L.unshift(`Half-time ${h.us}-${h.them}.${talk}${order} Second half ${X.score-h.us}-${Y.score-h.them}.`);L.length=Math.min(L.length,2);}
  return L;
}
// ───────────────────────── the match report everybody can read ─────────────────────────
// Three strong points and three weak points of one side in one match. X = that side, Y = the other.
// It is public, so it says only what a spectator could see on the court: no moods, no trust, no secrets.
// Every candidate gets a score (above zero: strong point, below zero: weak point), scaled so that 1 is
// "clearly better than a usual match" (the usual numbers were measured over thousands of matches).
function scoutReport(X,Y,rule){
  const ps=X.T.players.filter(p=>X.st[p.id]),st=p=>X.st[p.id];
  const sum=f=>ps.reduce((s,p)=>s+f(st(p)),0),osum=f=>Y.T.players.filter(p=>Y.st[p.id]).reduce((s,p)=>s+f(Y.st[p.id]),0);
  const C=[],add=(score,text)=>{if(isFinite(score)&&score!==0)C.push([score,text]);};
  const xs=X.sheet,ys=Y.sheet,them=Y.T.name,times=n=>n===1?'once':n===2?'twice':n+' times';
  const fga=sum(z=>z.fga),fgm=sum(z=>z.fgm),a3=sum(z=>z.a3),m3=sum(z=>z.m3),a2=fga-a3,m2=fgm-m3,to=sum(z=>z.to);
  const ofga=osum(z=>z.fga),ofgm=osum(z=>z.fgm),o3=osum(z=>z.m3);
  // shooting
  if(a2>=3){const v=(m2/a2-0.51)/0.185*(a2>=5?1:0.5);add(v,v>0?`Close to the hoop: made ${m2} of ${a2}.`:`Close to the hoop: only ${m2} of ${a2}.`);}
  if(a3>=3&&rule!=='inside_only'){const v=(m3/a3-0.36)/0.18*(a3>=5?1:0.5);add(v,v>0?`From long range: made ${m3} of ${a3}.`:`From long range: only ${m3} of ${a3}.`);}
  // looking after the ball
  if(to<=1)add(0.9,to?'Lost the ball only once.':'Never lost the ball.');
  else if(to>=5)add(-(to-3.3)/2.2,`Lost the ball ${to} times${ys.def===2?' against the press':''}.`);
  else if(to===2)add(0.3,'Lost the ball only twice.');
  else if(to===4)add(-0.25,`Lost the ball 4 times${ys.def===2?' against the press':''}.`);
  // rebounds
  {const d=X.oreb-Y.oreb;if(d>=2)add(d/2.26,`Won the rebounds: ${X.oreb} second shots to ${Y.oreb}.`);if(d<=-2)add(d/2.26,`Lost the rebounds: ${X.oreb} second shot${X.oreb===1?'':'s'} to ${Y.oreb}.`);
    if(d===1)add(0.25,`Just ahead on the rebounds: ${X.oreb} second shot${X.oreb===1?'':'s'} to ${Y.oreb}.`);if(d===-1)add(-0.25,`Just behind on the rebounds: ${X.oreb} second shot${X.oreb===1?'':'s'} to ${Y.oreb}.`);}
  // running
  if(X.fast>=3)add(0.5+0.25*X.fast,`Ran ${X.fast} fast breaks.`);
  if(Y.fast>=3)add(-(0.5+0.25*Y.fast),`Was outrun on ${Y.fast} fast breaks${xs.boards===2?' after sending everyone to the hoop':''}.`);
  if(Y.fast===0&&ys.tempo===2&&rule!=='no_dribble'&&rule!=='tiny_court')add(0.7,`Got back in time: ${them} played fast and never got a fast break.`);
  // who scored
  const top=[...ps].sort((p,q)=>st(q).pts-st(p).pts)[0];
  if(top&&st(top).pts>=14)add((st(top).pts-12)/8,`${top.n} scored ${st(top).pts} (${st(top).fgm} of ${st(top).fga} shots).`);
  else if(top&&st(top).pts>=4)add(0.15,`${top.n} led the scoring with ${st(top).pts}.`);
  const cold=[...ps].filter(p=>st(p).fga>=5&&st(p).fgm/st(p).fga<0.3).sort((p,q)=>st(q).fga-st(p).fga)[0];
  if(cold)add(-(0.4+0.18*(st(cold).fga-st(cold).fgm)),`${cold.n} missed ${st(cold).fga-st(cold).fgm} of ${st(cold).fga} shots.`);
  if(!cold){const off=[...ps].filter(p=>st(p).fga>=3&&st(p).fgm/st(p).fga<=0.34).sort((p,q)=>st(p).fgm/st(p).fga-st(q).fgm/st(q).fga||st(q).fga-st(p).fga)[0];
    if(off)add(-0.2,`${off.n} made ${st(off).fgm} of ${st(off).fga} shots.`);}
  const scorers=ps.filter(p=>st(p).pts>=5).length;
  if(scorers>=3)add(0.5+0.35*(scorers-3),`${scorers===3?'Three':scorers===4?'Four':'Five'} players scored 5 or more.`);
  const hungry=[...ps].sort((p,q)=>st(q).fga-st(p).fga)[0];
  if(hungry&&fga>=12&&st(hungry).fga/fga>=0.5&&scorers<3)add(-(0.45+2*(st(hungry).fga/fga-0.5)),`${hungry.n} took ${st(hungry).fga} of the team's ${fga} shots.`);
  // the substitutes
  const cameOn=ps.filter(p=>st(p).bench&&st(p).min>0),benchPts=cameOn.reduce((s,p)=>s+st(p).pts,0);
  if(cameOn.length&&benchPts>=14)add((benchPts-8)/10,`The substitutes scored ${benchPts}.`);
  else if(cameOn.length&&benchPts>=8)add(0.2,`The substitutes scored ${benchPts}.`);
  else if(cameOn.length&&benchPts>0)add(-0.15,`The substitutes scored only ${benchPts}.`);
  if(cameOn.length&&benchPts===0)add(-0.55,'The substitutes scored nothing.');
  // legs
  const tired=X.court.reduce((s,p)=>s+st(p).f,0)/X.court.length;
  if(tired>=0.3)add(-(0.3+(tired-0.18)/0.1*0.45),`Tired at the end${xs.def===2?' from pressing':xs.tempo===2?' from the fast tempo':!cameOn.length?', with no substitute used':''}.`);
  // defence
  if(ofga>=8){const v=-(ofgm/ofga-0.454)/0.153;add(v,v>0?`Defence held ${them} to ${ofgm} of ${ofga} shots.`:`Defence let ${them} make ${ofgm} of ${ofga} shots.`);}
  if(xs.def===2){if(X.steals>=4)add(0.4+0.2*X.steals,`The press won the ball ${X.steals} times.`);else if(X.steals<=1)add(-0.6,`The press won the ball ${X.steals?'only once':'not even once'}.`);}
  if(xs.def===1&&o3>=4)add(-(0.3+0.2*o3),`The zone left shooters open: ${o3} long shots went in.`);
  // the star and the special guard on a star
  const foc=Z=>dblTarget(Z);
  const mf=foc(X),yf=foc(Y),ms=X.st[mf.id],yst=Y.st[yf.id],stopper=shadowedBy(X,yst);
  if(ys.guard===2&&(ms.den||0)>=5)add(-(0.5+0.08*ms.den),`${mf.n} was kept away from the ball: ${ms.den} passes denied.`);
  if(ys.guard===2&&(ms.cutM||0)>=2)add(0.4+0.3*ms.cutM,`${mf.n} cut behind the denial for ${ms.cutM} easy baskets.`);
  if(ys.guard===1&&ms.shad>=4&&ms.shadM/ms.shad<0.3)add(-(0.6+0.1*ms.shad),`${mf.n} was shadowed out of the game: ${ms.shadM} of ${ms.shad}.`);
  if(ys.guard===1&&ms.shad>=4&&ms.shadM/ms.shad>=0.6)add(0.6+0.1*ms.shad,`${mf.n} scored over the shadow: ${ms.shadM} of ${ms.shad}.`);
  if(xs.guard===2&&(yst.den||0)>=5)add(0.5+0.08*yst.den,`Kept the ball away from ${yf.n}: ${yst.den} passes denied.`);
  if(xs.guard===2&&(yst.cutM||0)>=2)add(-(0.4+0.3*yst.cutM),`${yf.n} cut behind the denial for ${yst.cutM} easy baskets.`);
  if(xs.guard===1&&yst.shad>=4&&yst.shadM/yst.shad<0.3)add(0.6+0.1*yst.shad,`${stopper.n} shadowed ${yf.n}: ${yst.shadM} of ${yst.shad}.`);
  if(xs.guard===1&&yst.shad>=4&&yst.shadM/yst.shad>=0.6)add(-(0.6+0.1*yst.shad),`${yf.n} scored over ${stopper.n}'s shadow: ${yst.shadM} of ${yst.shad}.`);
  // sticking to the plan
  const solo=[...ps].filter(p=>st(p).free>=3).sort((p,q)=>st(q).free-st(p).free)[0];
  if(solo)add(-(0.5+0.15*st(solo).free),`${solo.n} ignored the plan and went alone ${times(st(solo).free)}.`);
  if(xs.off===2&&X.playN>=6){const pq=X.playQ/X.playN;if(pq>=0.035)add(1,'The set plays worked.');if(pq<=-0.035)add(-1.1,xs.tempo===2?'Set plays at a fast tempo: they broke down.':'The set plays broke down.');}
  // the rule of the match
  if(rule==='inside_only'&&X.waved)add(-(3+0.25*X.waved),`${X.waved} long shot${X.waved===1?' was':'s were'} waved off: only shots from inside count under this rule.`);
  if(rule==='streak'&&X.head<0)add(-3,`Started ${-X.head} points down: on a winning streak of ${STREAK.wins} or more.`);
  if(rule==='streak'&&Y.head<0&&!(X.head<0))add(3,`${them[0].toUpperCase()+them.slice(1)} started ${-Y.head} points down, for their winning streak.`);
  {const d=X.rb-Y.rb;if(d>=3)add(0.5+d/5,`Got ${X.rb} points out of the rule, ${them} ${Y.rb}.`);if(d<=-3)add(-(0.5-d/5),`Got ${X.rb} point${X.rb===1?'':'s'} out of the rule, ${them} ${Y.rb}.`);}
  // size and speed of the players who were on the floor
  {const av=(Z,f)=>Z.court.reduce((s,p)=>s+f(p),0)/Z.court.length,dh=av(X,p=>p.h)-av(Y,p=>p.h),ds=av(X,p=>p.sp)-av(Y,p=>p.sp);
    if(Math.abs(dh)>=0.07)add(dh/0.23*0.6,dh>0?`The taller team on the floor.`:`The smaller team on the floor.`);
    if(Math.abs(ds)>=0.3&&rule!=='no_dribble'&&rule!=='tiny_court')add(ds/0.88*0.6,ds>0?`The quicker team on the floor.`:`The slower team on the floor.`);}
  // the score itself, when little else stands out
  {const v=(X.score-38)/16;if(rule!=='first11'&&!X.short&&Math.abs(v)>=0.5)add(v*0.3,v>0?`Scored ${X.score} points.`:`Scored only ${X.score} points.`);}
  {const d=fga-ofga;if(d>=2)add(0.1,`Got more shots away than ${them}: ${fga} to ${ofga}.`);if(d<=-2)add(-0.1,`Got fewer shots away than ${them}: ${fga} to ${ofga}.`);
    const oto=osum(z=>z.to);if(to<oto&&to>1)add(0.08,`Lost the ball less often than ${them}: ${to} to ${oto}.`);if(to>oto&&to<5&&to!==4)add(-0.08,`Lost the ball more often than ${them}: ${to} to ${oto}.`);}
  if(X.noLineup)add(-9,'Nobody set the line-up: the three weakest players started.');
  const pros=C.filter(c=>c[0]>0).sort((a,b)=>b[0]-a[0]).slice(0,3).map(c=>c[1]);
  const cons=C.filter(c=>c[0]<0).sort((a,b)=>a[0]-b[0]).slice(0,3).map(c=>c[1]);
  return {pros,cons};
}
// A team's league so far, in numbers, for everybody to read: what it did in all its matches of this league added up.
// It is one small record per team that is updated after each match, so it does not grow as the league goes on.
// prev = the record so far (or one from an older league, which is dropped), X = this team's side of the match, Y = the other.
function seasonCard(prev,leagueNo,X,Y,won){
  const z=()=>[0,0,0];
  const c=prev&&prev.lg===leagueNo&&prev.n>0?JSON.parse(JSON.stringify(prev)):
    {lg:leagueNo,n:0,w:0,to:0,pn:0,pto:0,a2:0,m2:0,a3:0,m3:0,oa2:0,om2:0,oa3:0,om3:0,sec:0,osec:0,fb:0,ofb:0,tired:0,hog:0,dn:0,db:0,dbm:0,opn:0,sn:0,sh:0,shm:0,t:z(),s:z(),d:z(),o:z(),g:z(),b:z()};
  const S=Z=>Z.T.players.filter(p=>Z.st[p.id]).map(p=>Z.st[p.id]),sum=(a,f)=>a.reduce((s,v)=>s+f(v),0);
  const xs=S(X),ys=S(Y),sh=X.T.sheet,os=Y.T.sheet;
  const fga=sum(xs,v=>v.fga),a3=sum(xs,v=>v.a3),m3=sum(xs,v=>v.m3),fgm=sum(xs,v=>v.fgm),to=sum(xs,v=>v.to);
  const ofga=sum(ys,v=>v.fga),oa3=sum(ys,v=>v.a3),om3=sum(ys,v=>v.m3),ofgm=sum(ys,v=>v.fgm);
  c.n++;if(won)c.w++;
  c.to+=to;if(os.def===2){c.pn++;c.pto+=to;}                                   // ball losses, and those against a press
  c.a2+=fga-a3;c.m2+=fgm-m3;c.a3+=a3;c.m3+=m3;                                 // own shooting, close and long
  c.oa2+=ofga-oa3;c.om2+=ofgm-om3;c.oa3+=oa3;c.om3+=om3;                       // what opponents shot against them
  c.sec+=X.oreb;c.osec+=Y.oreb;c.fb+=X.fast;c.ofb+=Y.fast;                     // second shots and fast breaks, for and against
  if(X.court.reduce((s,p)=>s+X.st[p.id].f,0)/X.court.length>=0.3)c.tired++;    // matches finished on tired legs
  if(fga>0)c.hog=Math.round((c.hog+Math.max(...xs.map(v=>v.fga))/fga)*1000)/1000;   // how much of the shooting one player does
  const star=dblTarget(X),ss=X.st[star.id];
  if(os.guard===2){c.dn++;c.db+=ss.den||0;c.dbm+=ss.cutM||0;}                  // when their star was denied the ball: passes denied, back-door baskets
  if(os.guard===1){c.sn++;c.sh+=ss.shad;c.shm+=ss.shadM;}                      // when their star was shadowed
  c.t[sh.tempo]++;c.s[sh.shots]++;c.d[sh.def]++;c.o[sh.off||0]++;c.g[sh.guard||0]++;c.b[sh.boards===undefined?1:sh.boards]++;   // the plans they chose
  return c;
}
function roundPairs(n,k){const a=[...Array(n).keys()];const rest=a.slice(1);for(let i=0;i<k;i++)rest.unshift(rest.pop());const arr=[0,...rest];const out=[];for(let i=0;i<n/2;i++)out.push([arr[i],arr[n-1-i]]);return out;}

// ───────────────────────── talking ─────────────────────────
function replyTo(p,tone){
  let r=TEMPS[p.temp].r[tone];
  if(tone===p.love)r=[pick(LOVE_LINES),'happy',1];
  else if(tone===p.hate)r=[pick(HATE_LINES),(p.temp==='hothead'||p.temp==='showoff')?'angry':'sad',-1];
  else if(tone==='calm'&&p.temp==='hothead'&&p.mood!=='angry')r=['I AM CALM!!','angry',-1];
  if(tone!==p.love&&tone!==p.hate&&tone==='praise'&&p.cold&&['veteran','loner','hothead','fighter'].includes(p.temp))r=['After THAT game? Do not.','ok',-1];
  if(tone==='shout'&&p.mood==='sad'&&p.temp!=='fighter')r=[r[0],r[1]==='angry'?'angry':'sad',Math.min(r[2],-2)];
  return r;
}
function react(p,tone,strength){
  let r=replyTo(p,tone);
  if(strength>=1){if(p.lastTone===tone)r=[pick(['You said that last time, coach.','Yes, yes. Heard it.','Is this the same speech?']),'ok',0];p.lastTone=tone;}
  const before=p.mood,imp=ageImp(p);
  // age: an older player sometimes just nods (a talk lands with chance imp when imp<1); the team talk reaches the young more
  if(strength>=1&&imp<1&&R()>=imp){p.fx=null;return [pick(['Mm.','Heard you, coach.','Right.']),p.mood,0];}
  if(strength>=1||R()<Math.min(0.95,0.6*imp)){p.mood=r[1];}
  let dt=strength>=1?r[2]:(Math.abs(r[2])>=2?Math.sign(r[2]):0);
  if(dt>0&&imp>1&&R()<imp-1)dt++;   // a good talk sticks a little more with the young
  p.trust=clamp(p.trust+dt,-2,2);
  p.fx=null;
  if(p.mood===r[1]&&(p.mood!==before||strength>=1)){const k=strength>=1?1:0.5;
    const FX={happy:['sh',0.2],cool:['df',0.2],nervous:['sh',-0.2],sad:['sp',-0.2],angry:p.temp==='fighter'?['sh',0.2]:['df',-0.2]}[r[1]];
    if(FX){const m=FX[1]>0?Math.max(1,imp):1;bump(p,FX[0],FX[1]*k*m*BAL.talkStat,'talk');p.fx=[FX[0],FX[1]*m];}}   // the young gain a little more from a good talk
  return r;
}
// one private talk with one player
function talkTo(p,tone){
  const repeat=p.lastTone===tone;
  const r=react(p,tone,1);p.talked=true;
  p.lastRes=`<b style="color:${p.fx?(p.fx[1]>0?'#2f9e44':'#e03131'):'#6b6477'}">${p.n} is ${WORD[p.mood]}${p.fx?': '+STATNAME[p.fx[0]]+' went '+(p.fx[1]>0?'up':'down')+' a little':repeat?': you said the same last time':''}.</b>`;
  if(!repeat){const bad=r[1]==='sad'||r[1]==='nervous'||(r[1]==='angry'&&p.temp!=='fighter')||r[2]<0;const good=!bad&&(r[1]==='happy'||r[1]==='cool'||r[1]==='angry'||r[2]>0);p.notes[tone]=bad?'bad':good?'good':'meh';}
  return r;
}
// one talk to the whole team: reading the room (Harry, 13 Dec 2026: the team talk offered nothing a private talk did not, so most
// managers skipped it). Every player of the seven likes the tone, dislikes it or does not care, by his own taste (the reply he
// would give to that tone in private). More like it than dislike it: the whole team's shots are better by BAL.room for the next
// match; more dislike it: worse by as much; level: nothing. ONE effect only: the team talk moves no mood, trust or stat (Harry:
// a player's dots go up or down only from private talks). Until the second change of 13 Dec it also moved moods at half strength
// and the lift grew with the share who liked it.
const likesTone=(p,tone)=>{const r=replyTo(p,tone),m=r[1];
  if(m==='happy'||m==='cool'||(m==='angry'&&p.temp==='fighter'))return 1;
  if(m==='sad'||m==='nervous'||m==='angry')return -1;
  return Math.sign(r[2]);};
// the same team talk as last time falls flat (Harry, 27 Dec 2026): as in private, a repeat is the same tone as the last team talk,
// however long ago; it changes nothing for the match. Until then the best tone could be used before every match of a season.
const ROOM_REPEAT='You said that last time, coach. The room shrugs: nothing changes.';
const roomLine=r=>r>0?'The room is with you: the team will play a little better next match.':r<0?'The room is against you: the team will play a little worse next match.':'The room is split: nothing changes.';
function teamTalkTo(team,tone){
  if(team.lastTeamTone===tone){team.teamTalked=true;team.room=0;team.roomRep=true;return {liked:[],hated:[],changed:[],room:0,repeat:true,msg:ROOM_REPEAT};}
  team.lastTeamTone=tone;team.roomRep=false;
  const liked=[],hated=[],changed=[];let sum=0;
  for(const p of team.players){const v=likesTone(p,tone);sum+=v;if(v>0)liked.push(p.n);if(v<0)hated.push(p.n);}
  team.teamTalked=true;team.room=Math.sign(sum);   // one effect only (Harry, 13 Dec 2026): more like it +1, more dislike it -1, level 0; no mood, trust or stat moves
  return {liked,hated,changed,room:team.room,msg:`${liked.length?liked.join(', ')+' liked that. ':''}${hated.length?hated.join(', ')+' did not. ':''}${roomLine(team.room)}`};
}
// What a match costs in energy and what a match off gives back. X is the team's side of playMatch's result.
// A fast tempo, a press and crashing the hoop cost more; a slow tempo costs less.
// (17 Dec 2026: the attacks really played. Until then a third of all the minutes, which is too short when an injury leaves a team with
// two players: each of them was counted as 142% of the match and tired for it)
const matchLen=X=>Math.max(1,X.len||Object.values(X.st).reduce((s,z)=>s+z.min,0)/3);
function energyAfter(team,X){
  const tot=matchLen(X);const sh=team.sheet||{};   // the match length: three on the court at every possession (until 14 Nov 2026 this was the most-used player's minutes, which charged a shared rotation as if everybody had played the whole match)
  const hard=(X.short?SHORT.en:1)*(1+(sh.tempo===2?0.2:sh.tempo===0?-0.15:0)+(sh.def===2?0.2:0)+(sh.boards===2?0.08:0));
  for(const p of team.players){
    const s=X.st[p.id],share=s?s.min/tot:0;
    p.enWas=energyOf(p);
    p.en=clamp(p.enWas-ENERGY.COST*hard*share*tireOf(p)+((share>0?ENERGY.PART_REST*(1-share):ENERGY.REST)+ENERGY.NIGHT)*ageRec(p),1,4);   // younger players recover more easily   // the body's tiring rate on the cost, the night's recovery for everybody
    injuryAfter(p,s);
  }
}
// Injuries (Harry, 19 Nov 2026; play-offs included). They happen in the match: a player on the court may get hurt at any
// possession and limps off at once; the best substitute comes on, and with nobody on the bench (or under "iron legs") the
// team plays on with two. Mostly the manager's doing: the risk climbs steeply with tiredness (the energy the player started
// with, and the match in their legs), a heavy or very tall body more, a press or a fast game more. A rare very tall, fat
// player (`tough`, hidden, about one in eight of them) seldom gets hurt. Out for 1 to 3 matches; the count goes down with
// every match day (a rest day as well), and the player comes back short of fitness (energy at most INJ.back).
// `p.inj` is the matches still to miss; `p.hurt` and `p.hurtWhen` mark a new injury for the result.
// injury-prone (`frail`, Harry, 25 Nov 2026): one player in ten, hidden, three times the risk; the card shows how often a player
// has been hurt this league, so a manager finds out by playing, not in the draft
const INJ={base:0.0009,tired:0.043,len:[0.5,0.3,0.2],back:2,tough:0.3,toughOdds:0.12,frail:3,frailOdds:0.10,poss:38};
const injRate=(p,T,hard)=>tireOf(p)*(p.tough?INJ.tough:p.frail?INJ.frail:1)*hard*(INJ.base+INJ.tired*T*T*T)/INJ.poss;   // per possession on the court
function injuryAfter(p,s){
  delete p.hurt;delete p.hurtWhen;
  if(s&&s.injured){p.inj=odds(INJ.len)+1;p.hurt=true;p.hurtWhen=s.injured;p.injN=(p.injN||0)+1;return;}   // injN: injuries this league (on the card)
  if(p.inj>0&&!(s&&s.min>0)){p.inj--;if(!p.inj){delete p.inj;p.en=Math.min(energyOf(p),INJ.back);}}   // back, but not fit yet
}
const injDays=n=>n===1?'the next match':'the next '+n+' matches';
// how many matches of silence each character puts up with before feeling ignored (a loner never minds)
const QUIET_LIMIT={showoff:2,pleaser:2,joker:2,worrier:2,hothead:2,veteran:3,fighter:3,easygoing:4,loner:999};
// The result and the moods (Harry, 19 Dec 2026: 0.4 / 0.6 / 0.8 until then): the chance that a win lifts a player, that a loss
// pulls him down, and the same after a heavy loss (16 or more).
// losses weigh more as the season goes on (Harry, 19 Dec 2026): stage 0 = first third of the regular season, 1 = second third, 2 = last third and play-offs
const AFTER={win:0.2,loss:[0.15,0.25,0.35],heavy:0.35};
// how a match leaves one team: moods, then form (stats drift). X is that team's side of playMatch's result.
function aftermath(team,X,won,conceded,stage){
  const lossP=AFTER.loss[stage===0||stage===2?stage:1];
  const moves=[],usage={};
  const tot=matchLen(X),pt=X.short?SHORT.pts:1;conceded*=pt;   // the match length, as in energyAfter; a short match is judged as a whole one
  for(const p of team.players){const s=X.st[p.id];if(s)usage[p.id]={pts:s.pts,fga:s.fga,fgm:s.fgm,min:s.min,tot};}
  energyAfter(team,X);
  const wins=won?1:0;
  const best=team.players.filter(p=>usage[p.id]).sort((p,q)=>usage[q.id].pts-usage[p.id].pts)[0];
  for(const p of team.players){
    const u=usage[p.id],started=team.starters.includes(p.id);const before=p.mood;let leftOut=false;   // leftOut: his mood comes from being left out, not from the result
    p.cold=!!(u&&u.fga>=4&&u.fgm/u.fga<0.25);
    if(p===best&&u.pts*pt>=14)p.mood='happy';
    else if(u&&u.fga>=5&&u.fgm/u.fga<0.25)p.mood=(p.temp==='hothead'||p.temp==='fighter')?'angry':(p.temp==='veteran'||p.temp==='loner'||p.temp==='easygoing')?'ok':'nervous';
    else if(!started&&p.temp==='showoff'&&p.id!==X.out){p.mood='sad';p.trust=clamp(p.trust-1,-2,2);leftOut=true;}
    else if(wins===1&&R()<AFTER.win&&p.mood!=='angry')p.mood=p.mood==='sad'?'ok':'happy';
    // a loss leaves some players down (AFTER.loss), a heavy one (16 or more) a few more (AFTER.heavy); old hands, loners and easy-going players shrug (Harry, 11 Nov 2026: losses should hurt a little more)
    else if(wins===0&&R()<(conceded-X.score*pt>=16?Math.max(AFTER.heavy,lossP):lossP))p.mood=p.temp==='hothead'||p.temp==='fighter'?'angry':p.temp==='worrier'||p.temp==='pleaser'?'nervous':p.temp==='showoff'||p.temp==='joker'?'sad':p.mood;
    // left out completely: some take it personally
    const played=u&&u.min>0;
    if(!played&&(p.enWas<3.5||p.id===X.out)){/* a tired player is glad of the rest; nobody blames the coach for the rule */}
    else if(!played){
      p.idle=(p.idle||0)+1;
      if(R()<(p.idle>=2?0.8:0.35)){
        if(p.temp==='showoff'||p.temp==='hothead'||p.temp==='fighter'){p.mood='angry';p.trust=clamp(p.trust-1,-2,2);leftOut=true;}
        else if(p.temp==='pleaser'||p.temp==='worrier'||p.temp==='joker'){p.mood='sad';leftOut=true;}
        else if(p.idle>=2&&p.temp!=='easygoing'){p.mood='sad';p.trust=clamp(p.trust-1,-2,2);leftOut=true;}
      }
    }else p.idle=0;
    if(p.mood!==before)moves.push(`${p.n} is ${WORD[p.mood]}${!played&&leftOut?' about not playing':''}`);   // 19 Dec 2026: only when that is the reason (a substitute happy about the win was "buzzing about not playing")
  }
  // worn out and still made to play: most turn sour, and at rock bottom they stop trusting the coach
  for(const p of team.players){
    const u=usage[p.id];if(!(u&&u.min>0))continue;
    if(p.en<=1.5){
      const sour=p.temp==='hothead'||p.temp==='showoff'||p.temp==='fighter'||p.temp==='veteran'?'angry':p.temp==='loner'||p.temp==='easygoing'?null:'sad';
      for(let i=moves.length-1;i>=0;i--)if(moves[i].startsWith(p.n+' is '))moves.splice(i,1);
      if(sour&&R()<0.75){p.mood=sour;moves.push(`${p.n} is ${WORD[sour]}: worn out from playing match after match`);}
      else moves.push(`${p.n} is worn out`);
      if(p.en<=1.05&&p.temp!=='easygoing')p.trust=clamp(p.trust-1,-2,2);
    }else if(p.en<=2.5&&p.enWas>2.5)moves.push(`${p.n} is getting tired`);
  }
  // silence: a player the coach does not talk to starts to feel ignored. A talk to the whole team counts for half.
  for(const p of team.players){
    p.quiet=p.talked?0:(p.quiet||0)+(team.teamTalked?0.5:1);
    p.ignored=p.quiet>=QUIET_LIMIT[p.temp];
    if(p.ignored){
      p.mood=(p.temp==='showoff'||p.temp==='hothead')?'angry':'sad';if(R()<BAL.neglect)p.trust=clamp(p.trust-1,-2,2);
      const n=Math.floor(p.quiet);
      for(let i=moves.length-1;i>=0;i--)if(moves[i].startsWith(p.n+' is '))moves.splice(i,1);
      moves.push(`${p.n} is ${WORD[p.mood]}: you have not talked to them for ${n} match${n===1?'':'es'}`);
    }
  }
  // form: stats drift with mood and with how the match went
  const ups=[];
  for(const p of team.players){
    p.tr={sh:0,df:0,sp:0};
    const u=usage[p.id];const played=u&&u.min>0;const ch=[];
    const m=p.mood;
    if(m==='happy')ch.push(['sh',0.08]);if(m==='cool')ch.push(['df',0.08]);
    if(m==='sad'||m==='nervous')ch.push(['sh',-0.1]);if(m==='angry')ch.push(p.temp==='fighter'?['sh',0.08]:['df',-0.1]);
    if(played){
      if(u.fga>=4&&u.fgm/u.fga>=0.5)ch.push(['sh',0.2]);
      if(u.fga>=4&&u.fgm/u.fga<0.25&&p.temp!=='veteran')ch.push(['sh',-0.15]);
      if(u.min>=u.tot*0.6)ch.push(['sp',0.1]);
      if(u.min>=u.tot*0.5&&conceded<=34)ch.push(['df',0.15]);
      if(u.min>=u.tot*0.5&&conceded>=52)ch.push(['df',-0.1]);
    }else if(!(p.enWas<3.5)&&p.id!==X.out){ch.push(['sp',-0.12]);ch.push(['sh',-0.06]);}   // sitting out when fresh costs form; a needed rest does not
    for(const [k,d] of ch){const r=bump(p,k,d);if(r>0)ups.push(`${p.n}'s ${STATNAME[k]} went up`);if(r<0)ups.push(`${p.n}'s ${STATNAME[k]} went down`);}
  }
  for(const x of ups)moves.push(x);
  return moves;
}
function sheetWords(s){return [['slow','steady','fast'][s.tempo],['inside','mixed','outside'][s.shots],['share','star ball','set plays'][s.off||0],['man','zone','press'][s.def],['','shadow','deny'][s.guard||0],['get back','','crash'][s.boards===undefined?1:s.boards]].filter(Boolean).join(' · ');}

// ======================= push.js =======================
// 3nD Basketball: result notifications (Web Push). Runs on the server only.
// Phones accept a notification only if it is encrypted for that one device (RFC 8291) and signed by this
// server's own key (VAPID, RFC 8292). Both are done here with the built-in crypto, no library.
const b64u=buf=>{let s='';for(const x of new Uint8Array(buf))s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');};
const ub64=str=>{let s=String(str).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const bin=atob(s);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a;};
const cat=(...xs)=>{const o=new Uint8Array(xs.reduce((n,x)=>n+x.length,0));let i=0;for(const x of xs){o.set(x,i);i+=x.length;}return o;};
const utf8=s=>new TextEncoder().encode(s);
async function hkdf(salt,ikm,info,len){const k=await crypto.subtle.importKey('raw',ikm,'HKDF',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt,info},k,len*8));}

// Encrypt one message for one device. `fixed` is only for checking against the published test values.
async function pushEncrypt(plain,p256dh,auth,fixed){
  const ua=ub64(p256dh),authSecret=ub64(auth);
  const uaKey=await crypto.subtle.importKey('raw',ua,{name:'ECDH',namedCurve:'P-256'},false,[]);
  let asPriv,asPub;
  if(fixed){asPriv=await crypto.subtle.importKey('jwk',fixed.jwk,{name:'ECDH',namedCurve:'P-256'},false,['deriveBits']);asPub=fixed.pub;}
  else{const kp=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},true,['deriveBits']);asPriv=kp.privateKey;asPub=new Uint8Array(await crypto.subtle.exportKey('raw',kp.publicKey));}
  const ecdh=new Uint8Array(await crypto.subtle.deriveBits({name:'ECDH',public:uaKey},asPriv,256));
  const ikm=await hkdf(authSecret,ecdh,cat(utf8('WebPush: info\0'),ua,asPub),32);
  const salt=fixed?fixed.salt:crypto.getRandomValues(new Uint8Array(16));
  const cek=await hkdf(salt,ikm,utf8('Content-Encoding: aes128gcm\0'),16);
  const nonce=await hkdf(salt,ikm,utf8('Content-Encoding: nonce\0'),12);
  const key=await crypto.subtle.importKey('raw',cek,'AES-GCM',false,['encrypt']);
  const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:nonce},key,cat(utf8(plain),new Uint8Array([2]))));
  return cat(salt,new Uint8Array([0,0,16,0,asPub.length]),asPub,ct);
}
// this server's signing key: made once, kept in the database
async function newVapid(){
  const kp=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
  const jwk=await crypto.subtle.exportKey('jwk',kp.privateKey);
  return {jwk:{kty:jwk.kty,crv:jwk.crv,x:jwk.x,y:jwk.y,d:jwk.d},pub:b64u(await crypto.subtle.exportKey('raw',kp.publicKey))};
}
async function vapidHeader(endpoint,vapid,nowMs){
  const head=b64u(utf8(JSON.stringify({typ:'JWT',alg:'ES256'})));
  const body=b64u(utf8(JSON.stringify({aud:new URL(endpoint).origin,exp:Math.floor((nowMs||Date.now())/1000)+12*3600,sub:'https://chamitro.github.io/3nD-Basketball/'})));
  const key=await crypto.subtle.importKey('jwk',vapid.jwk,{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
  const sig=await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,utf8(head+'.'+body));
  return 'vapid t='+head+'.'+body+'.'+b64u(sig)+', k='+vapid.pub;
}
// Notifications may only be sent to the real notification services of the browser makers, never to an address a visitor made up.
const PUSH_HOSTS=['fcm.googleapis.com','.push.services.mozilla.com','.notify.windows.com','.push.apple.com'];
function pushHostOk(endpoint){
  try{const u=new URL(endpoint);if(u.protocol!=='https:')return false;return PUSH_HOSTS.some(h=>h[0]==='.'?u.hostname.endsWith(h):u.hostname===h);}catch(e){return false;}
}
// returns the HTTP status of the notification service (201 = accepted, 404/410 = this device is gone), 0 = no answer
async function sendPush(sub,payload,vapid){
  const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),6000);
  try{
    const body=await pushEncrypt(JSON.stringify(payload),sub.p256dh,sub.auth);
    const r=await fetch(sub.endpoint,{method:'POST',signal:ctl.signal,body,
      headers:{'Content-Encoding':'aes128gcm','Content-Type':'application/octet-stream',TTL:'86400',Urgency:'high',Authorization:await vapidHeader(sub.endpoint,vapid)}});
    return r.status;
  }catch(e){return 0;}
  finally{clearTimeout(timer);}
}

// ======================= server.js =======================
// 3nD Basketball: the online league. Runs on the server only, on top of engine.js.
// The browser sends choices ("talk to this player: praise", "this is my plan"); everything is decided here.
// `store` is the database (see the bottom of the server function for the real one, the tests use one in memory).
// store.saveTeam writes only if the row has not changed since it was read (it throws 'conflict' otherwise),
// so a request that overlaps a match day can never write old data over the result.

const CFG={
  TRASH_LIMIT:'week',    // trash talk in the season leagues: 'week' = once a week in the regular season, once per play-off series (Dgle's idea,
                         // Harry 27 Nov 2026, after 900 simulated leagues); 'match' = any match (until then)
  TRASH_BAN:false,       // the season leagues: no ban for the sender any more (League 1 keeps its ban to the end)

  MATCH_HOUR_UTC:18,      // matches are played at this hour, UTC
  MATCH_DAYS:[0,3,5],     // the seasonal leagues: Sunday, Wednesday and Friday (Harry, 14 Nov 2026: three matches a week in every league)
  TEST_DAYS:[0,3,5],      // the leagues before SEASONS_FROM: Sunday, Wednesday and Friday
  LEAGUE_MATCHES:13,      // length of the leagues before SEASONS_FROM: 13 match days, so that 13 or 14 teams all meet each other once (League 1: Sun 8 Nov - Sun 6 Dec 2026)
  SEASONS_FROM:2,         // from this league number on, a league lasts one season of the year: Winter (Dec-Feb), Spring (Mar-May), Summer (Jun-Aug), Autumn (Sep-Nov)
  MAX_SWAPS:1,            // players a manager may change between leagues
  MID_DAYS:2,MID_SWAPS:2,MID_MIN:20,   // the mid-season window: opens once half the matches of a league of 20 or more are played, stays open for two match days, up to two changes under the window cap (Harry, 12 Nov 2026)
  REDRAFT_AFTER:[1],      // when one of these leagues ends, every team drafts seven new players from fourteen instead of changing one (League 1: the switch to the players with body types, Harry 12 Nov 2026)
  IDLE_DAYS:0,            // 0: an absent manager's team keeps playing with its last line-up and plan until the league ends (Harry, 13 Nov 2026); before, 21 days of silence left a team out until its manager returned
  DB_LIMIT_MB:500,        // the room the free Supabase plan gives the database; `ping` reports how much is used
  HALL_SIZE:50,           // how many teams the all-time list of league winners shows
  // A derby (Harry, 22 Dec 2026): two teams that have met at least DERBY_MIN times in all leagues (league, play-off and cup matches) and
  // whose wins are no more than DERBY_GAP apart. A mark in the fixtures and on the pages; it changes nothing in a match.
  DERBY_MIN:4,DERBY_GAP:1,
  HOUSE_NAME:'The House Team',
  LEAGUE_START:{2:Date.UTC(2026,11,11,18,0)},
  // A week's break between leagues (Harry, 10 Dec 2026: with divisions a manager who enters late loses the division, and there were only
  // two days to enter). From league BREAK_FROM on (3 = Spring 2027) a league starts BREAK_DAYS later than it would, and always has
  // SEASON_MATCHES match days (13 weeks: 30 regular, 9 of play-offs) instead of ending with the calendar season, so each league starts 14
  // weeks after the one before and the seasons slowly move along the year; their names follow the order of the leagues, not the date.
  BREAK_FROM:3,BREAK_DAYS:7,SEASON_MATCHES:39,
  FIRST_DRAW:24*3600000,   // a season league's first week is drawn this long before its first match (Harry, 23 Nov 2026); those who enter later take the computer team's place   // a league that starts later than the next match day: the Winter League on Friday 11 December 2026 (Harry, 23 Nov 2026: time for new players to join)
  PO_FROM:2,PO_DAYS:9,PO_MIN:18,   // play-offs from the Winter League on (Harry, 17 Nov 2026): the last nine match days, three weeks of best-of-three series; only in a league of 18 match days or more
  // Divisions (Harry, 9-10 Dec 2026: from the Spring League on; the Winter League is the qualifier). THE SWITCH: DIV_FROM is the
  // first league played in divisions (3 = Spring 2027); 0 = never. The sizes, top down: Division 1 has 16 teams (the 30 regular match
  // days are everyone against everyone twice), Division 2 up to 32, Division 3 up to 64 (and any further one). A division opens only
  // when the one above is full, so the lowest can have any number of managers; below Division 1 computer teams fill it up to DIV_FILL
  // teams and leave one by one as managers join. Each league up to DIV_MOVE go up and as many go down between two divisions, never
  // more than half of the managers in either.
  DIV_FROM:2,DIV_SIZES:[16,32,64],DIV_FILL:8,DIV_MOVE:4,
  // The Winter League 2026/27 is split while it runs (Harry, 16 Dec 2026: "all the teams that have already played stay in Division 1, all
  // the others go to Division 2"): once, by winterSplit, after match `after`. Division 1 takes nobody new; Division 2 and the next ones have
  // up to 32 (Harry, 16 Dec, evening; 16 for its first hours), then Division 3. Nobody went up or down at the end of Winter until 18 Dec 2026.
  // Harry, 18 Dec 2026: the final four of Winter's Division 2 play-offs go up, with Division 1's budget, and Division 1 has 20 teams in the
  // Spring League (DIV_SPRING): Winter's first 16 of Division 1 and those four. From Summer on it has 16 again: at the end of Spring
  // eight go down and four come up (downsFor: a division that is too big for its size in the next league sends the extra teams down).
  DIV_WINTER:{no:2,after:2,sizes:[26,32,64]},DIV_SPRING:{no:3,sizes:[20,32,64]},MOVE_FROM:2,
  // Budgets by division (Harry, 9 Dec 2026, after the budget study: 6% a step, the lower-half bonus kept, one change for everyone).
  // THE SWITCH: null = one cap for all. A team's budget follows the league it has just finished, which it knows before it enters:
  // stayed in or promoted to Division 1 -> DIV_CAPS[0], relegated to or stayed in Division 2 -> DIV_CAPS[1]... The Winter
  // League has no divisions: its final table counts as the first split, places 1-16 DIV_CAPS[0], 17-48 DIV_CAPS[1] (Harry, 16 Dec 2026;
  // until then everybody had $125M in Spring). CAPS_FROM is the first league played under these budgets. New teams draft under the lowest division's budget.
  // The mid-season window uses the division a team is playing in. Each division below the last listed is 7 lower again.
  DIV_CAPS:[125,118,111],CAPS_FROM:3,
  FIT_SWAPS:3,            // with budgets on: a team over its cap after a league (relegated, or its budget went down) must fit before it enters, with up to this many changes
  // Retirement (Harry, 9 Dec 2026). THE SWITCH: RETIRE_FROM is the first league it touches (3 = Spring 2027; 0 = never): from the
  // end of the league before it, every player turns a year older at the end of EVERY league (not only after Autumn), and a player of
  // 33 or more may announce, at that birthday, that the next league is his last (RETIRE_ODDS by his new age; final, no talk changes
  // it). He plays it, then leaves: before its team enters the league after, he must be changed for a free agent, a change of its own
  // on top of the usual one.
  // The new hidden traits (springs, lockdown defender; engine.js newTraits). THE SWITCH: TRAITS_FROM is the first league in which
  // they count in matches (3 = Spring 2027; 0 = never). Players made by this code have them already (hidden, no effect before);
  // every older player gets his one chance of them when the league before ends. Range as a rare gift (engine.js RANGE2) is not behind
  // this switch: it counts for every player made since 13 Dec 2026, as in Winter.
  TRAITS_FROM:3,
  TRADE_FROM:3,          // trades between managers at the mid-season window, from the Spring League (Harry, 15 Dec 2026); 0 = off
  TRADE_GAP:3,           // the two players' values may differ by at most this ($M)
  WISH_FROM:3,           // a player asks for something, from the Spring League (Harry, 15 Dec 2026); 0 = off
  WISH_P:0.17,           // the chance after a match that one player of a team has a wish for the next one (about every 2-3 weeks)
  // The cup (Harry, 16 Dec 2026; in this form 21 Dec 2026). THE SWITCH: CUP_FROM is the first league with a cup (3 = Spring 2027; 0 = never).
  // The play-off teams of the league before (the first eight of Division 1 and of Division 2 of its final table) that have entered are
  // drawn with the first week into a knockout on Mondays at the match hour: the last 16 and the quarter-finals are one match, the
  // semi-finals and the final are first to two wins (the final four; Harry, 22 Dec 2026), over a full week before the play-offs start.
  CUP_FROM:3,
  RETIRE_FROM:3,RETIRE_ODDS:[[33,0.2],[34,0.35],[35,0.55],[36,1]],
  DIV_IDLE_DAYS:21,       // a team whose manager had not been seen for this long when the regular season ended starts the next league after everyone
                          // else (counted at the end of the regular season, not of the league: half the teams have no play-off games to come for)
};
const DAY_MS=86400000;
const SERVER_BUILD='547161d4';   // build.py puts a fingerprint of the server code here, and `ping` reports it, so a deployment can be checked from outside

// the match days of league `no` (days of the week, 0 = Sunday)
const midAfter=lg=>Math.floor(leagueLength(lg)/2);   // the mid-season window opens after this match
const matchDays=no=>no>=CFG.SEASONS_FROM?CFG.MATCH_DAYS:CFG.TEST_DAYS;
// the next match day of league `no` at the match hour, strictly after the given moment
function nextMatchTime(afterMs,no){
  const days=matchDays(no);
  const d=new Date(afterMs);const t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),CFG.MATCH_HOUR_UTC);
  for(let i=0;i<9;i++){const c=t+i*DAY_MS;if(c>afterMs&&days.includes(new Date(c).getUTCDay()))return c;}
  return t+7*DAY_MS;
}
// ── seasons. A league from SEASONS_FROM on belongs to the season its matches are played in, and ends with it.
const SEASON_NAMES=['Winter','Spring','Summer','Autumn'];
function seasonOf(ms){   // {i: 0..3, y: the year the season starts in}; December belongs to the winter that starts that year
  const d=new Date(ms),m=d.getUTCMonth(),y=d.getUTCFullYear();
  const i=Math.floor(((m+1)%12)/3);
  return {i,y:i===0&&m<11?y-1:y};
}
const seasonKey=ms=>{const s=seasonOf(ms);return s.y*4+s.i;};
const isSeasonal=no=>no>=CFG.SEASONS_FROM;
const hasBreak=no=>CFG.BREAK_FROM>0&&no>=CFG.BREAK_FROM;
// the first match of league `no` when the one before ended at `endMs`
const firstMatchTime=(endMs,no)=>nextMatchTime(endMs+(hasBreak(no)?CFG.BREAK_DAYS*DAY_MS:0),no);
// is the match played at `at` the last one of league `no`, where it is match number `matchNo`?
function isLastMatch(no,matchNo,at){
  if(!isSeasonal(no))return matchNo>=CFG.LEAGUE_MATCHES;
  if(hasBreak(no))return matchNo>=CFG.SEASON_MATCHES;
  return seasonKey(nextMatchTime(at,no))!==seasonKey(at);
}
// how many matches the running league has in all
function leagueLength(lg){
  if(!isSeasonal(lg.no))return CFG.LEAGUE_MATCHES;
  if(hasBreak(lg.no))return CFG.SEASON_MATCHES;
  let n=lg.match_no,t=lg.next_match_at;
  for(let k=0;k<80&&!isLastMatch(lg.no,n,t);k++){t=nextMatchTime(t,lg.no);n++;}
  return n;
}
// the name of league `no`, one of whose matches is played at `at`: "Winter League 2026/27", "Spring League 2027"; before the seasons "League 1"
function leagueName(no,at,short){
  if(!isSeasonal(no))return 'League '+no;
  const k=no-CFG.SEASONS_FROM,s=hasBreak(no)?{i:k%4,y:2026+Math.floor(k/4)+(k%4?1:0)}:seasonOf(at),nm=SEASON_NAMES[s.i]+' League';
  return short?nm:nm+' '+(s.i===0?s.y+'/'+String((s.y+1)%100).padStart(2,'0'):s.y);
}
// ───────────────────────── divisions (Harry, 9 Dec 2026) ─────────────────────────
// All divisions share the one league row: the same match days, the same rule of the week (one vote), the same mid-season
// window. Each division has its own fixtures, table, play-offs, leaders and records, and its own computer teams.
// A team's division in league `no` is kept in its pub as dv = {lg, d}; 0 = not placed yet (before the first draw, or not entered).
// A computer team belongs to one division for good (data.div; the first one, from before divisions, is Division 1). Division 1 has one,
// for an odd number. A lower division has DIV_FILL of them (data.slot 1 to 8): slot 1 is the spare for an odd number, slots 2 to 8 fill
// a division with few managers: with n managers the first DIV_FILL-n of them play like any other team. They are in no table, play-off,
// leader list or promotion.
// The places: when a league ends every team gets a place on one ladder for the next league (data.ladder = {lg, pos}): Division 1's
// table, then Division 2's and so on, with the first DIV_MOVE of each division swapped with the last DIV_MOVE of the one above.
// At the first draw (24 hours before the first match) the teams that have entered are cut down the ladder into divisions of
// DIV_SIZES; newcomers and teams whose manager went away come after everyone. Who enters after the draw joins the lowest division
// (the next one opens when that is full).
const divOn=no=>CFG.DIV_FROM>0&&no>=CFG.DIV_FROM;
const divOf=(t,no)=>{if(!t)return 0;if(t.is_house)return (t.data&&t.data.div)||1;const v=t.pub&&t.pub.dv;return v&&v.lg===no?v.d:0;};
const cupOf=d=>d>1?'t'+d:'t';   // the play-off bracket of a division: 't' (Division 1, as before divisions), 't2', 't3'...
const divOfCup=c=>c==='t'?1:+String(c).slice(1)||1;
// the size of division d, and the divisions for n teams, top down: each filled before the next one opens
const sizesOf=no=>no===CFG.DIV_WINTER.no?CFG.DIV_WINTER.sizes:CFG.DIV_SPRING&&no===CFG.DIV_SPRING.no?CFG.DIV_SPRING.sizes:CFG.DIV_SIZES;
const divRoom=(d,no)=>{const s=sizesOf(no);return s[Math.min(d,s.length)-1];};
const movesOn=no=>no>=CFG.MOVE_FROM;   // do teams go up and down when league `no` ends
const divDrawn=no=>divOn(no)&&no!==CFG.DIV_WINTER.no;   // its divisions are drawn before the first match (Winter's are not)
function divSizes(n,no){const out=[];for(let r=n,d=1;r>0;d++){const k=Math.min(r,divRoom(d,no));out.push(k);r-=k;}return out;}
const fillOf=(d,n)=>d>1&&n>0?Math.max(0,CFG.DIV_FILL-n):0;   // the computer teams that fill division d when it has n managers
const inDiv=(rows,no,d)=>rows.filter(t=>divOf(t,no)===d).length;
// the ladder for the next league from the final tables, division by division (each in its final order): a list of team ids
const movesBetween=(upper,lower)=>Math.min(CFG.DIV_MOVE,Math.floor(upper/2),Math.floor(lower/2));
// how many go down from each division when league `no` ends (`counts`: the managers of each, top down): as many as come up, and more
// when the division would be too big for its size in the next league (Winter's 26 and Spring's 20 in Division 1)
const downsFor=(no,counts)=>{const out=[];let from=0;   // from: how many come down into this division from the one above
  counts.forEach((n,k)=>{const up=k<counts.length-1?movesBetween(n,counts[k+1]):0,gone=k>0?movesBetween(counts[k-1],n):0;
    from=Math.max(up,Math.min(n-gone,n-gone+up+from-divRoom(k+1,no+1)));out.push(from);});return out;};
// `counts`: how many managers count in each division (inSeason)
// Who goes up (Harry, 14 Dec 2026): the play-offs' final four of a lower division, the champion first, then the other finalist,
// then the two beaten semi-finalists by their regular-season place; fewer only in a very small division (the champion first).
// While the play-offs run, `upIds` gives the teams known to go up so far (for the ▲ in the table).
function upIds(cup,ids,cnt){if(!cup||!cnt)return [];const S=cup.series,at=id=>{const i=ids.indexOf(id);return i<0?1e9:i;};
  if(S.f&&S.f.win)return [S.f.win,S.f.lose,...[S.s1,S.s2].filter(Boolean).map(s=>s.lose).filter(Boolean).sort((a,b)=>at(a)-at(b))].filter(Boolean).slice(0,cnt);
  if(cnt<4)return [];const four=new Set();for(const k of ['s1','s2','f'])if(S[k]){if(S[k].hi)four.add(S[k].hi);if(S[k].lo)four.add(S[k].lo);}return [...four];}
// at the end of a league: the final four, filled up from the table only if there were no play-offs to speak of
function upFinal(cup,tbl,cnt){const ids=tbl.map(t=>t.id),u=upIds(cup,ids,cnt);for(const id of ids){if(u.length>=cnt)break;if(!u.includes(id))u.push(id);}return u.slice(0,cnt);}
// `ups[k]`: the ids that go up from division k (in order); without it, the first of the table (the rule until 14 Dec 2026)
function ladderOf(tables,counts,ups,downs){const ts=tables.map(t=>[...t]),out=[];
  // how many swap between division k and k+1: DIV_MOVE, fewer only in a very small division
  const sw=k=>movesBetween(counts[k],counts[k+1]);
  const upOf=k=>k>0?(ups&&ups[k]?ups[k]:ts[k].slice(0,sw(k-1)).map(t=>t.id)):[];
  for(let k=0;k<ts.length;k++){const down=downs?downs[k]:k<ts.length-1?sw(k):0,t=ts[k],goUp=new Set(upOf(k));
    const rest=t.filter(x=>!goUp.has(x.id)),stay=rest.slice(0,rest.length-down);   // going up comes first: a team in the final four never goes down
    out.push(...stay);
    if(down){if(k<ts.length-1)out.push(...upOf(k+1).map(id=>ts[k+1].find(x=>x.id===id)).filter(Boolean));out.push(...rest.slice(rest.length-down));}}   // the promoted first, then the relegated
  return out.map(t=>t.id);}
// the divisions as they stand in league `no`: [{d, rows}] for the given rows (one group, d = 1, when divisions are off or nobody is placed)
function divGroups(no,rows){
  if(!divOn(no))return [{d:1,rows}];
  const by=new Map();for(const t of rows){const d=divOf(t,no)||0;if(!by.has(d))by.set(d,[]);by.get(d).push(t);}
  const low=Math.max(0,...by.keys());if(!low)return [{d:1,rows}];   // before the first draw: everybody together
  if(by.has(0)){by.get(low).push(...by.get(0));by.delete(0);}       // (never expected) a team not placed counts in the lowest division
  return [...by.keys()].sort((a,b)=>a-b).map(d=>({d,rows:by.get(d)}));}
const groupOf=(groups,id)=>groups.find(g=>g.rows.some(t=>t.id===id))||groups[groups.length-1];
const divName=d=>'Division '+d;
// with budgets on, a team over its cap when it enters must change players until it fits: up to FIT_SWAPS changes (0: not needed)
const retireOn=no=>CFG.RETIRE_FROM>0&&no>=CFG.RETIRE_FROM;
const leavingOf=(d,no)=>(d.players||[]).filter(p=>p.lastLg&&p.lastLg<no);   // retired: his last league is over, he must be changed before entering league `no`
// can a squad fit under `cap` with its retired players out and up to k more changes, from these free agents?
function canFit(players,gone,agents,cap,k){const ids=new Set(gone.map(p=>p.id)),rest=players.filter(p=>!ids.has(p.id)).map(valueOf).sort((a,b)=>b-a),ag=agents.map(valueOf).sort((a,b)=>a-b);
  const sum=a=>a.reduce((x,y)=>x+y,0);if(ag.length<gone.length)return false;
  for(let j=0;j<=Math.min(k,rest.length,ag.length-gone.length);j++)if(sum(rest.slice(j))+sum(ag.slice(0,gone.length+j))<=cap)return true;return false;}
const retireOdds=age=>{let o=0;for(const [a,x] of CFG.RETIRE_ODDS)if(age>=a)o=x;return o;};
const fitSwaps=(d,lg)=>capsOn(lg.no)&&d.final&&!d.final.seen&&squadValue(d.players)>capOf(d,true)?CFG.FIT_SWAPS:0;
const divCap=d=>{const c=CFG.DIV_CAPS;if(!c||!c.length)return CAP;return d<=c.length?c[d-1]:c[c.length-1]-7*(d-c.length);};
// budgets differ by division from the first league in divisions on (Harry, 16 Dec 2026: Spring too)
const capsOn=no=>!!CFG.DIV_CAPS&&divOn(no)&&no>=CFG.CAPS_FROM;
// the division a place in a table without divisions (Winter's) stands for: 1-16 the first, 17-48 the second...
const divOfPlace=(n,no)=>{let d=1;for(;n>divRoom(d,no);d++)n-=divRoom(d,no);return d;};
// the budget a new team drafts under: the one of the division it will start in, the lowest (the next one if that is full): this
// league's once its divisions are drawn, the last league's before
async function newTeamCap(store,lg){if(!capsOn(lg.no))return CAP;
  const h1=houseFor(await housesLite(store),1),dv=h1&&h1.pub&&h1.pub.divs;let n=1,c=0;
  if(dv&&dv.lg===lg.no){n=dv.n;c=inDiv(await store.tableRows(lg.no),lg.no,n);}
  else if(lg.no!==CFG.CAPS_FROM&&lg.final&&lg.final.no===lg.no-1&&lg.final.divs&&lg.final.divs.length){const l=lg.final.divs[lg.final.divs.length-1];n=l.d;c=l.n;}
  else if(lg.no===CFG.CAPS_FROM&&lg.final&&lg.final.no===lg.no-1&&lg.final.table&&lg.final.table.length){const s=divSizes(lg.final.table.length,lg.no);n=s.length;c=s[n-1];}   // before the first divisions: as the Winter table would be split
  return divCap(c>=divRoom(n,lg.no)?n+1:n);}
// what the browser is told about the running league
function leagueInfo(lg){return {no:lg.no,name:leagueName(lg.no,lg.next_match_at),short:leagueName(lg.no,lg.next_match_at,true),match_no:lg.match_no,of:leagueLength(lg),next_match_at:lg.next_match_at,rule:lg.rule,days:matchDays(lg.no),hour:CFG.MATCH_HOUR_UTC,divs:divOn(lg.no)?{sizes:sizesOf(lg.no),fill:CFG.DIV_FILL,move:movesOn(lg.no)?CFG.DIV_MOVE:0,draw:CFG.FIRST_DRAW}:null};}
// Every player in the league is one of a kind (Harry, 12 Nov 2026): no two players, on any team or in any draft pool
// still open, share a name. `taken` is every name in use; a pool or a squad is made against it.
async function takenNames(store,withPools){
  const names=new Set();const add=ps=>{for(const p of ps||[])if(p&&p.n)names.add(p.n);};
  for(const t of await store.allTeams()){add(t.data.players);add(t.data.agents);if(t.data.redraft)add(t.data.redraft.pool);if(t.data.mid)add(t.data.mid.agents);}   // the window's free agents too (20 Nov 2026)
  for(const house of await housesOf(store))add(house.data.players);
  if(withPools&&store.poolNames)for(const n of await store.poolNames())names.add(n);
  return names;
}
// POOL_GEN (Harry, 7 Dec 2026, after Woot): the generation of the players this code makes. RAISE IT BY ONE whenever the way
// players are made changes (engine.js makePlayer/makePlayer0, quirks, ages, bodies, traits, prices): every stored pool, fresh-draft
// pool or free-agent list made under an older generation is then replaced when it is next handed out, so nobody drafts players
// that do not follow the rules in force. Players carry it as `pg`; those made before it existed count as generation 1.
const POOL_GEN=5;   // 5: scars, masks, piercings, tattoos (15 Dec 2026); 2 in Winter: the new looks (11 Dec 2026); 3: springs and the lockdown defender (spring branch); 4: range as a rare gift (rg2, 12 Dec 2026; 3 in Winter)
function newPlayers(n,avoid){
  usedNames.clear();for(const x of avoid||[])usedNames.add(x);
  const out=[],ids=new Set();
  for(let i=0;i<n;i++){const p=makePlayer();p.pg=POOL_GEN;do{p.id=1+Math.floor(R()*2000000000);}while(ids.has(p.id));ids.add(p.id);out.push(p);}
  return out;
}
// the computer team's seven, like everyone's, fit under the cap: the best seven of a pool that do
// a season league bans nobody for trash talk (TRASH_BAN false): a ban still standing from League 1's last match is lifted
// (Harry, 6 Dec 2026: six teams were banned in the Winter League for trash talk sent in League 1)
function seasonBanGone(d,no){if(CFG.TRASH_BAN||!isSeasonal(no)||!d||!((d.ban||0)>0))return false;d.ban=0;d.banFor=null;return true;}
function capSeven(pool,cap){const ps=[...pool].sort((a,b)=>rating(b)-rating(a));const out=[];let v=0;
  for(const p of ps){if(out.length<7&&v+valueOf(p)<=cap){out.push(p);v+=valueOf(p);}}
  if(out.length===7)return out;
  const cheap=[...pool].sort((a,b)=>valueOf(a)-valueOf(b)).slice(0,7);return squadValue(cheap)<=cap?cheap:null;}
// a pool of fourteen a manager can always draft from: its cheapest seven leave room under the cap, its dearest seven do not fit
function fairPool(avoid,cap){let pool=null;for(let t=0;t<40;t++){pool=newPlayers(14,avoid);const byV=[...pool].sort((a,b)=>valueOf(a)-valueOf(b));if(squadValue(byV.slice(0,7))<=cap-10&&squadValue(byV.slice(7))>cap)return pool;}return pool;}
function houseSeven(avoid,cap){for(let t=0;t<30;t++){const s=capSeven(newPlayers(14,avoid),cap||CAP);if(s)return s;}return newPlayers(7,avoid);}
const overCap=(ps,cap)=>squadValue(ps)>cap?'Over the cap: this squad is worth '+money(squadValue(ps))+' and the cap is '+money(cap)+'. Let a dearer player go.':null;
// what a manager may see of their own player: everything except the secret soft spot and sore spot
function ownPlayer(p){const q={...p};delete q.love;delete q.hate;delete q.rg;delete q.rg2;delete q.tough;delete q.frail;delete q.clutch;delete q.biggame;delete q.spr;delete q.lock;delete q.t2;q.en=energyOf(p);return q;}   // energy is always sent, also for players from before it existed
// what everybody may see of somebody else's player: looks, character and dots, never mood or trust
function pubPlayer(p){return {id:p.id,n:p.n,age:p.age,h:p.h,bulk:p.bulk,ht:p.ht,bd:p.bd,col:p.col,top:p.top,shape:p.shape,num:p.num,hair:p.hair,beard:p.beard,specs:p.specs,acc:p.acc,socks:p.socks,shoe:p.shoe,cheek:p.cheek,scar:p.scar||0,pierce:p.pierce||0,tat:p.tat||0,inj:p.inj>0?p.inj:0,sh:p.sh,df:p.df,sp:p.sp,ph:p.ph,eye:p.eye,teeth:p.teeth,mood:'ok',trust:0,tr:{sh:0,df:0,sp:0}};}   // no character (Harry, 22 Nov 2026: another team's characters are not shown; trash talk is a risk)
// a line-up for a squad nobody has set up yet: the three best start, the next two sit on the bench, the best shooter is the star
function firstLineup(d,rule){const avail=rule==='tall_out'?d.players.filter(p=>p.id!==tallestId(d)):d.players;const top=[...avail].sort((a,b)=>rating(b)-rating(a));/* under "tall player out" the tallest sits out, so three others start */d.starters=top.slice(0,3).map(p=>p.id);d.subs=top.slice(3,5).map(p=>p.id);d.ball=top.slice(0,3).sort((a,b)=>b.sh-a.sh)[0].id;}
function cleanName(s){s=String(s||'').replace(/[^\p{L}\p{N} _.\-']/gu,'').replace(/\s+/g,' ').trim().slice(0,22);return s;}
// A team name is on a table everybody sees. With the game public (itch.io, December 2026) the plain insults are refused,
// in English, Greek and Greeklish: every entry as a whole word, the longer ones anywhere in the name (so Dickens, cocktails,
// Scunthorpe and Cumbria pass, fuckers and assholes do not). Accents are dropped before the check.
const normName=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replace(/ς/g,'σ');
const BAD_WORDS=['fuck','fucker','fuckers','fucking','fucked','shit','shits','shitty','shithead','shitheads','cunt','cunts','nigger','niggers','nigga','niggas','faggot','faggots','fag','fags',
  'bitch','bitches','dick','dicks','dickhead','pussy','pussies','asshole','assholes','whore','whores','slut','sluts','retard','retards','retarded','nazi','nazis','hitler',
  'rape','rapist','porn','penis','vagina','wank','wanker','wankers','twat','twats','cum',
  'malaka','malakas','malakes','poutana','poutanes','poutanas','gamo','gamw','gamiesai','gamiese','skata','arxidia','arxidi','mouni','mounia','poutsa','poutses','pousti','poustis','poustides','kolos','kwlos',
  'μαλακα','μαλακας','μαλακες','πουτανα','πουτανες','πουτανας','γαμω','γαμιεσαι','γαμησε','σκατα','αρχιδια','αρχιδι','μουνι','μουνια','πουτσα','πουτσες','πουστη','πουστης','πουστηδες','κωλος'].map(normName);
function nameFit(name){
  const words=normName(name).split(/[^\p{L}\p{N}]+/u).filter(Boolean),flat=words.join('');
  return !BAD_WORDS.some(w=>words.includes(w)||(w.length>=5&&flat.includes(w)));
}
// the letters on a home-made badge: the same insults as team names, and initials that are insults on their own
const BAD_INITIALS=['KKK','SS','NIG','FCK','FUK','FUC','SEX','ASS','XXX','WTF','STFU','MLK','MLKA','PTN','GMW','GMT'];
const badgeFit=t=>!t||(nameFit(t)&&!BAD_INITIALS.includes(String(t).toUpperCase()));
// league leaders (Harry, 7 Dec 2026: "tables with top scorers and top defenders"): each team keeps a small tally of its players'
// regular-season numbers in pub.ld = {lg, p:{id:[name, games, points, stops, steals, rebounds, shots guarded]}}; a player who
// left the squad drops out. Built from the box score of every match, so the match itself is untouched.
// Also (7 Dec 2026, Harry): f = the last five results ('W'/'L', newest last) for the form in the table, and r = the team's best
// single games of the league: r.pts / r.stops = [number, player, opponent, match], r.win = [margin, us, them, opponent, match].
function leadCard(prev,no,X,players,g){const same=prev&&prev.lg===no,c={lg:no,p:same&&prev.p?{...prev.p}:{},f:same&&prev.f?prev.f:'',r:same&&prev.r?{...prev.r}:{}};
  if(g){c.f=(c.f+(g.won?'W':'L')).slice(-5);
    for(const p of players){const z=X.st[p.id];if(!z||!(z.min>0))continue;const st=(z.dg||0)-(z.da||0);
      if(!c.r.pts||(z.pts||0)>c.r.pts[0])c.r.pts=[z.pts||0,p.n,g.opp,g.m];if(!c.r.stops||st>c.r.stops[0])c.r.stops=[st,p.n,g.opp,g.m];}
    if(g.won&&(!c.r.win||g.us-g.them>c.r.win[0]))c.r.win=[g.us-g.them,g.us,g.them,g.opp,g.m];
    // the longest run of wins in the regular season (the hall of fame, 22 Dec 2026): `s` the run now; before it was kept, the wins at the end of the form
    const s0=same&&prev.s!==undefined?prev.s:same&&prev.f?prev.f.length-prev.f.replace(/W+$/,'').length:0;c.s=g.won?s0+1:0;
    if(c.s>1&&(!c.r.run||c.s>c.r.run[0]))c.r.run=[c.s,g.m];}
  else if(same&&prev.s!==undefined)c.s=prev.s;
  for(const p of players){const z=X.st[p.id];if(!z||!(z.min>0))continue;const o=c.p[p.id]||[p.n,0,0,0,0,0,0];
    c.p[p.id]=[p.n,o[1]+1,o[2]+(z.pts||0),o[3]+((z.dg||0)-(z.da||0)),o[4]+(z.stl||0),o[5]+(z.reb||0),o[6]+(z.dg||0)];}
  const ids=new Set(players.map(p=>String(p.id)));for(const id of Object.keys(c.p))if(!ids.has(String(id)))delete c.p[id];
  return c;}
// the player with the most points for this team in this league, for "The top scorer sits out" (17 Dec 2026): of the players in the
// squad today; level on points, the one with fewer games. Null before the first match
function topScorer(t,no){const ld=t.pub&&t.pub.ld;if(!ld||ld.lg!==no)return null;
  const a=Object.entries(ld.p||{}).filter(([id,v])=>v[2]>0&&t.data.players.some(p=>p.id===+id)).sort((x,y)=>y[1][2]-x[1][2]||x[1][1]-y[1][1]||x[0]-y[0]);return a.length?+a[0][0]:null;}
// the top ten of the league: points a game, and stops plus steals a game; a player needs half the games of the busiest player
function leadersOf(tbl,no){const all=[];
  for(const t of tbl){const ld=t.pub&&t.pub.ld;if(!ld||ld.lg!==no)continue;
    for(const [id,v] of Object.entries(ld.p||{}))all.push({id:+id,n:v[0],team:t.name,tid:t.id,kit:kitPub(t),g:v[1],pts:v[2],stops:v[3],stl:v[4],reb:v[5],gd:v[6]});}
  const recs={};for(const t of tbl){const ld=t.pub&&t.pub.ld;if(!ld||ld.lg!==no||!ld.r)continue;
    for(const k of ['pts','stops','win','run']){const v=ld.r[k];if(v&&(!recs[k]||v[0]>recs[k].v[0]||(v[0]===recs[k].v[0]&&v[v.length-1]<recs[k].v[recs[k].v.length-1])))recs[k]={v,team:t.name,tid:t.id};}}
  if(!all.length)return null;const minG=Math.ceil(Math.max(...all.map(x=>x.g))/2),ok=all.filter(x=>x.g>=minG&&x.g>0);
  const r1=v=>Math.round(v*10)/10,top=(f,tie)=>[...ok].sort((a,b)=>f(b)-f(a)||tie(b)-tie(a)||(a.n<b.n?-1:1)).slice(0,10);
  return {minG,recs,scorers:top(x=>x.pts/x.g,x=>x.pts).map(x=>({n:x.n,team:x.team,tid:x.tid,kit:x.kit,g:x.g,pts:x.pts,ppg:r1(x.pts/x.g)})),
    defenders:top(x=>(x.stops+x.stl)/x.g,x=>x.stops+x.stl).map(x=>({n:x.n,team:x.team,tid:x.tid,kit:x.kit,g:x.g,stops:x.stops,stl:x.stl,gd:x.gd,dpg:r1((x.stops+x.stl)/x.g)}))};}
// the three rules of a vote: none of `not`, the rules of the two matches before it, so any three matches in a row (a week) have three
// different rules (Harry, 17 Dec 2026; until then only the rule just before it was left out)
// A rule never returns in the same week, not even as an option of a vote (Harry, 1 Jan 2027): the rules are dealt into three hands
// for each week (Wednesday to Tuesday), one hand for each match day of it, and a vote shows three rules of its own day's hand. The
// hands are made from the league's number and the week alone, so nothing has to be stored.
function weekHand(no,at){const slot={3:0,5:1,0:2}[dowUTC(at)]||0,key=no+':'+weekKey(at);
  return RULES.map(r=>r.k).sort((a,b)=>ruleHash(key+':'+a)-ruleHash(key+':'+b)||(a<b?-1:1)).filter((k,i)=>i%3===slot);}
function weekRules(no,at,...not){const o=weekHand(no,at).filter(k=>!not.includes(k)).map(k=>[R(),k]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);return o.length===3?o:threeRules(...not);}
function threeRules(...not){return RULES.filter(r=>!not.includes(r.k)).map(r=>[R(),r.k]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]);}
const DEF_SHEET={tempo:1,shots:1,def:0,off:0,guard:0,boards:1};

// the window cap at the mid-season window: the lower half of the table as it stands when the window opens gets CAP_BONUS (Harry, 17 Nov 2026)
const midCap=d=>((d.mid&&d.mid.base)||CAP_WINDOW)+((d.mid&&d.mid.bonus)||0);   // base: the budget of the division played in (divisions)
const midOpen=(d,lg)=>!!(d.mid&&d.mid.league===lg.no&&lg.match_no<=d.mid.until&&d.mid.agents);
// ── trades (Harry, 15 Dec 2026): one player for one between two managers, only while both windows are open. The offer is kept in
// the offering team's pub (tro), so the other side sees it; an accepted offer in the accepting team's pub (trYes), a declined one
// in trNo. The players change hands at the next match day, before its matches (all teams are written there in one go).
const tradeOn=lg=>CFG.TRADE_FROM>0&&lg.no>=CFG.TRADE_FROM;
// the trade this team is part of that will go through at the next match: {pid (the player it gives), other} or null
async function heldTrade(store,row,lg){if(!tradeOn(lg))return null;const y=row.pub&&row.pub.trYes;
  if(y&&y.lg===lg.no){const o=await store.teamById(y.from);if(o&&o.pub.tro&&o.pub.tro.at===y.at&&o.pub.tro.to===row.id)return {pid:o.pub.tro.get,other:o};}
  const t=row.pub&&row.pub.tro;if(t&&t.lg===lg.no){const o=await store.teamById(t.to);const oy=o&&o.pub.trYes;if(oy&&oy.from===row.id&&oy.at===t.at)return {pid:t.give,other:o};}
  return null;}
const tradeLeft=d=>CFG.MID_SWAPS-((d.mid&&d.mid.used)||0);
// is a trade still possible? returns the reason it is not, or null. A gives `give`, B gives `get`
function tradeBlock(A,B,give,get,lg){
  if(!A||!B||A.is_house||B.is_house||A.id===B.id)return 'No trade with that team.';
  if(A.league_no!==lg.no||B.league_no!==lg.no)return 'That team is not in this league.';
  if(!midOpen(A.data,lg)||!midOpen(B.data,lg))return 'Trades are made while the mid-season window is open.';
  if(tradeLeft(A.data)<1||tradeLeft(B.data)<1)return 'A trade uses one of the window\'s changes, and one of you has none left.';
  const g=A.data.players.find(p=>p.id===give),h=B.data.players.find(p=>p.id===get);
  if(!g||!h)return 'One of the two players is no longer in his team.';
  if(A.data.players.some(p=>p.id===get)||B.data.players.some(p=>p.id===give))return 'No trade with that team.';
  if(Math.abs(valueOf(g)-valueOf(h))>CFG.TRADE_GAP+1e-9)return 'The two players\' values are more than '+money(CFG.TRADE_GAP)+' apart.';
  const aAfter=A.data.players.map(p=>p.id===give?h:p),bAfter=B.data.players.map(p=>p.id===get?g:p);
  if(squadValue(aAfter)>midCap(A.data)+1e-9)return A.name+' would be over the window cap.';
  if(squadValue(bAfter)>midCap(B.data)+1e-9)return B.name+' would be over the window cap.';
  return null;}
// a traded player starts again with his new manager: no trust yet, no talk, nothing remembered
function newClub(p){p.trust=0;p.talked=false;p.lastRes='';p.notes={};p.quiet=0;p.ignored=false;p.mood='ok';return p;}
// the trade itself (both rows are in hand)
function doTrade(A,B,give,get,lg){const g=A.data.players.find(p=>p.id===give),h=B.data.players.find(p=>p.id===get);
  A.data.players=A.data.players.map(p=>p.id===give?newClub(h):p);B.data.players=B.data.players.map(p=>p.id===get?newClub(g):p);
  handOver(A.data,[give],[get]);handOver(B.data,[get],[give]);
  for(const X of [A,B]){X.data.mid.used=(X.data.mid.used||0)+1;enforceRule(X.data,lg.rule);cleanMins(X.data);X.pub={...X.pub,sv:squadValue(X.data.players)};}
  return {g:g.n,h:h.n};}
// ── a player asks for something (Harry, 15 Dec 2026): after a match, now and then one player wants something for the next one.
// The manager grants it with the usual settings (or not); granted: trust +1; ignored: his mood drops (no trust lost).
const wishOn=lg=>CFG.WISH_FROM>0&&lg.no>=CFG.WISH_FROM;
const WISHES={more:'more playing time next match (at least three quarters)',star:'to be the star next match',rest:'a rest next match (a quarter at most)',start:'to start the next match'};
const WISH_SAY={more:'Coach, I can give you more. Let me play more next match.',star:'Give me the ball next match. Make me the star.',rest:'I am running on empty, coach. Let me rest next match.',start:'Put me in the starting three next match. I am ready.'};
const planOk=d=>!!(d.mins&&cleanMins({...d,mins:d.mins}));
function wishGranted(d,w){const pid=w.pid,five=[...(d.starters||[]),...(d.subs||[])],plan=planOk(d)?d.mins:null,st=(d.starters||[]).includes(pid);
  if(w.k==='more')return plan?five.includes(pid)&&plan[pid]>=30:st;
  if(w.k==='star')return d.ball===pid;
  if(w.k==='rest')return !five.includes(pid)||(plan?plan[pid]<=10:false);
  if(w.k==='start')return st;
  return false;}
function makeWish(d){const plan=planOk(d)?d.mins:null,five=[...(d.starters||[]),...(d.subs||[])],fit=p=>!(p.inj>0);
  const star=byId(d,d.ball),out=[];
  for(const p of d.players){if(!fit(p))continue;const en=energyOf(p),st=(d.starters||[]).includes(p.id),sub=(d.subs||[]).includes(p.id);
    if(en>=3&&(sub||(plan&&five.includes(p.id)&&plan[p.id]<=20)))out.push({pid:p.id,k:'more'});
    if(d.ball!==p.id&&p.sh>=3&&(!star||p.sh>=star.sh))out.push({pid:p.id,k:'star'});
    if(en<=2&&five.includes(p.id)&&(plan?plan[p.id]>=30:st))out.push({pid:p.id,k:'rest'});
    if(en>=3&&sub)out.push({pid:p.id,k:'start'});}
  if(!out.length)return null;const ks=[...new Set(out.map(w=>w.k))],k=pick(ks);return pick(out.filter(w=>w.k===k));}   // the kind first, so a common one (tired legs) does not crowd out the others
function wishMood(p){return p.temp==='hothead'||p.temp==='fighter'?'angry':p.temp==='worrier'?'nervous':'sad';}
function newTeamRow(hash,name,players,leagueNo,now,kit){
  const top=[...players].sort((a,b)=>rating(b)-rating(a));
  const data={name,players,starters:top.slice(0,3).map(p=>p.id),subs:top.slice(3,5).map(p=>p.id),
    ball:top.slice(0,3).sort((a,b)=>b.sh-a.sh)[0].id,sheet:{...DEF_SHEET},teamTalked:false,vote:null,last:null,final:null,agents:[],won:0,played:0,born:leagueNo};   // born: the league a team was created in (one new team per league)
  return {key_hash:hash,name,name_lc:name.toLowerCase(),is_house:false,league_no:leagueNo,w:0,l:0,pf:0,pa:0,pts:0,next_opp:null,last_seen:now,ver:0,pub:{kit:(k=>{if(k.t&&!badgeFit(k.t)){delete k.t;delete k.s;}return k;})(kitOf(kit,name))},data};
}
function newHouseRow(leagueNo,now,d,avoid,k,cap){
  const name=CFG.HOUSE_NAME+(k>1?' '+k:''),t=makeTeam(name,houseSeven(avoid,cap),false);t.skill=0.6;
  const top=[...t.players].sort((a,b)=>rating(b)-rating(a));t.starters=top.slice(0,3).map(p=>p.id);t.subs=top.slice(3,5).map(p=>p.id);t.ball=t.starters[0];
  if(d>1){t.div=d;t.slot=k;}   // a computer team for a division below the first (divisions, 9 Dec 2026): its own key and a hidden lower-case name
  const id=d>1?d+(k>1?'_'+k:''):'';
  return {key_hash:'house'+id,name,name_lc:id?'~house~'+id:CFG.HOUSE_NAME.toLowerCase(),is_house:true,league_no:leagueNo,w:0,l:0,pf:0,pa:0,pts:0,next_opp:null,last_seen:now,ver:0,pub:{kit:randomKit()},data:t};
}
// every computer team, Division 1's first (a database from before divisions has only that one)
async function housesOf(store){if(store.houses)return await store.houses();const h=await store.house();return h?[h]:[];}
// the same without the squads, for what only needs to know who they are and whom they play (every view)
async function housesLite(store){if(store.housesLite)return await store.housesLite();return await housesOf(store);}
const slotOf=h=>(h.data&&h.data.slot)||1;
const housesIn=(houses,d)=>houses.filter(h=>divOf(h)===(d||1)).sort((a,b)=>slotOf(a)-slotOf(b));   // the spare (slot 1) first
const houseFor=(houses,d)=>housesIn(houses,d)[0]||null;
const isHouseName=n=>new RegExp('^'+CFG.HOUSE_NAME+'( \\d+)?$','i').test(n);
// the computer teams of divisions 2..n, made when first needed (a short lock is held by the caller). All DIV_FILL of a division are made
// at once, so one is always there when managers leave. Each has a new seven every league, under its division's budget: nobody changes
// their players, so they would only grow old.
async function ensureHouses(store,lg,n,now){
  let hs=await housesOf(store);const taken=await takenNames(store,true),cap=d=>capsOn(lg.no)?divCap(d):CAP;
  for(let d=2;d<=n;d++)for(let k=1;k<=CFG.DIV_FILL;k++)if(!hs.some(h=>divOf(h)===d&&slotOf(h)===k)){
    const row=newHouseRow(lg.no,now,d,[...taken],k,cap(d));row.data.made=lg.no;for(const p of row.data.players)taken.add(p.n);
    try{await store.insertTeam(row);}catch(e){}}
  hs=await housesOf(store);
  for(const h of hs)if(h.data.made!==lg.no&&!(lg.no===CFG.DIV_WINTER.no&&divOf(h)===1)){   // (Winter was split while it ran: its first computer team keeps its players)
    h.data.players=houseSeven([...taken],cap(divOf(h)));for(const p of h.data.players)taken.add(p.n);firstLineup(h.data);h.data.orders=null;h.data.made=lg.no;}
  return hs;   // the new sevens are saved by the caller, who commits the computer teams it gets here
}
// the teams that count for how many go up and down and for the lower half: in and after the play-offs only those that were in the league when the
// regular season ended (10 Dec 2026: a team that joins during the play-offs has no match, but it made more teams go up)
const inSeason=(lg,rows)=>{if(!movesOn(lg.no))return 0;const on=rows.filter(t=>poOf(t,lg.no));return on.length?on.length:rows.length;};
const standing=(a,b)=>b.pts-a.pts||(b.pf-b.pa)-(a.pf-a.pa)||(a.name<b.name?-1:1);
// the table of a league: points in League 1, winning percentage in the season leagues (Harry, 26 Nov 2026)
const tableOf=(lg,rows)=>isSeasonal(lg.no)?rankTeams(rows,(poLen(lg)||{reg:leagueLength(lg)}).reg,undefined,lg.no):[...rows].sort(standing);

// Who meets whom next. Everyone should meet everyone: a team is paired first with teams it has not met yet in
// this league, then with those it has met least often; among those, teams on similar points meet, and nobody
// meets the same team twice running if it can be avoided. `met` counts, for every pair of ids, how often they
// have met in this league (key: the two ids sorted and joined with '|').
// With an odd number, one team meets the house team: of the teams that have met it least, the lowest one.
const pairKey=(x,y)=>x<y?x+'|'+y:y+'|'+x;
// Up to 16 participants: an exact schedule. Among the pairs that have met least often, a round is only chosen if the
// rounds left can still let everyone meet everyone (a complete schedule is searched for, depth first), so a league of
// 13 rounds for 14 teams really is everyone against everyone once. Returns null when that is not possible or not needed.
function roundRobinPairs(order,met,roundsLeft,cost){
  const n=order.length;if(n<2||n>16||n%2)return null;
  const tm=(i,j)=>met.get(pairKey(order[i].id,order[j].id))||0;
  let level=Infinity;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)level=Math.min(level,tm(i,j));
  const adj=order.map(()=>[]);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(tm(i,j)===level){adj[i].push(j);adj[j].push(i);}
  const deg=adj[0].length;if(deg<1||deg>roundsLeft||!adj.every(a=>a.length===deg))return null;
  for(let i=0;i<n;i++)adj[i].sort((a,b)=>cost(order[i],order[a])-cost(order[i],order[b]));   // cheapest partners first: the first round found is the one played
  const used=new Set(),ek=(i,j)=>i<j?i*16+j:j*16+i;
  let budget=200000,first=null;
  const matching=(free,pairs,k)=>{
    if(--budget<0)throw 0;
    if(!free){for(const [i,j] of pairs)used.add(ek(i,j));const ok=rounds(k+1,pairs);if(!ok)for(const [i,j] of pairs)used.delete(ek(i,j));return ok;}
    let i=0;while(!(free&(1<<i)))i++;
    for(const j of adj[i]){if(!(free&(1<<j))||used.has(ek(i,j))||(k===0&&noPrev&&order[i]._prev===order[j].id))continue;pairs.push([i,j]);if(matching(free&~(1<<i)&~(1<<j),pairs,k))return true;pairs.pop();}
    return false;
  };
  const rounds=(k,pairs)=>{if(k===1)first=pairs.map(x=>[...x]);if(k===deg)return true;return matching((1<<n)-1,[],k);};
  // the match day being drawn never repeats the last one's pairs if that can be helped (20 Nov 2026: the last two teams
  // left were paired whatever, and at the start of a second round robin they had sometimes just met)
  let noPrev=true;
  for(const np of [true,false]){noPrev=np;used.clear();first=null;budget=200000;try{if(rounds(0,[]))return first.map(([i,j])=>[order[i],order[j]]);}catch(e){}}
  return null;
}
function pairUp(list,house,met,roundsLeft){
  met=met||new Map();const timesMet=(x,y)=>met.get(pairKey(x,y))||0;roundsLeft=roundsLeft||0;
  for(const t of list){t._prev=t.next_opp;t.next_opp=null;}
  house._prev=house.next_opp;house.next_opp=null;
  const order=[...list].sort((a,b)=>standing(a,b));
  if(order.length%2===1)order.push(house);               // the house team takes part only when the number is odd, at the bottom of the table
  if(!order.length){delete house._prev;return;}
  // who meets whom (Harry, 20 Nov 2026): someone you have not played yet, then not the one you just played, and among
  // those pure chance. Until then the closest in the table was preferred, so the top teams kept meeting each other.
  const luck=new Map(),draw=(a,b)=>{const k=pairKey(a.id,b.id);if(!luck.has(k))luck.set(k,R());return luck.get(k);};
  const cost=(a,b)=>timesMet(a.id,b.id)*10+(a._prev===b.id?5:0)+draw(a,b)*0.01;
  const total=pairs=>pairs.reduce((s,[a,b])=>s+cost(a,b),0);
  const rr=roundRobinPairs(order,met,roundsLeft,cost);
  if(rr){for(const [a,b] of rr){a.next_opp=b.id;b.next_opp=a.id;}for(const t of list)delete t._prev;delete house._prev;return;}
  // a greedy matching in some order, then partners swapped between pairs while that lowers the total cost
  const build=seq=>{
    const pairs=[],left=[...seq];
    while(left.length){const a=left.shift();let j=0;for(let i=1;i<left.length;i++)if(cost(a,left[i])<cost(a,left[j]))j=i;pairs.push([a,left.splice(j,1)[0]]);}
    if(pairs.length<=300)for(let pass=0;pass<6;pass++){let better=false;
      for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
        const [a,b]=pairs[i],[c,d]=pairs[j],now=cost(a,b)+cost(c,d);
        if(cost(a,c)+cost(b,d)<now-1e-9){pairs[i]=[a,c];pairs[j]=[b,d];better=true;}
        else if(cost(a,d)+cost(b,c)<now-1e-9){pairs[i]=[a,d];pairs[j]=[b,c];better=true;}
      }
      if(!better)break;}
    return pairs;
  };
  // several starting orders (top down, bottom up, shuffled); the cheapest matching wins
  let best=build(order),bestC=total(best);
  const tries=order.length<=40?24:order.length<=200?8:2;
  for(let k=0;k<tries;k++){
    const seq=k===0?[...order].reverse():[...order].sort(()=>R()-0.5);
    const p=build(seq),c=total(p);if(c<bestC-1e-9){best=p;bestC=c;}
  }
  for(const [a,b] of best){a.next_opp=b.id;b.next_opp=a.id;}
  for(const t of list)delete t._prev;delete house._prev;
}
// how often every pair of teams has met in league `no`, including the matches of the match day being played now
async function meetings(store,no,today){
  const met=new Map();
  const add=(x,y)=>{if(!x||!y)return;const k=pairKey(x,y);met.set(k,(met.get(k)||0)+1);};
  for(const m of await store.leaguePairs(no))add(m.a,m.b);
  for(const m of today)add(m.a,m.b);
  return met;
}
// ───────────────────────── play-offs (Harry, 17 Nov 2026) ─────────────────────────
// The last PO_DAYS match days of a seasonal league are play-offs, one round a week, every series best of three.
// The top eight (Harry, 19 Nov 2026, from a friend's sketch; the Silver Cup is gone): quarter-finals 1 v 8, 4 v 5, 3 v 6,
// 2 v 7, semi-finals (1/8 v 4/5, 3/6 v 2/7), the final. 1st and 2nd get the weakest opponents and cannot meet before the
// final. With fewer teams the bracket shrinks to six (3 v 6 and 4 v 5,
// 1 and 2 have a bye), four (1 v 4, 2 v 3 in week two) or a final (week three). Everyone else, and every team knocked out, has no match (no friendlies since 26 Nov 2026); a team with a bye, or
// whose series of the week is already decided, rests. Seeds are kept in each team's data and pub (`po`), the series are
// worked out from the match records (`detail.po`), so nothing new is stored in the league row.
// The rule of every play-off game is drawn at random (seriesRule); there is no vote in the play-offs.
const PO_SHAPES={8:[['q1',1,8,0],['q2',4,5,0],['q3',3,6,0],['q4',2,7,0],['s1','q1','q2',1],['s2','q3','q4',1],['f','s1','s2',2]],6:[['a',3,6,0],['b',4,5,0],['s1',1,'a',1],['s2',2,'b',1],['f','s1','s2',2]],4:[['s1',1,4,1],['s2',2,3,1],['f','s1','s2',2]],2:[['f',1,2,2]]};
const PO_CUPS={t:'Play-offs'};
const cupName=(c,no)=>divOn(no)?'Play-offs, '+divName(divOfCup(c)):PO_CUPS[c]||'Play-offs';
// the period one trash talk belongs to under TRASH_LIMIT 'week': the match week (Wednesday to Sunday) in the regular season, the
// series in the play-offs
const weekKey=ms=>'w'+Math.floor((Math.floor(ms/86400000)-6)/7);   // 1 Jan 1970 was a Thursday: day 6 is a Wednesday
async function trashKey(store,lg,id){const day=poDay(poLen(lg),lg.match_no);
  if(day>0){const r=poRole(poState(await store.tableRows(lg.no),await store.leagueResults(lg.no),lg.no),day,id);if(r.role==='series')return 'p'+r.c+r.s;}
  return weekKey(lg.next_match_at);}
function poLen(lg){if(!isSeasonal(lg.no)||lg.no<CFG.PO_FROM)return null;const len=leagueLength(lg);return len>=CFG.PO_MIN?{len,reg:len-CFG.PO_DAYS}:null;}
const poDay=(P,m)=>P&&m>P.reg?m-P.reg:0;   // 1..9 in the play-offs, 0 before
const poSize=n=>n>=8?8:n>=6?6:n>=4?4:n>=2?2:0;
// the final order of the regular season: points, then the matches among the teams level on points, then +/-, then points scored
function poOrder(teams,results,reg){if(reg!==undefined)return rankTeams(teams,reg,results);   // the season leagues: winning percentage (26 Nov 2026)
  const s=[...teams].sort((a,b)=>b.pts-a.pts),out=[];
  for(let i=0;i<s.length;){let j=i;while(j<s.length&&s[j].pts===s[i].pts)j++;const g=s.slice(i,j);
    if(g.length>1){const ids=new Set(g.map(t=>t.id)),w=new Map();
      for(const m of results)if(ids.has(m.a)&&ids.has(m.b)){const x=m.score_a>m.score_b?m.a:m.b;w.set(x,(w.get(x)||0)+1);}
      g.sort((a,b)=>(w.get(b.id)||0)-(w.get(a.id)||0)||(b.pf-b.pa)-(a.pf-a.pa)||b.pf-a.pf||(a.name<b.name?-1:1));}
    out.push(...g);i=j;}
  return out;
}
// seeds for the teams in that order: [{id, cup:'t'|null, seed, pos}] (cup 's' was the Silver Cup, 17-19 Nov 2026, never played)
function poSeeds(order,cup){   // cup: the division's bracket (cupOf), 't' without divisions
  const ts=poSize(order.length);
  return order.map((t,i)=>({id:t.id,cup:i<ts?(cup||'t'):null,seed:i<ts?i+1:null,pos:i+1}));
}
const poOf=(t,no)=>{const po=(t.data&&t.data.po)||(t.pub&&t.pub.po);return po&&po.league===no?po:null;};
// the brackets as they stand: {t:{size,series:{key:{k,r,hi,lo,wh,wl,games,win,lose}}}, s:...}; hi/lo are team ids
function poState(teams,results,no){
  const seeds={t:new Map()},seedOf=new Map(),cups={};   // one bracket per division (9 Dec 2026): 't', 't2', 't3'...
  for(const t of teams){const po=poOf(t,no);if(!po||!po.cup||!/^t\d*$/.test(po.cup))continue;if(!seeds[po.cup])seeds[po.cup]=new Map();seeds[po.cup].set(po.seed,t.id);seedOf.set(t.id,po.seed);}
  for(const c of Object.keys(seeds).sort((a,b)=>divOfCup(a)-divOfCup(b))){const shape=PO_SHAPES[seeds[c].size];if(!shape)continue;const ser={};
    for(const [k,h,l,r] of shape){
      const src=x=>typeof x==='number'?seeds[c].get(x)||null:(ser[x]&&ser[x].win)||null;
      let hi=src(h),lo=src(l);if(hi&&lo&&seedOf.get(lo)<seedOf.get(hi))[hi,lo]=[lo,hi];
      const games=results.filter(m=>m.po&&m.po.c===c&&m.po.s===k).sort((x,y)=>x.match_no-y.match_no)
        .map(m=>({m:m.match_no,a:m.a,b:m.b,sa:m.score_a,sb:m.score_b,rule:m.rule}));
      let wh=0,wl=0;for(const g of games){const w=g.sa>g.sb?g.a:g.b;if(w===hi)wh++;else if(w===lo)wl++;}
      const win=hi&&lo?(wh>=2?hi:wl>=2?lo:null):null;
      ser[k]={k,r,hi,lo,wh,wl,games,win,lose:win?(win===hi?lo:hi):null};}
    cups[c]={size:seeds[c].size,series:ser};}
  return cups;
}
// the series two teams are playing on play-off day `day`, if any: {c, s, g (games played), picker}
function poSeriesOf(cups,day,x,y){
  const r=Math.floor((day-1)/3);
  for(const c of Object.keys(cups))for(const s of Object.values(cups[c].series)){
    if(s.r!==r||s.win||!s.hi||!s.lo)continue;
    if((s.hi===x&&s.lo===y)||(s.hi===y&&s.lo===x)){const g=s.games.length;return {c,s:s.k,g,picker:g===1?s.lo:s.hi,ser:s};}}
  return null;
}
// what a team does on play-off day `day`: 'series' (with the opponent), 'rest' (a bye, or its series of the week is decided) or 'friendly' (no match: out of the brackets or knocked out; the name is kept from when they played friendlies)
function poRole(cups,day,id){
  const r=Math.floor((day-1)/3);
  for(const c of Object.keys(cups)){const ser=Object.values(cups[c].series),mine=ser.filter(s=>s.hi===id||s.lo===id),now=mine.find(s=>s.r===r);
    if(now)return now.win||!now.hi||!now.lo?{role:'rest'}:{role:'series',opp:now.hi===id?now.lo:now.hi,c,s:now.k};
    if(mine.some(s=>s.r>r)&&ser.some(s=>s.r===r))return {role:'rest',bye:true};}   // a bye: this cup plays this week, this team starts later
  return {role:'friendly'};
}
// the rule of a play-off game (Harry, 21 Nov 2026): drawn at random for every game. It is worked out from the league, the
// match day and the series, so it is the same on every request and nothing is stored; managers see it as soon as the pairs
// are made. Until then the higher seed picked games 1 and 3 and the lower seed game 2. Friendlies keep the voted rule.
// Game g of a series (0, 1, 2) never has the rule of an earlier game of it (Harry, 17 Dec 2026): each game draws from the rules left.
// No team meets a rule twice in a whole knockout (Harry, 17 Dec 2026): the rules are shuffled and dealt into one hand per round, and
// every game of a round draws from that round's hand. Worked out from the names alone: the same on every request, nothing stored.
const ruleHash=key=>{let h=2166136261;for(const ch of key){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}h^=h>>>15;h=Math.imul(h,2246822519)>>>0;h^=h>>>13;return h>>>0;};
const drawRule=(key,from)=>from[ruleHash(key)%from.length];
// Hot streak is never a knockout's rule; Inside only joins the knockouts from league 3 (the hands of league 2's cup and play-offs were dealt before it existed)
const pickRule=()=>pick(RULES.filter(r=>r.k!=='streak')).k;
function ruleHand(key,rounds,r){return RULES.map(x=>x.k).filter(k=>k!=='streak'&&(k!=='inside_only'||parseInt(key)>=3)).sort((a,b)=>ruleHash(key+':'+a)-ruleHash(key+':'+b)||(a<b?-1:1)).filter((k,i)=>i%rounds===r);}
// the games of one tie: each draws from what the earlier ones left in the hand
function handRule(key,hand,g){const had=[];for(let i=0;i<=g;i++)had.push(drawRule(key+':'+i,hand.filter(k=>!had.includes(k))));return had[g];}
function cupRule(no,k,r,g=0){return handRule(no+':cup:'+k,ruleHand(no+':cup',4,r),g);}   // the cup: four rounds at most, up to three games in a semi-final and in the final
function seriesRule(no,c,s,g){return handRule(no+':'+c+':'+s,ruleHand(no+':'+c,3,s==='f'?2:s[0]==='s'?1:0),g);}
// ───────────────────────── the week's fixtures (Harry, 23 Nov 2026, season leagues) ─────────────────────────
// After a Sunday match the next week (Wednesday, Friday, Sunday; the first week of a league is shorter) is drawn for everybody
// at once, by the same draw as every match day (pairUp: teams not met yet, never twice running, otherwise chance), so managers
// see their week ahead. It is kept in each team's pub.fx = {lg, from: first match, opps: [an id, or null for no match]}. A
// manager who joins during the week takes the computer team's place in its fixtures (slot: true); a second one plays the
// computer team. Nobody else's week changes. The play-offs have their bracket instead.
const dowUTC=t=>new Date(t).getUTCDay();
function weekLen(lg,reg){let n=0,t=lg.next_match_at;while(lg.match_no+n<=reg){n++;if(dowUTC(t)===0)break;t=nextMatchTime(t,lg.no);}return n;}
const fxOf=(t,no,m)=>{const f=t&&t.pub&&t.pub.fx;if(!f||f.lg!==no)return undefined;const i=m-f.from;return i>=0&&i<f.opps.length?f.opps[i]:undefined;};   // undefined: no fixture, null: no match
function drawWeek(active,house,met,roundsLeft,K,no,m){
  const all=[...active,house],C=new Map(all.map(t=>[t.id,{id:t.id,name:t.name,pts:t.pts,pf:t.pf,pa:t.pa,next_opp:t.next_opp}]));
  const cl=active.map(t=>C.get(t.id)),hc=C.get(house.id),M=new Map(met),opps=new Map(all.map(t=>[t.id,[]]));
  for(let k=0;k<K;k++){pairUp(cl,hc,M,Math.max(0,roundsLeft-k));
    for(const c of [...cl,hc]){opps.get(c.id).push(c.next_opp||null);if(c.next_opp&&String(c.id)<String(c.next_opp)){const key=pairKey(c.id,c.next_opp);M.set(key,(M.get(key)||0)+1);}}}
  for(const t of all){t.pub={...t.pub,fx:{lg:no,from:m,opps:opps.get(t.id)}};t.next_opp=opps.get(t.id)[0]||null;}
}
// who plays whose fixtures this week: a computer team's id -> the manager who took its place (slot: its id; true, from before divisions: the only one)
function slotHolders(rows,houses,no,m){const out=new Map();
  for(const t of rows){const f=t.pub&&t.pub.fx;if(!f||f.lg!==no||!f.slot||(m!==undefined&&fxOf(t,no,m)===undefined))continue;
    const id=f.slot===true?(houses[0]&&houses[0].id):f.slot;if(houses.some(h=>h.id===id)&&!out.has(id))out.set(id,t);}
  return out;}
// `houses`: the computer teams of the division, the spare first
function useWeek(active,houses,met,no,m){
  const house=houses[0],all=[...active,...houses],byId=new Map(all.map(t=>[t.id,t])),held=slotHolders(active,houses,no,m);
  const eff=t=>{if(held.has(t.id))return undefined;const o=fxOf(t,no,m);return held.has(o)?held.get(o).id:o;};
  for(const t of all)t.next_opp=null;
  for(const t of all){if(t.next_opp)continue;const o=eff(t);if(!o)continue;const u=byId.get(o);if(!u||u===t||u.next_opp||eff(u)!==t.id)continue;t.next_opp=u.id;u.next_opp=t.id;}
  // newcomers (no fixture this week): each takes a computer team's place for the rest of the week, the last filler first
  const fresh=active.filter(t=>fxOf(t,no,m)===undefined);
  for(const h of [...houses].reverse()){if(!fresh.length)break;if(held.has(h.id)||!h.next_opp)continue;
    const x=byId.get(h.next_opp),n=fresh.shift(),hf=h.pub.fx;
    h.next_opp=null;x.next_opp=n.id;n.next_opp=x.id;n.pub={...n.pub,fx:{lg:no,from:hf.from,opps:[...hf.opps],slot:h.id}};}
  const left=active.filter(t=>!t.next_opp);let free=houses.find(h=>!h.next_opp);
  // one manager left over and every computer team busy (a team was given up in the middle of the week, 10 Dec 2026): the manager plays a
  // computer team's opponent, and that computer team is free
  if(left.length%2&&!free){const h=[...houses].reverse().find(h=>h.next_opp&&byId.has(h.next_opp)),x=h&&byId.get(h.next_opp);
    if(x){const t=left.shift();h.next_opp=null;x.next_opp=t.id;t.next_opp=x.id;free=h;}}
  if(left.length)pairUp(left,free||{id:'none'},met,0);   // the others (and anyone whose fixture broke) play each other, the last a computer team
  const hf=house.pub&&house.pub.fx;if(free&&hf&&hf.lg===no)for(const t of left)if(t.next_opp===free.id&&fxOf(t,no,m)===undefined)t.pub={...t.pub,fx:{lg:no,from:m,opps:Array(Math.max(1,hf.from+hf.opps.length-m)).fill(free.id)}};
}
// The late switch (Harry, 3 Dec 2026: the Winter update may go out AFTER League 1's last match, so the friends play that match
// on the rules they know). Then League 1 was ended by the old code: League 2 set for Wednesday 9 December, seven free agents
// for one swap, and some managers may already have entered with their old squad. Once, before anything else, this does what
// the Winter code does at the end of League 1: every team gets the fresh draft (fourteen new players, seven to pick) and is
// out of League 2 until it enters again through it; the computer team gets new players; injuries heal, energy is full; the
// lower half gets the cap bonus; League 2 starts on its set date. A short lock keeps two requests from doing it at once.
// The full final table of an ended league, worked out from its matches (they stay a week after it ends, SQL 6, 4 Dec 2026):
// the old code kept only the top ten, without points scored and let in. Regular-season games only; the computer team is left out
// of the table (its games still count for the teams that played it). Null when the matches are gone.
async function fullTable(store,L,teams){
  const res=await store.leagueResults(L);if(!res||!res.length)return null;
  const by=new Map(),row=id=>{if(!by.has(id)){const t=teams.find(x=>x.id===id);by.set(id,t&&!t.is_house?{id,name:t.name,w:0,l:0,pf:0,pa:0,pts:0}:null);}return by.get(id);};
  for(const m of res){if(m.po)continue;const A=row(m.a),B=row(m.b),won=m.score_a>m.score_b;
    if(A){A.pf+=m.score_a;A.pa+=m.score_b;if(won){A.w++;A.pts+=3;}else A.l++;}
    if(B){B.pf+=m.score_b;B.pa+=m.score_a;if(!won){B.w++;B.pts+=3;}else B.l++;}}
  return [...by.values()].filter(Boolean).sort(standing);
}
const lateSwitchDue=lg=>lg&&lg.match_no===1&&CFG.REDRAFT_AFTER.includes(lg.no-1)&&lg.final&&lg.final.no===lg.no-1&&!lg.final.fresh;
async function lateSwitch(store,now){
  if(!store.lockFree||!(await store.lockFree(now)))return;
  const lg=await store.league();if(!lateSwitchDue(lg)){await store.commit({league:lg,teams:[],matches:[],reset:false});return;}
  const ended=lg.no-1,house=await store.house(),teams=[...await store.allTeams(),...(house?[house]:[])],taken=await takenNames(store,true);
  const fresh=()=>{const ps=fairPool([...taken],CAP);for(const p of ps)taken.add(p.n);return ps;};
  const champ=lg.final.champion||'';
  for(const t of teams){const d=t.data;t.next_opp=null;
    if(t.is_house){const pool=fresh();d.players=capSeven(pool,CAP)||pool.slice(0,7);firstLineup(d);d.orders=null;t.league_no=lg.no;continue;}
    if(t.league_no===lg.no)t.league_no=ended;   // entered under the old code: out again until the fresh draft
    t.w=t.l=t.pf=t.pa=t.pts=0;
    d.agents=[];d.redraft={after:ended,pool:fresh()};
    for(const p of d.players||[]){delete p.inj;delete p.hurt;delete p.injN;p.en=4;delete p.enWas;}
    if(d.final&&d.final.league===ended){d.final={...d.final,top:d.final.top||champ,seen:false};delete d.capBonus;}
  }
  const full=await fullTable(store,ended,teams);   // every team of League 1 in the final table, not only the top ten
  lg.final={...lg.final,top:lg.final.top||champ,fresh:true};
  if(full&&full.length)lg.final.table=full;
  if(CFG.LEAGUE_START[lg.no]&&CFG.LEAGUE_START[lg.no]>lg.next_match_at)lg.next_match_at=CFG.LEAGUE_START[lg.no];
  lg.busy_until=null;
  await store.commit({league:lg,teams,matches:[],reset:false});   // writes everything and frees the lock
}
// Pre-Winter players (Harry, 7 Dec 2026: the team Woot entered the Winter League with seven League 1 players, drafted from a
// pool its browser had been given back in November). Such players have no height, build, age, range or hidden traits, so they
// do not play by the studied Winter rules. Once, before the league's first match: every team with any of them leaves the league
// and gets the fresh draft (fourteen new players, seven to pick, name and badge kept); a stale pool is replaced when handed out.
const preWinter=p=>p&&p.ht===undefined;
const oldGen=p=>preWinter(p)||(p.pg||1)<POOL_GEN;
const stalePool=pool=>!pool||!Array.isArray(pool.players)||pool.players.some(oldGen);
const poolFits=(pool,cap)=>pool.players.map(valueOf).sort((a,b)=>a-b).slice(0,7).reduce((a,b)=>a+b,0)<=cap;   // a pool made under a higher budget may not
const legacyDue=lg=>lg&&isSeasonal(lg.no)&&lg.match_no===1&&lg.final&&lg.final.no===lg.no-1&&!lg.final.legacyOk;
async function legacySweep(store,now){
  if(!store.lockFree||!(await store.lockFree(now)))return;
  const lg=await store.league();if(!legacyDue(lg)){await store.commit({league:lg,teams:[],matches:[],reset:false});return;}
  const taken=await takenNames(store,true),fresh=()=>{const ps=fairPool([...taken],CAP);for(const p of ps)taken.add(p.n);return ps;};
  const teams=(await store.allTeams()).filter(t=>!t.is_house&&(t.data.players||[]).some(preWinter)&&!(t.data.redraft&&!stalePool({players:t.data.redraft.pool})));   // a team already holding a fresh Winter pool keeps it
  for(const t of teams){t.data.redraft={after:lg.no-1,pool:fresh()};t.data.agents=[];if(t.league_no===lg.no)t.league_no=lg.no-1;t.next_opp=null;t.w=t.l=t.pf=t.pa=t.pts=0;}
  lg.final={...lg.final,legacyOk:true};
  await store.commit({league:lg,teams,matches:[],reset:false});   // writes the teams and frees the lock
}
// the first week of a season league, drawn once CFG.FIRST_DRAW before its first match for everybody who has entered by then
// (until then managers are paired as they enter); a short lock keeps two requests from drawing at once
async function firstDraw(store,lg,now){
  const house=await store.house();if(!house||(house.pub&&house.pub.fx&&house.pub.fx.lg===lg.no))return;   // drawn already
  if(!store.lockFree||!(await store.lockFree(now)))return;
  const fresh=await store.league();if(fresh.match_no!==1||fresh.no!==lg.no){return;}
  const h=await store.house();if(h.pub&&h.pub.fx&&h.pub.fx.lg===lg.no){await store.commit({league:fresh,teams:[],matches:[],reset:false});return;}
  const ready=divDrawn(lg.no)?await ensureHouses(store,fresh,Math.max(1,divSizes((await store.tableRows(lg.no)).length,lg.no).length),now):[h];   // first, because it takes a moment: the teams are read after it
  const active=(await store.allTeams()).filter(t=>t.league_no===lg.no);
  const P=poLen(fresh),reg=P?P.reg:leagueLength(fresh);
  let groups=[{d:1,rows:active}],hs=ready;
  if(divDrawn(lg.no)){   // divisions: the teams that have entered, cut down the ladder into divisions
    const order=placeOrder(active,lg.no),sizes=divSizes(order.length,lg.no);
    if(sizes.some((n,k)=>!houseFor(hs,k+1)))hs=await ensureHouses(store,fresh,sizes.length,now);
    groups=[];let i=0;
    sizes.forEach((n,k)=>{const rows=order.slice(i,i+n);i+=n;for(const t of rows)t.pub={...t.pub,dv:{lg:lg.no,d:k+1}};groups.push({d:k+1,rows});});
    if(!groups.length)groups=[{d:1,rows:[]}];
    const h1=houseFor(hs,1);h1.pub={...h1.pub,divs:{lg:lg.no,n:groups.length}};   // how many divisions this league has (latecomers join the last)
  }
  for(const t of [...active,...hs])t.next_opp=null;   // the pairs made as managers entered do not count
  for(const g of groups){const hd=housesIn(hs,g.d);drawWeek([...g.rows,...hd.slice(1,1+fillOf(g.d,g.rows.length))],hd[0],new Map(),leagueLength(fresh),weekLen(fresh,reg),lg.no,1);}
  // the cup is drawn with the first week (21 Dec 2026): the play-off teams of the league before that have entered this one
  if(cupOn(fresh)&&!cupState(fresh)){const c=cupDraw(fresh,new Map(active.map(t=>[t.id,t])),fresh.next_match_at);if(c)fresh.final={...(fresh.final||{no:0,name:'',table:[],hall:[]}),cup:c};}
  await store.commit({league:fresh,teams:[...active,...hs],matches:[],reset:false});   // writes the week (and the divisions, and the cup) and frees the lock
}
// ── the Winter League in two divisions, while it runs (Harry, 16 Dec 2026). Once: every team with a match up to DIV_WINTER.after is in
// Division 1, all others in Division 2 (wins and losses stay), which gets its computer teams and a new draw for the rest of the week.
// Division 1's week stays as drawn; only a fixture against a team that left it is made again among the teams it happens to.
const splitDue=lg=>CFG.DIV_WINTER.no===lg.no&&divOn(lg.no)&&lg.match_no>CFG.DIV_WINTER.after&&!poDay(poLen(lg),lg.match_no)&&!(lg.final&&lg.final.split);
async function winterSplit(store,now){
  if(!store.lockFree||!(await store.lockFree(now)))return;
  const lg=await store.league(),no=lg.no,m=lg.match_no;if(!splitDue(lg)){await store.commit({league:lg,teams:[],matches:[],reset:false});return;}
  const results=await store.leagueResults(no),played=new Set(results.filter(x=>x.match_no<=CFG.DIV_WINTER.after).flatMap(x=>[x.a,x.b]));
  const hs=await ensureHouses(store,lg,2,now),h1=houseFor(hs,1),mine=housesIn(hs,2);
  const all=(await store.allTeams()).filter(t=>t.league_no===no),one=all.filter(t=>played.has(t.id)),two=all.filter(t=>!played.has(t.id));
  const K=weekLen(lg,poLen(lg).reg),ids=new Map(one.map(t=>[t.id,t])),week=new Map([...one,h1].map(t=>[t.id,[]]));
  for(let k=0;k<K;k++){const held=slotHolders(one,[h1],no,m+k),opp=new Map();
    const eff=t=>{const o=fxOf(t,no,m+k);return o===h1.id&&held.has(o)&&held.get(o)!==t?held.get(o).id:o;};
    for(const t of one){const o=ids.get(eff(t));if(o&&o!==t&&!opp.has(t.id)&&!opp.has(o.id)&&eff(o)===t.id){opp.set(t.id,o.id);opp.set(o.id,t.id);}}
    const left=one.filter(t=>!opp.has(t.id));while(left.length>1){const a=left.shift(),b=left.shift();opp.set(a.id,b.id);opp.set(b.id,a.id);}
    if(left.length){opp.set(left[0].id,h1.id);opp.set(h1.id,left[0].id);}
    for(const [id,w] of week)w.push(opp.get(id)||null);}
  for(const t of [...one,h1]){const opps=week.get(t.id);t.pub={...t.pub,fx:{lg:no,from:m,opps}};t.next_opp=opps[0]||null;}
  for(const t of one)t.pub={...t.pub,dv:{lg:no,d:1}};
  for(const t of two){t.pub={...t.pub,dv:{lg:no,d:2}};t.next_opp=null;}
  for(const h of mine)h.next_opp=null;
  h1.pub={...h1.pub,divs:{lg:no,n:two.length?2:1}};
  if(two.length)drawWeek([...two,...mine.slice(1,1+fillOf(2,two.length))],mine[0],await meetings(store,no,[]),leagueLength(lg)-m+1,K,no,m);
  lg.final={...(lg.final||{no:0,name:'',table:[],hall:[]}),split:true};
  await store.commit({league:lg,teams:[...all,...hs],matches:[],reset:false});   // writes everything and frees the lock
}
// the order the teams that entered league `no` are placed in divisions: down the ladder of the league before; after everyone
// on it, the teams that were not (newcomers, teams back from a break), the oldest first
function placeOrder(rows,no){const pos=t=>{const l=t.data&&t.data.ladder;return l&&l.lg===no?l.pos:Infinity;};
  return [...rows].sort((a,b)=>pos(a)-pos(b)||((a.data&&a.data.born)||0)-((b.data&&b.data.born)||0)||(String(a.id)<String(b.id)?-1:1));}
// gives a manager an opponent (store.attach does it in one step in the database). With divisions, a computer team of the manager's own
// division: a newcomer takes the place of the last one that fills it, or is paired with the spare as before; a team entering after the
// first draw is placed in the lowest division first, and opens the next one if that is full.
async function attachTeam(store,row,lg,now){
  if(!divOn(lg.no))return store.attach(row.id,now);
  const hs=await housesLite(store),h1=houseFor(hs,1),dv=h1&&h1.pub&&h1.pub.divs;
  if(!dv||dv.lg!==lg.no)return store.attach(row.id,now);   // before the first draw: Division 1's computer team, as before (those pairs do not count)
  let d=divOf(row,lg.no);
  if(!d){d=dv.n;if(inDiv(await store.tableRows(lg.no),lg.no,d)>=divRoom(d,lg.no))return openDivision(store,row,lg,d+1,now);
    row.pub={...row.pub,dv:{lg:lg.no,d}};await store.saveTeam(row);}
  const mine=housesIn(hs,d),inWeek=fxOf(row,lg.no,lg.match_no)!==undefined;
  // a manager whose opponent left in the middle of the week plays a computer team with no match today
  const h=inWeek?mine.find(x=>!x.next_opp):mine.slice(1).reverse().find(x=>x.next_opp&&fxOf(x,lg.no,lg.match_no)!==undefined);
  return store.attach(row.id,now,(h||mine[0]||h1).id);
}
// a team that enters during the play-offs has no match, but it is in the lowest division
async function placeLate(store,row,lg){if(!divOn(lg.no)||divOf(row,lg.no))return;
  const h1=houseFor(await housesLite(store),1),dv=h1&&h1.pub&&h1.pub.divs;if(!dv||dv.lg!==lg.no)return;
  row.pub={...row.pub,dv:{lg:lg.no,d:dv.n}};await store.saveTeam(row);}
// the lowest division is full and a manager enters: the next one opens with this manager and computer teams, its week drawn at once.
// A short lock keeps two requests from doing it together (the other one is told to try again, and then finds it open).
async function openDivision(store,row,lg,d,now){
  if(!store.lockFree||!(await store.lockFree(now)))throw new Error('conflict');
  const fresh=await store.league(),hs0=await housesOf(store),dv=(houseFor(hs0,1).pub||{}).divs;
  if(fresh.no!==lg.no||fresh.match_no!==lg.match_no||!dv||dv.n!==d-1){await store.commit({league:fresh,teams:[],matches:[],reset:false});throw new Error('conflict');}
  const hs=await ensureHouses(store,fresh,d,now),h1=houseFor(hs,1),mine=housesIn(hs,d),me=await store.teamById(row.id),P=poLen(fresh),reg=P?P.reg:leagueLength(fresh),m=fresh.match_no;
  h1.pub={...h1.pub,divs:{lg:lg.no,n:d}};me.pub={...me.pub,dv:{lg:lg.no,d}};
  for(const t of [me,...mine])t.next_opp=null;
  drawWeek([me,...mine.slice(1,1+fillOf(d,1))],mine[0],new Map(),leagueLength(fresh)-m+1,weekLen(fresh,reg),lg.no,m);
  await store.commit({league:fresh,teams:[me,h1,...mine],matches:[],reset:false});
}
// a manager who has just been given an opponent during a week gets that week too: the computer team's fixtures if they took
// its place, or the computer team for the rest of the week if they play it
async function fxOnAttach(store,row,lg){
  const no=lg.no,m=lg.match_no;if(!row||!isSeasonal(no)||!row.next_opp||fxOf(row,no,m)!==undefined)return row;
  const d=divOf(row,no)||1,hs=housesIn(await housesLite(store),d),hf=hs[0]&&hs[0].pub&&hs[0].pub.fx;if(!hf||hf.lg!==no)return row;
  const end=hf.from+hf.opps.length;if(m>=end)return row;
  const held=slotHolders((await store.tableRows(no)).filter(t=>(divOf(t,no)||1)===d),hs,no,m),real=o=>held.has(o)?held.get(o).id:o;
  const took=hs.find(h=>!held.has(h.id)&&h.pub.fx&&real(fxOf(h,no,m))===row.next_opp);
  if(took&&!took.next_opp)row.pub={...row.pub,fx:{lg:no,from:took.pub.fx.from,opps:[...took.pub.fx.opps],slot:took.id}};
  else if(hs.some(h=>h.id===row.next_opp))row.pub={...row.pub,fx:{lg:no,from:m,opps:Array(end-m).fill(row.next_opp)}};
  else{   // another newcomer, paired with one who was to play the computer team for the rest of the week: the two play each other instead
    const o=await store.teamById(row.next_opp),of=o&&!o.is_house&&o.pub.fx;if(!of||of.lg!==no||!hs.some(h=>h.id===fxOf(o,no,m)))return row;
    const was=fxOf(o,no,m),opps=of.opps.map((x,i)=>of.from+i>=m&&x===was?row.id:x);
    o.pub={...o.pub,fx:{...of,opps}};row.pub={...row.pub,fx:{lg:no,from:m,opps:opps.slice(m-of.from).map(x=>x===row.id?o.id:null)}};
    try{await store.saveTeam(o);}catch(e){return row;}}
  try{await store.saveTeam(row);}catch(e){}   // a conflict only means the week is set at the next match day
  return row;
}
// the week as the page shows it: my fixtures and all of the week's matches, with names and dates
function weekView(lg,tbl,row,houses){
  const no=lg.no,P=poLen(lg),reg=P?P.reg:null;if(!isSeasonal(no)||!reg||lg.match_no>reg)return null;
  const rows=[...tbl.filter(t=>t.id!==row.id),row],held=slotHolders(rows,houses,no);
  // a computer team whose place a manager took plays no more this week (unless that manager's own fixture is another: then it does)
  const oppOf=(x,m)=>{const o=fxOf(x,no,m),y=held.get(o);if(!y||y.id===x.id)return o;const back=fxOf(y,no,m);return back===x.id||(held.get(back)||{}).id===x.id?y.id:o;};
  const name=id=>{const h=houses.find(x=>x.id===id);return h?(slotOf(h)>1?h.name:'the computer team'):((rows.find(t=>t.id===id)||{}).name||'');};
  const f=row.pub&&row.pub.fx;if(!f||f.lg!==no)return null;
  const days=[];let t=lg.next_match_at;for(let m=lg.match_no;m<f.from+f.opps.length;m++){
    const pairs=[],seen=new Set(),now1=m===lg.match_no&&row.next_opp;if(now1){pairs.push([row.name,name(now1)]);}
    for(const x of rows){const o=oppOf(x,m);if(!o||!name(o)||now1&&[x.id,o].some(i=>i===row.id||i===now1&&!houses.some(h=>h.id===i))||seen.has(pairKey(x.id,o)))continue;seen.add(pairKey(x.id,o));pairs.push([x.name,name(o)]);}
    const mine=m===lg.match_no?row.next_opp:oppOf(row,m);days.push({m,at:t,opp:mine?name(mine)||'a team drawn on the day':null,oid:mine&&name(mine)?mine:null,pairs});t=nextMatchTime(t,no);}   // today as it is paired; a later opponent who gave up the team is replaced on the day
  return {days};
}
// pairs for play-off day `day`: the series of the week; everyone else has no match
function poPair(cups,day,humans,house,met){
  for(const t of humans)t.next_opp=null;
  const byId=new Map(humans.map(t=>[t.id,t])),free=[];
  for(const t of humans){const r=poRole(cups,day,t.id);
    if(r.role==='series'){const o=byId.get(r.opp);if(o){t.next_opp=o.id;o.next_opp=t.id;}}}
  // no friendlies (Harry, 26 Nov 2026): a team outside the brackets, knocked out, with a bye or a decided series has no match and
  // rests (energy back, injuries counting down) until the next league
}

// A manager who has no opponent (new, or back after a long absence) takes the house team's place if the house
// team has a match, and otherwise plays the house team. So there is never more than one computer team in play.
// The database does this in one step (store.attach), one manager at a time and never during a match day, so
// two people joining at the same moment cannot both be given the same opponent.

async function ensureLeague(store,now){
  let lg=await store.league();
  if(!lg){
    const rule=pickRule();
    lg={id:1,no:1,match_no:1,next_match_at:nextMatchTime(now,1),rule,vote_opts:threeRules(rule,'streak'),busy_until:null,final:null};
    await store.saveLeague(lg);
  }
  // a rule taken out of the draw is never played: one still stored from before (the Winter League began under "The tallest
  // player sits out", retired on 26 Nov 2026) is replaced by a live rule the moment the server sees it (12 Dec 2026)
  if(!RULES.some(r=>r.k===lg.rule)&&!(lg.busy_until&&now<lg.busy_until)){lg.rule=pickRule();await store.saveLeague(lg);}   // the vote already open is left as it is: votes cast stay valid
  // if several first visitors arrive together, only one of them gets to create the house team
  if(!(await store.house())){try{await store.insertTeam(newHouseRow(lg.no,now));}catch(e){if(!(await store.house()))throw e;}}
  return lg;
}
// Match day comes by itself: the first request after the hour plays it, before anything else is done.
// Several match days that nobody opened the game for are played in order, each with the plans as they stood.
async function tick(store,now){
  let lg=await ensureLeague(store,now);
  if(lateSwitchDue(lg)){await lateSwitch(store,now);lg=await store.league();}
  if(legacyDue(lg)){await legacySweep(store,now);lg=await store.league();}
  if(isSeasonal(lg.no)&&lg.match_no===1&&now>=lg.next_match_at-CFG.FIRST_DRAW)await firstDraw(store,lg,now);   // also right before the first match if nobody came by since the draw time
  if(splitDue(lg)){await winterSplit(store,now);lg=await store.league();}
  let n=0;
  while((now>=lg.next_match_at||cupDue(lg,now))&&n++<2){   // at most two match days per request, to stay well inside the server's time limit; the next request carries on
    if(cupDue(lg,now)){if(!(await runCupday(store,now)))break;lg=await store.league();continue;}   // a cup Monday comes before the league match after it
    if(!(await store.lock(now)))break;
    lg=await runMatchday(store,await store.league(),now);
  }
  return lg;
}

// how far the season is, for the moods after a loss: 0 = first third of the regular season, 1 = second third, 2 = last third and play-offs (Winter: matches 1-9, 10-18, 19 on)
function seasonStage(lg,mno){const P=poLen(lg),reg=P?P.reg:leagueLength(lg);return mno>Math.ceil(2*reg/3)?2:mno>Math.ceil(reg/3)?1:0;}

// one match between two teams, with everything it changes in them (until 16 Dec 2026 part of runMatchday; the cup plays through it too).
// C: the match day {lg,cups,pday,playedAt,matches,wishLine,tradeOwn}; with C.cup {k,r,no,at,rule,name} it is a cup match: it counts for
// nothing in the table, the form, the leaders or a team's numbers, everything else is like any match
function playPair(A,B,C){
    const {lg,cups,pday,playedAt,matches,wishLine,tradeOwn,cup}=C,mno=cup?lg.match_no-1:lg.match_no;
    // a play-off game is played under its own rule, drawn at random
    const ps=cups?poSeriesOf(cups,pday,A.id,B.id):null;
    const rule=cup?cup.rule:ps?seriesRule(lg.no,ps.c,ps.s,ps.g):lg.rule;
    if(ps){if(!A.is_house)enforceRule(A.data,rule);if(!B.is_house)enforceRule(B.data,rule);}
    A.data.topS=topScorer(A,lg.no);B.data.topS=topScorer(B,lg.no);
    if(A.is_house)botPrepare(A.data,B.data,rule,B.pub.ls||null);
    if(B.is_house)botPrepare(B.data,A.data,rule,A.pub.ls||null);
    const ordersOf=T=>{const o=T.data.orders||{};return ORDER_KEYS.some(w=>o[w])?{behind:o.behind||null,close:o.close||null,ahead:o.ahead||null}:null;};
    const before={a:{st:[...A.data.starters],ball:A.data.ball,sheet:{...A.data.sheet},orders:ordersOf(A)},b:{st:[...B.data.starters],ball:B.data.ball,sheet:{...B.data.sheet},orders:ordersOf(B)}};
    // trash talk: the last word before tip-off. Each side's line (if any) lands on the other team's players; the sender is banned next match.
    seasonBanGone(A.data,lg.no);seasonBanGone(B.data,lg.no);   // a ban left from League 1 does not reach the Winter League (6 Dec 2026)
    const wasBanned={a:(A.data.ban||0)>0,b:(B.data.ban||0)>0};
    const trash={a:null,b:null};
    for(const [X,Y,k] of [[A,B,'a'],[B,A,'b']]){let t=X.data.trash;X.data.trash=null;
      // a line chosen in the old menu of four (before the Winter release) is matched by its text: "everyone will be watching",
      // "Relax...", "We laughed" are still lines 0, 1, 2; "Our substitutes would beat you" is gone and the line is dropped
      if(t&&t.v!==3){const i=[0,null,1,2][t.i];t=i===null||i===undefined?null:{...t,i};}
      if(!t||t.league!==lg.no||t.match!==(cup?cup.no:lg.match_no)||t.opp!==Y.id||!TRASH[t.i]||X.is_house)continue;
      const heard=(Y.data.heard||{})[X.id]||0;const fx=trashTeam(Y.data,t.i,Y.data.ball,heard);
      Y.data.heard={...(Y.data.heard||{}),[X.id]:heard+1};
      trash[k]={i:t.i,line:TRASH[t.i].txt,by:X.name,to:Y.name,rattled:fx.rattled,fired:fx.fired};}
    delete A.data.head;delete B.data.head;
    for(const X of [A,B])if(X.data.name!==undefined)X.data.name=X.name;   // the reports name the opponent: the team's name of today (17 Dec 2026: two renamed teams still had their old one)
    if(rule==='streak'&&!ps&&!cup)for(const X of [A,B]){const f=X.pub&&X.pub.ld&&X.pub.ld.lg===lg.no?X.pub.ld.f||'':'';if(f.endsWith('W'.repeat(STREAK.wins)))X.data.head=-RULE_FX.head;}   // Hot streak (Harry, 1 Jan 2027): the last three league matches of this league, all won
    if(rule==='underdog'){const pa=pctOf(A),pb=pctOf(B);if(pa<pb)A.data.head=RULE_FX.head;else if(pb<pa)B.data.head=RULE_FX.head;}   // Underdog week: the lower winning percentage starts ahead
    if(ps||cup){A.data.poGame=true;B.data.poGame=true;}   // a play-off game or a cup match, every knockout match (Harry, 21 Dec 2026): big-game players rise
    const r=playMatch(A.data,B.data,rule);delete A.data.head;delete B.data.head;delete A.data.poGame;delete B.data.poGame;
    // the report everybody may read: three strong and three weak points of each side (worked out before moods change)
    const reps=new Map([[A,scoutReport(r.a,r.b,rule)],[B,scoutReport(r.b,r.a,rule)]]);
    const sides=[[A,r.a,r.b,B,before.a,before.b],[B,r.b,r.a,A,before.b,before.a]];
    const rec={league_no:lg.no,match_no:cup?cup.no:lg.match_no,a:A.id,b:B.id,a_name:A.name,b_name:B.name,score_a:r.a.score,score_b:r.b.score,rule,detail:{at:cup?cup.at:lg.next_match_at,lname:leagueName(lg.no,lg.next_match_at)}};
    if(cup)rec.detail.cup={k:cup.k,n:cup.name,...(cup.g===undefined?{}:{g:cup.g})};else
    if(divOn(lg.no)&&divOf(A.is_house?B:A,lg.no))rec.detail.dv=divOf(A.is_house?B:A,lg.no);   // the division the match was played in
    if(ps)rec.detail.po={c:ps.c,s:ps.s,g:ps.g};
    for(const [X,xs,ys,Y,mine,theirs] of sides){
      const won=xs.score>ys.score;
      if(!pday&&!cup){X.pf+=xs.score;X.pa+=ys.score;if(won){X.w++;X.pts+=3;}else X.l++;}   // the table is final after the regular season: play-off games and friendlies do not count in it
      const lines=reportLines(xs,ys,won,rule);
      // in the play-offs: where the series stands after this game, or that it was a friendly
      if(ps){const ser=ps.ser,wid=r.a.score>r.b.score?A.id:B.id,wh=ser.wh+(wid===ser.hi?1:0),wl=ser.wl+(wid===ser.lo?1:0),my=X.id===ser.hi?wh:wl,th=X.id===ser.hi?wl:wh;
        const rd=ps.s==='f'?'final':ps.s[0]==='s'?'semi-final':ps.s[0]==='q'?'quarter-final':'round one';
        lines.unshift(`${cupName(ps.c,lg.no)}, ${rd}, game ${ps.g+1}: series ${my}–${th}.`+(my===2?(ps.s==='f'?(divOfCup(ps.c)>1?' YOU WON '+divName(divOfCup(ps.c)).toUpperCase()+'!':' YOU ARE THE CHAMPIONS!'):' You are through!'):th===2?(ps.s==='f'?' You lost the final.':' You are out.'):''));}
      else if(cup&&cup.g!==undefined){const my=(X===A?cup.wa:cup.wb)+(won?1:0),th=(X===A?cup.wb:cup.wa)+(won?0:1);
        const F=cup.k==='f';lines.unshift(`${cup.name}, ${cupRound(cup.k)}, game ${cup.g+1}: ${my}–${th} in games. `+(my===2?(F?'YOU WON THE CUP!':'You are in the final!'):th===2?(F?'You lost the final.':'You are out.'):my===th?'The next game decides.':my>th?(F?'One more win and the cup is yours.':'One more win and you are in the final.'):'You must win the next game.'));}
      else if(cup)lines.unshift(`${cup.name}, ${cupRound(cup.k)}: `+(won?(cup.k==='f'?'YOU WON THE CUP!':'you are through!'):(cup.k==='f'?'you lost the final.':'you are out.')));
      else if(pday)lines.unshift('A friendly: it does not count in the table.');
      // trash talk, as the manager hears of it (the sender's ban starts now, a ban served this match ends)
      const sent=trash[X===A?'a':'b'],got=trash[X===A?'b':'a'],who=a=>a.length?a.join(', ')+(a.length>1?' were':' was'):'';
      if(got)lines.unshift(`Before the match ${got.by} trash-talked you: "${got.line}" ${got.rattled.length?who(got.rattled)+' rattled. ':''}${got.fired.length?who(got.fired)+' fired up. ':''}${!got.rattled.length&&!got.fired.length?'Nobody cared.':''}`.trim());
      if(sent)lines.unshift(`Your trash talk: "${sent.line}" ${sent.rattled.length?who(sent.rattled)+' rattled. ':''}${sent.fired.length?who(sent.fired)+' fired up. ':''}${!sent.rattled.length&&!sent.fired.length?'Nobody cared. ':''}${CFG.TRASH_BAN||!isSeasonal(lg.no)?'You are banned for the next match: no talks with your players, no half-time talk.':''}`.trim());   // 14 Dec 2026: no ban in a season league, so no word of one
      if(!X.is_house){if(wasBanned[X===A?'a':'b']){X.data.ban=0;X.data.banFor=null;}if(sent&&(CFG.TRASH_BAN||!isSeasonal(lg.no))){X.data.ban=1;X.data.banFor=Y.name;}if(sent&&cup&&cup.g!==undefined)X.data.trashCup=lg.no+':'+cup.k[0];   // a cup series has its own line, one for all its games; the week's stays
        else if(sent)X.data.trashUsed={lg:lg.no,key:ps?'p'+ps.c+ps.s:weekKey(cup?lg.next_match_at:playedAt)};}   // the sender is banned for the next match (Harry, 22 Nov 2026: the ban stays)
      // the half-time as everybody may read it: score, the order that fired (with the player's name), what was left for the other cases
      const leftWords=o=>{if(!o)return null;const a=[orderWords(o,X.data),o.talk?'talk: '+TONE_LABEL[o.talk].toLowerCase():''].filter(Boolean);return a.length?a.join(' + '):null;};
      const half=xs.half?{us:xs.half.us,them:xs.half.them,cond:xs.half.cond,order:xs.half.order,who:xs.half.pid?(byId(X.data,xs.half.pid)||{}).n||null:null,talk:xs.half.talk||null,
        left:mine.orders?1:null}:null;   // 14 Dec 2026: only whether orders were set; until then all three orders went into the public record (a rival could read them)
      let moves=[];
      if(X.is_house)energyAfter(X.data,xs);   // the computer team tires like everyone else
      if(!X.is_house){moves=aftermath(X.data,xs,won,ys.score,seasonStage(lg,mno));weekReset(X.data,false);
        if(cup)for(const p of X.data.players)if(p.enWas!==undefined)p.en=Math.min(energyOf(p),p.enWas);   // an extra match, not an extra day off: nobody comes out of a cup match fresher than a team that had none
        for(const p of X.data.players)if(p.hurt)lines.push(`${p.n} got hurt and limped off in the ${p.hurtWhen}${p.enWas<=2.5?', playing on tired legs':''}: out for ${injDays(p.inj)}.`);
        for(const id of ys.hurt||[]){const q=byId(Y.data,id);if(q)lines.push(`Their ${q.n} limped off injured in the ${ys.st[id].injured}.`);}
        X.data.last={league:lg.no,match:mno,...(cup?{cup:{k:cup.k,r:cup.r,name:cup.name,...(cup.g===undefined?{}:{g:cup.g})},...lastPlace(X.data)}:{}),opp:Y.name,us:xs.score,them:ys.score,won,lines,moves,oppSheet:theirs.sheet,oppKit:kitOf(Y.pub.kit,Y.name),oppHalf:null,half,rule,pros:reps.get(X).pros,cons:reps.get(X).cons,box:boxOf(xs),oppBox:boxOf(ys)};}
      // pub.rep: this team's last match as everybody may see it (shown to its next opponent)
      // pub.sc: this team's league so far in numbers (one small record, updated after each match)
      X.pub={...X.pub,ls:mine.sheet,lw:won,st:mine.st,ball:mine.ball,sc:cup?X.pub.sc:seasonCard(X.pub.sc,lg.no,xs,ys,won),ld:X.is_house||pday>0||cup?X.pub.ld:leadCard(X.pub.ld,lg.no,xs,X.data.players,{won,us:xs.score,them:ys.score,opp:Y.name,m:lg.match_no}),rep:{league:lg.no,match:mno,opp:Y.name,us:xs.score,them:ys.score,rule,pros:reps.get(X).pros,cons:reps.get(X).cons,half,trash:sent?sent.line:null}};
      rec.detail[X===A?'a':'b']={kit:kitOf(X.pub.kit,X.name),sheet:mine.sheet,half,trash:sent?{line:sent.line,rattled:sent.rattled,fired:sent.fired}:null,lines,pros:reps.get(X).pros,cons:reps.get(X).cons,box:boxOf(xs)};
      vsAdd(X,Y,won);   // the record against this opponent, in all leagues (the derbies)
    }
    if(!cup)for(const X of [A,B])if(!X.is_house&&X.data.last&&X.data.last.match===lg.match_no&&X.data.last.league===lg.no){
      const add=[...(wishLine.has(X.id)?[wishLine.get(X.id)]:[]),...(tradeOwn.get(X.id)||[])];if(add.length)X.data.last.lines=[...add,...X.data.last.lines];}
    if(A.is_house&&B.is_house){rec.detail.hh=true;delete rec.detail.a;delete rec.detail.b;}   // two computer teams: kept only so the draw knows who has met whom, shown nowhere
    matches.push(rec);
}
// ───────────────────────── the hall of fame and the derbies (Harry, 22 Dec 2026) ─────────────────────────
// The hall of fame is kept with the league row, in lg.final.fame, and goes on from league to league:
// {leagues:[{no,name,ch:[[team,division (0: before the divisions)]],cup:[winner,loser]|null}], recs:{pts,stops,win,run:{v,team,lg}}}
// `recs`: the best of all leagues, each as the league's own record line (leadCard) with the team and the league's name.
const fameBetter=(a,b)=>!b||a.v[0]>b.v[0];   // level: the older one stays
function fameRecs(old,groups,no,name){const out={...(old||{})};
  for(const g of groups){const L=leadersOf(g.tbl,no);if(!L)continue;for(const k of Object.keys(L.recs)){const x={v:L.recs[k].v,team:L.recs[k].team,lg:name};if(fameBetter(x,out[k]))out[k]=x;}}
  return out;}
// before the first league that ends with it: what is known from the teams' own histories (every title a team keeps)
function fameSeed(teams,before){const by=new Map();
  for(const t of teams)for(const x of (t.data&&t.data.history)||[])if(x.league<before&&wonIt(x,t.name)){const e=by.get(x.league)||{no:x.league,name:x.name||'League '+x.league,ch:[],cup:null};e.ch.push([x.as||t.name,x.div||0]);by.set(x.league,e);}
  return {leagues:[...by.values()].sort((a,b)=>a.no-b.no).map(e=>({...e,ch:e.ch.sort((a,b)=>a[1]-b[1])})),recs:{}};}
const fameCup=c=>{if(!c||!c.win||!c.teams[c.win])return null;const f=c.ties.find(t=>t.k==='f'),o=f&&c.teams[f.a===c.win?f.b:f.a];return [c.teams[c.win].n,o?o.n:null];};
// the hall of fame as the page shows it now: the kept one, the cup of this league once it is won, and this league's records so far
function fameView(lg,groups){const F=lg.final||{},kept=F.fame||{leagues:F.champion?[{no:F.no,name:F.name,ch:[[F.champion,0]],cup:null}]:[],recs:{}};
  const c=cupState(lg),cw=fameCup(c),name=leagueName(lg.no,lg.next_match_at);
  return {leagues:[...kept.leagues,...(cw?[{no:lg.no,name,ch:[],cup:cw,now:true}]:[])],recs:fameRecs(kept.recs,groups,lg.no,name)};}
// the record of a team against every other team it has met, in all leagues: data.vs {opponent id:[won,lost]}. Filled once from the
// kept matches and score lines (the same ones the head-to-head reads), then every match adds to it. pub.dby: the derbies among them
const derbyIs=v=>!!v&&v[0]+v[1]>=CFG.DERBY_MIN&&Math.abs(v[0]-v[1])<=CFG.DERBY_GAP;
const derbyPub=t=>{const d=Object.entries(t.data.vs||{}).filter(([,v])=>derbyIs(v)).map(([id,v])=>[id,v[0],v[1]]);t.pub={...t.pub,dby:d.length?d.slice(0,60):undefined};};
function vsAdd(X,Y,won){if(X.is_house||Y.is_house||!X.data.vs)return;const v=X.data.vs[Y.id]||[0,0];X.data.vs={...X.data.vs,[Y.id]:[v[0]+(won?1:0),v[1]+(won?0:1)]};derbyPub(X);}
async function vsFill(store,teams){const need=teams.filter(t=>!t.is_house&&!t.data.vs);if(!need.length||!store.teamScores)return;
  for(let i=0;i<need.length;i+=8)await Promise.all(need.slice(i,i+8).map(async t=>{let ms;try{ms=await store.teamScores(t.id);}catch(e){return;}   // not read: tried again at the next match
    const vs={};for(const m of ms||[]){if(m.score_a===m.score_b)continue;const mine=m.a===t.id,o=mine?m.b:m.a,won=mine?m.score_a>m.score_b:m.score_b>m.score_a;if(!o)continue;const v=vs[o]||(vs[o]=[0,0]);v[won?0:1]++;}
    t.data.vs=vs;derbyPub(t);}));}
// the derbies among the teams of a league, once each: {a,b (ids),an,bn (names),w,l (a's wins and losses against b)}
function derbiesOf(rows){const by=new Map(rows.map(t=>[String(t.id),t])),out=[];
  for(const t of rows)for(const [id,w,l] of (t.pub&&t.pub.dby)||[]){const o=by.get(String(id));if(o&&!o.is_house&&!t.is_house&&String(t.id)<String(id))out.push({a:t.id,b:o.id,an:t.name,bn:o.name,w,l});}
  return out;}
// ───────────────────────── the cup (Harry, 16 Dec 2026) ─────────────────────────
// The state of the cup is kept with the league row, in lg.final.cup (saved in one go with the match days; no new table):
// {lg, name, n (16 or 8), r (the cup day to play next, from 0), at:[a time for each cup day: one for the last 16 and for the quarter-finals, three each for the semi-finals and the final], teams:{id:{n,k,d,p}}, ties:[{k,r,a,b,sa,sb,w,wo}], win}
// One match a round; the final is first to two wins: at has three times for it, r goes on counting its games, its sa and sb are the wins, g its games [{sa,sb,rule}]
// After the league has ended it stays there until the next cup is drawn, so the last bracket can still be read.
const CUP_NO=900;   // cup matches are kept with the league's matches as match 901, 902... so no league count sees them (the readers stop at CUP_NO)
const cupOn=lg=>CFG.CUP_FROM>0&&lg.no>=CFG.CUP_FROM&&!!poLen(lg);
const cupState=lg=>{const c=lg.final&&lg.final.cup;return c&&c.lg===lg.no?c:null;};
const cupNextAt=lg=>{const c=cupState(lg);return c&&c.r<c.at.length?c.at[c.r]:null;};
const cupToday=lg=>{const at=cupNextAt(lg);return at!==null&&at<lg.next_match_at;};   // the next thing to be played is a cup day
const cupDue=(lg,now)=>cupToday(lg)&&now>=cupNextAt(lg);
const cupLast=c=>Math.max(...c.ties.map(t=>t.r));                     // the round of the final
// the final four are series (Harry, 22 Dec 2026): `one` rounds of one match, then the semi-finals and the final with three Mondays each.
// Read from the days themselves, so a cup drawn in the earlier form (only the final a series) plays on as it was drawn
const cupOne=c=>{const R=cupLast(c)+1;return R-(c.at.length-R)/2;};
const cupDayR=(c,day)=>{const o=cupOne(c);return day<o?day:Math.min(cupLast(c),o+Math.floor((day-o)/3));};   // the round of a cup day
const cupFirstDay=(c,r)=>{const o=cupOne(c);return r<o?r:o+3*(r-o);};                                       // the first day of a round
const cupTieR=c=>cupDayR(c,c.r);                                       // the round being played: r counts the cup's days, the games of a series too
const cupRound=k=>k==='f'?'final':k[0]==='s'?'semi-final':k[0]==='q'?'quarter-final':'last 16';
const cupTitle=(no,at)=>leagueName(no,at).replace(' League',' Cup');
const lastPlace=d=>{const l=d.last||{};return {place:l.place,of:l.of,div:l.div};};   // the place in the table does not change with a cup match
// The cup days, from the league's first match `at`: Mondays, counted from the first Monday after that match (Harry, 21 Dec 2026: the cup
// starts with the league). The last 16 is on Monday 1 and the quarter-finals on Monday 3, one match each. The semi-finals, first to two
// wins, are on Mondays 4 and 5 and, at 1-1, 6; the final on Mondays 7 and 8 and, at 1-1, 9, so it is over a full week before the
// play-offs. Eight teams start with the quarter-finals. Null if it would not end before the play-offs.
function cupDays(lg,at,rounds){const P=poLen(lg);if(!P)return null;
  let m=at;do{m+=DAY_MS;}while(new Date(m).getUTCDay()!==1);
  const M=i=>m+7*(i-1)*DAY_MS,days=[];
  if(rounds>3)days.push(M(1));
  days.push(M(3),M(4),M(5),M(6),M(7),M(8),M(9));
  let e=at;for(let k=1;k<=P.reg;k++)e=nextMatchTime(e,lg.no);   // the first play-off match
  return days[days.length-1]<e?days:null;}
// eight of Division 1 and eight of Division 2 from two lists in table order. If one is short the other fills its places; with
// fewer than sixteen in all it is a cup of eight, with fewer than eight there is none
function cupPick(A,B){
  for(const n of [16,8]){let b=Math.min(n/2,B.length);const a=Math.min(n-b,A.length);b=Math.min(n-a,B.length);if(a+b===n)return {n,a:A.slice(0,a),b:B.slice(0,b)};}
  return null;}
// who enters (Harry and his friends, 21 Dec 2026): the first eight of Division 1 and of Division 2 of the league BEFORE, by its final
// (regular-season) table: the teams that played its play-offs. Only teams that have entered this league count (`rows`, by id): a place
// left free goes to the next team in the same division's table. Never a computer team, never a team without a place in that table
function cupEntrants(lg,rows){const f=lg.final;if(!f||f.no!==lg.no-1||!Array.isArray(f.table))return null;
  const of=d=>f.table.filter(t=>(t.dv||1)===d).map((t,i)=>({id:t.id,d,p:i+1})).filter(x=>rows.has(x.id)&&!rows.get(x.id).is_house).map(x=>{const t=rows.get(x.id);return {...x,n:t.name,k:kitPub(t)};});
  return cupPick(of(1),of(2));}
// during a league: who would play the NEXT league's cup if the regular season ended now (the first eight of each division's table)
function cupCourse(groups){const of=k=>{const g=groups[k];return g?g.tbl.filter(t=>!t.is_house).map((t,i)=>({id:t.id,n:t.name,k:kitPub(t),d:g.d,p:i+1})):[];},A=of(0),B=of(1);
  return {a:A.slice(0,8),b:B.slice(0,8)};}
const shuffled=a=>{const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;};
// the draw, made with the league's first week: Division 1 against Division 2 by luck, and the whole road to the final with it
function cupDraw(lg,rows,at){
  const e=cupEntrants(lg,rows);if(!e)return null;const rounds=e.n===16?4:3,days=cupDays(lg,at,rounds);if(!days)return null;
  const A=shuffled(e.a),B=shuffled(e.b),pairs=[];while(A.length&&B.length)pairs.push([A.pop(),B.pop()]);const rest=[...A,...B];while(rest.length>1)pairs.push([rest.pop(),rest.pop()]);
  const ties=[];for(let r=0,n=e.n/2;r<rounds;r++,n/=2)for(let j=0;j<n;j++)ties.push({k:n===1?'f':({8:'a',4:'q',2:'s'})[n]+(j+1),r,a:null,b:null});
  shuffled(pairs).forEach(([x,y],j)=>{ties[j].a=x.id;ties[j].b=y.id;});
  const teams={};for(const x of [...e.a,...e.b])teams[x.id]={n:x.n,k:x.k,d:x.d,p:x.p};
  return {lg:lg.no,name:cupTitle(lg.no,at),n:e.n,r:0,at:days,teams,ties,win:null};}
// a team's line in "cups so far" (Harry, 16 Dec 2026): how far it got in cup `c`, once it is out or has won; null while it is still in it
function cupLine(c,id){if(!c||!c.teams||!c.teams[id])return null;const my=c.ties.filter(t=>t.a===id||t.b===id),l=my[my.length-1];if(!l||l.w===undefined)return null;
  const won=l.w===id;if(won&&l.k!=='f')return null;const o=c.teams[l.a===id?l.b:l.a],a=l.a===id;
  return {league:c.lg,name:c.name,n:c.n,k:l.k,won,opp:o?o.n:null,...(l.g?{bo:3}:{}),...(l.wo?{wo:true}:{us:a?l.sa:l.sb,them:a?l.sb:l.sa})};}
const cupLogAdd=(t,c)=>{const x=cupLine(c,t.id);if(x)t.data.cupLog=[...(t.data.cupLog||[]).filter(y=>y.league!==x.league),x].slice(-40);};
// what the page shows: the kept lines, and the last cup's if it was played before they were kept
function cupLog(d,id,lg){const l=d.cupLog||[],x=cupLine(lg.final&&lg.final.cup,id);return x&&!l.some(y=>y.league===x.league)?[...l,x]:l;}
// a semi-final or the final is a series: which game this is and the wins so far (a: the team whose wins `wa` are). Nothing for the other rounds
const cupGame=(c,t)=>t.r>=cupOne(c)?{g:(t.g||[]).length,wa:t.sa||0,wb:t.sb||0,a:t.a}:{};
// this team's cup match, if the next match day is a cup Monday, its tie is not decided and both teams are still in the league
async function cupNow(store,lg,row){
  if(!cupToday(lg)||row.league_no!==lg.no)return null;const c=cupState(lg),t=c.ties.find(t=>t.r===cupTieR(c)&&t.w===undefined&&(t.a===row.id||t.b===row.id));
  if(!t||!t.a||!t.b)return null;const o=await store.teamById(t.a===row.id?t.b:t.a);if(!o||o.league_no!==lg.no)return null;
  const g=cupGame(c,t);return {k:t.k,r:c.r,...g,no:CUP_NO+c.r+1,at:c.at[c.r],name:c.name,opp:o,rule:cupRule(lg.no,t.k,t.r,g.g||0)};}
// a cup Monday. The league stands still: no table, vote, rest day, wish or trade is touched, only the teams that play are saved
async function runCupday(store,now){
  if(!store.lockFree||!(await store.lockFree(now)))return false;
  const lg=await store.league();
  if(!cupDue(lg,now)){await store.commit({league:lg,teams:[],matches:[],reset:false});return true;}   // another request has played it meanwhile: only the lock is given back
  TRAITS_LIVE=CFG.TRAITS_FROM>0&&lg.no>=CFG.TRAITS_FROM;
  const c=cupState(lg),day=c.r,r=cupTieR(c),at=c.at[day],no=CUP_NO+day+1,played=[],matches=[];   // day: the cup's Monday; r: the round
  for(const t of c.ties.filter(t=>t.r===r&&t.w===undefined)){
    const get=async id=>{const x=id?await store.teamById(id):null;return x&&x.league_no===lg.no?x:null;},A=await get(t.a),B=await get(t.b);
    if(A&&B){await vsFill(store,[A,B]);const gm=cupGame(c,t),job={k:t.k,r:day,...gm,no,at,name:c.name,rule:cupRule(lg.no,t.k,r,gm.g||0)};
      playPair(A,B,{lg,cups:null,pday:0,playedAt:at,matches,wishLine:new Map(),tradeOwn:new Map(),cup:job});
      const m=matches[matches.length-1];played.push(A,B);
      if(gm.g===undefined){t.sa=m.score_a;t.sb=m.score_b;t.rule=m.rule;t.w=m.score_a>m.score_b?A.id:B.id;}
      else{t.g=[...(t.g||[]),{sa:m.score_a,sb:m.score_b,rule:m.rule}];t.sa=t.g.filter(x=>x.sa>x.sb).length;t.sb=t.g.length-t.sa;if(Math.max(t.sa,t.sb)>=2)t.w=t.sa>t.sb?A.id:B.id;}
      if(t.k==='f'&&t.w!==undefined){const W=t.w===A.id?A:B;W.data.cupsWon=[...(W.data.cupsWon||[]),{league:lg.no,name:c.name}].slice(-40);}}
    else{const W=A||B;t.w=W?W.id:null;t.wo=true;   // the other manager has left the league: through without a match (a cup won like that is won too)
      if(W&&t.k==='f'){W.data.cupsWon=[...(W.data.cupsWon||[]),{league:lg.no,name:c.name}].slice(-40);played.push(W);}}}
  for(const t of played)cupLogAdd(t,c);
  const now2=c.ties.filter(t=>t.r===r),next=c.ties.filter(t=>t.r===r+1),over=now2.every(t=>t.w!==undefined);
  if(over){next.forEach((t,j)=>{t.a=now2[2*j].w||null;t.b=now2[2*j+1].w||null;});if(!next.length)c.win=now2[0].w||null;}
  c.r=!over?day+1:next.length?cupFirstDay(c,r+1):c.at.length;   // a round of series won in two games each leaves its third Monday free
  lg.final={...lg.final,cup:c};lg.busy_until=null;
  for(const t of played)starPub(t);
  await store.commit({league:lg,teams:played,matches,reset:false});
  await notifyResults(store,played,lg.no,lg.match_no-1);
  return true;}
// the cup as the page shows it: the bracket once it is drawn; before the draw its days and who is in it as things stand; and in the
// league before the first cup, who is on course for it. `course`: the first eight of each division now, who would play the next cup
function cupView(lg,groups){
  if(!(CFG.CUP_FROM>0&&poLen(lg)))return null;
  const rows=new Map(groups.flatMap(g=>g.tbl).map(t=>[t.id,t])),course=cupCourse(groups),nextName=cupTitle(lg.no+1,firstMatchTime(lg.next_match_at,lg.no+1));
  if(!cupOn(lg))return lg.no+1>=CFG.CUP_FROM?{name:nextName,state:null,ahead:true,course}:null;
  const c=cupState(lg),old=!c&&lg.final&&lg.final.cup||null,name=c?c.name:cupTitle(lg.no,lg.next_match_at);
  if(c)return {name,state:{...c,gone:Object.keys(c.teams).filter(x=>!rows.has(x))},today:cupToday(lg),course,nextName};
  const drawn=lg.match_no>1||[...rows.values()].some(t=>t.pub&&t.pub.fx&&t.pub.fx.lg===lg.no),e=drawn?null:cupEntrants(lg,rows),days=drawn?null:cupDays(lg,lg.next_match_at,e&&e.n===8?3:4);
  return {name,state:null,drawn,days,now:e,old,course,nextName};}
async function runMatchday(store,lg,now){
  TRAITS_LIVE=CFG.TRAITS_FROM>0&&lg.no>=CFG.TRAITS_FROM;   // springs and the lockdown defender count from their league on
  const rows=await store.teamsInPlay();          // every team that has an opponent, and the house team
  const map=new Map(rows.map(r=>[r.id,r]));
  const houses=rows.filter(r=>r.is_house),house=houseFor(houses,1)||houses[0];   // the computer teams of every division (9 Dec 2026)
  const dOf=t=>divOf(t,lg.no)||1;
  const rule=lg.rule,matches=[],done=new Set(),playedLeague=lg.no,playedMatch=lg.match_no,playedAt=lg.next_match_at;
  // play-offs: the series as they stand before today; teams resting today are not in play but are saved (their players rest)
  const P=poLen(lg),pday=poDay(P,lg.match_no),seedDay=!!P&&lg.match_no===P.reg;
  const poRes=pday>0||seedDay?await store.leagueResults(lg.no):[];let cups=null;
  if(pday>0){for(const t of await store.allTeams())if(t.league_no===lg.no&&!map.has(t.id)){rows.push(t);map.set(t.id,t);t._rest=true;}
    cups=poState(rows.filter(r=>!r.is_house),poRes,lg.no);}
  // the pairings first: a broken one (the opponent was deleted or re-paired in the week) does not cost a match any more:
  // orphans play each other, the last orphan plays the computer team if it is free (13 Nov 2026: Sisa sat out a match
  // after a deleted team's pairing had pointed at them)
  const pairs=[],orphans=[];
  // a team in the league without an opponent is not among the teams in play: it is fetched, so nobody ever drops out of a league unseen
  if(isSeasonal(lg.no)&&!pday){const low=Math.max(0,...rows.filter(r=>!r.is_house).map(t=>divOf(t,lg.no)));
    for(const r of await store.tableRows(lg.no))if(!map.has(r.id)){const t=await store.teamById(r.id);if(!t||t.league_no!==lg.no)continue;
      if(low&&!divOf(t,lg.no))t.pub={...t.pub,dv:{lg:lg.no,d:low}};
      rows.push(t);map.set(t.id,t);orphans.push(t);}}
  for(const A of rows){
    if(done.has(A.id)||!A.next_opp)continue;
    const B=map.get(A.next_opp);
    if(!B||B.next_opp!==A.id||done.has(B.id)){A.next_opp=null;if(!A.is_house)orphans.push(A);continue;}
    done.add(A.id);done.add(B.id);pairs.push([A,B]);
  }
  for(const d of [...new Set(orphans.map(dOf))]){const os=orphans.filter(t=>dOf(t)===d),hd=housesIn(houses,d).find(h=>!done.has(h.id));   // within their division
    while(os.length>=2){const A=os.shift(),B=os.shift();done.add(A.id);done.add(B.id);pairs.push([A,B]);}
    if(os.length&&hd){const A=os.shift();done.add(A.id);done.add(hd.id);pairs.push([A,hd]);}}
  // trades accepted since the last match day go through now, before the matches (Harry, 15 Dec 2026)
  const tradeNews=[],tradeOwn=new Map();const own=(t,l)=>{if(!tradeOwn.has(t.id))tradeOwn.set(t.id,[]);tradeOwn.get(t.id).push(l);};
  if(tradeOn(lg))for(const B of rows.filter(r=>!r.is_house)){const y=B.pub&&B.pub.trYes;if(!y)continue;const p={...B.pub};delete p.trYes;B.pub=p;
    if(y.lg!==lg.no)continue;const A=map.get(y.from),t=A&&A.pub.tro;
    if(!A||!t||t.at!==y.at||t.to!==B.id){own(B,'The trade you accepted fell through: the other team took the offer back or left.');continue;}
    const e=tradeBlock(A,B,t.give,t.get,lg);const q={...A.pub};delete q.tro;A.pub=q;
    if(e){for(const X of [A,B])own(X,`Your trade with ${X===A?B.name:A.name} fell through: ${e}`);continue;}
    const r=doTrade(A,B,t.give,t.get,lg);tradeNews.push(`${A.name} traded ${r.g} to ${B.name} for ${r.h}.`);}
  // a wish for this match: granted or not, as the manager has set things now; his mood or trust moves before tip-off
  const wishLine=new Map();
  if(wishOn(lg))for(const T of rows.filter(r=>!r.is_house&&done.has(r.id))){const w=T.data.wish;if(!w)continue;
    if(w.lg!==lg.no){delete T.data.wish;continue;}if(lg.match_no<w.m)continue;delete T.data.wish;
    const p=byId(T.data,w.pid);if(!p)continue;
    if(p.inj>0){wishLine.set(T.id,`${p.n} is injured, so his wish (${WISHES[w.k]}) is forgotten.`);continue;}
    if(wishGranted(T.data,w)){p.trust=clamp((p.trust||0)+1,-2,2);wishLine.set(T.id,`${p.n} asked for ${WISHES[w.k]} and you listened: he trusts you more.`);}
    else{p.mood=wishMood(p);p.trust=clamp((p.trust||0)-1,-2,2);wishLine.set(T.id,`${p.n} asked for ${WISHES[w.k]} and you did not listen: he is ${p.mood==='angry'?'fuming':p.mood==='nervous'?'anxious':'sulking'} and trusts you less.`);}}   // 21 Dec 2026 (Harry): an ignored wish costs a step of trust too, the mirror of a granted one
  await vsFill(store,pairs.flat());   // once for a team: its record against every opponent so far
  for(const [A,B] of pairs)playPair(A,B,{lg,cups,pday,playedAt,matches,wishLine,tradeOwn});
  // a rest day: a bye, or a series already decided this week; the players get back what a match off gives
  for(const t of rows)if(t._rest){delete t._rest;for(const p of t.data.players){p.en=clamp(energyOf(p)+(ENERGY.REST+ENERGY.NIGHT)*ageRec(p),1,4);delete p.hurt;delete p.hurtWhen;if(p.inj>0){p.inj--;if(!p.inj){delete p.inj;p.en=Math.min(energyOf(p),INJ.back);}}}{const room=t.data.room;weekReset(t.data,false);t.data.room=room;}t.data.rested={league:lg.no,match:lg.match_no};}   // the team talk waits for the next match (14 Dec 2026: a rest day wiped it)
  const poAfter=()=>poState(rows.filter(r=>!r.is_house),[...poRes,...matches.map(m=>({match_no:m.match_no,a:m.a,b:m.b,score_a:m.score_a,score_b:m.score_b,rule:m.rule,po:m.detail.po||null}))],lg.no);
  const humans=rows.filter(r=>!r.is_house);
  // the vote: managers chose the rule for the match after the one just played
  const tally=lg.vote_opts.map(()=>0);
  for(const t of humans){if(Number.isInteger(t.data.vote)&&t.data.vote>=0&&t.data.vote<tally.length)tally[t.data.vote]++;t.data.vote=null;}
  const best=Math.max(...tally);const winners=tally.map((v,i)=>v===best?i:-1).filter(i=>i>=0);
  let newRule=lg.vote_opts[pick(winners)];if(!RULES.some(r=>r.k===newRule))newRule=pickRule();   // a rule taken out of the draw (26 Nov 2026) is never played again, even if it was voted before
  // the table as it stands now (teams not in play this time keep their points)
  // with divisions: one table per division, places counted inside it
  const tblRows=(await store.tableRows(lg.no)).map(t=>map.has(t.id)?map.get(t.id):t);
  // teams level on PCT: their winning percentage among themselves, worked out now and kept for the table until the next match day (27 Dec 2026)
  if(isSeasonal(lg.no)&&!(pday>0)){let res=null;try{res=[...(poRes.length?poRes:await store.leagueResults(lg.no)).filter(m=>!m.po&&m.match_no!==playedMatch),...matches.filter(m=>!m.detail.po).map(m=>({a:m.a,b:m.b,score_a:m.score_a,score_b:m.score_b}))];}catch(e){res=null;}   // not read: the marks stay as they were
    if(res){const regN=(poLen(lg)||{reg:leagueLength(lg)}).reg;
      for(const g of divGroups(lg.no,tblRows)){const mk=tieMarks(g.rows,regN,res);
        for(const t of g.rows){const p=mk.get(t.id),old=t.pub&&t.pub.hh;if(p!==undefined)t.pub={...t.pub,hh:{lg:lg.no,p:Math.round(p*1000)/1000}};else if(old){const q={...t.pub};delete q.hh;t.pub=q;}}}}}
  const groups=divGroups(lg.no,tblRows).map(g=>({d:g.d,tbl:tableOf(lg,g.rows)}));
  const tbl=groups.flatMap(g=>g.tbl),gOf=id=>groups.find(g=>g.tbl.some(t=>t.id===id))||null;
  const placeOf=id=>{const g=gOf(id);return g?g.tbl.findIndex(t=>t.id===id)+1:0;},sizeOf=id=>{const g=gOf(id);return g?g.tbl.length:0;};
  const divsNow=divOn(lg.no)&&groups.some(g=>g.tbl.some(t=>divOf(t,lg.no)));   // the divisions are drawn
  for(const t of humans){const mine=t.data.last&&t.data.last.match===lg.match_no&&t.data.last.league===lg.no;
    if(mine&&tradeNews.length&&t.league_no===lg.no)t.data.last.lines=[...t.data.last.lines,'Trades: '+tradeNews.join(' ')];
    if(t.pub&&(t.pub.tro||t.pub.trNo)&&!midOpen(t.data,{...lg,match_no:lg.match_no+1})){const p={...t.pub};delete p.tro;delete p.trNo;delete p.trYes;t.pub=p;}   // the window has closed
    const endM=P?P.len:leagueLength(lg);
    if(wishOn(lg)&&mine&&!t.data.wish&&lg.match_no<endM&&R()<CFG.WISH_P){const w=makeWish(t.data);if(w)t.data.wish={...w,lg:lg.no,m:lg.match_no+1};}}
  for(const t of humans)if(t.data.last&&t.data.last.match===lg.match_no&&t.data.last.league===lg.no){t.data.last.place=placeOf(t.id);t.data.last.of=sizeOf(t.id);if(divsNow)t.data.last.div=dOf(t);}
  // the regular season is over: the seeds, from the final order with head-to-head for teams level on points
  if(seedDay)for(const g of groups){const today=matches.map(m=>({a:m.a,b:m.b,score_a:m.score_a,score_b:m.score_b}));   // every division its own play-offs
    const inLg=g.tbl.filter(t=>map.has(t.id)&&!map.get(t.id).is_house).map(t=>map.get(t.id));
    for(const x of poSeeds(poOrder(inLg,[...poRes,...today],poLen(lg).reg),divsNow?cupOf(g.d):'t')){const t=map.get(x.id),po={league:lg.no,cup:x.cup,seed:x.seed,pos:x.pos};t.data.po=po;t.pub={...t.pub,po};
      if(t.data.last&&t.data.last.league===lg.no&&t.data.last.match===lg.match_no){t.data.last.po=po;
        const nth=n=>n+(n%10===1&&n%100!==11?'st':n%10===2&&n%100!==12?'nd':n%10===3&&n%100!==13?'rd':'th');
        t.data.last.lines.unshift(`The regular season is over: you finished ${nth(x.pos)} of ${inLg.length}${divsNow?' in '+divName(g.d):''}. `+(x.cup?`You are the ${nth(x.seed)} seed in the play-offs`+(x.seed<=2&&inLg.length>=6&&inLg.length<8?', with a bye in week one.':x.seed<=2&&inLg.length>=8?': you meet the '+nth(9-x.seed)+' seed.':'.')+' The brackets are on the Table tab.':'You have no more matches this league: your players rest until the next one. The brackets are on the Table tab.'));}}}
  let reset=false;
  if(isLastMatch(lg.no,lg.match_no,lg.next_match_at)){
    const endedName=leagueName(lg.no,lg.next_match_at),nextName=leagueName(lg.no+1,firstMatchTime(lg.next_match_at,lg.no+1));
    // the league is over: remember how it ended, hand out free agents, start again from zero
    // with play-offs the champion is the winner of the title final (the top of the table if it could not be decided); the final table is the regular season's, head-to-head included
    for(const g of groups)g.cnt=poDay(P,lg.match_no)>0&&!g.tbl.some(t=>poOf(t,lg.no))?0:inSeason(lg,g.tbl);
    if(P)for(const g of groups)g.tbl.sort((a,b)=>((poOf(a,lg.no)||{}).pos||999)-((poOf(b,lg.no)||{}).pos||999));
    const fin=P?poAfter():null,fw=c=>fin&&fin[c]&&fin[c].series.f?fin[c].series.f.win:null;
    const nameOf=id=>{const t=map.get(id)||tbl.find(x=>x.id===id);return t?t.name:'';};
    // every division has its champion (the winner of its play-off final); Division 1's is the champion of 3nD (Harry, 9 Dec 2026)
    for(const g of groups){g.champId=fw(divsNow?cupOf(g.d):'t')||(g.tbl[0]?g.tbl[0].id:null);g.champ=g.champId?nameOf(g.champId):'';g.top=g.tbl[0]?g.tbl[0].name:'';}
    const g1=groups[0],champId=g1.champId,champ=g1.champ,top=g1.top;
    // promotion and relegation: the first DIV_MOVE of a division go up, the last DIV_MOVE go down (fewer in a very small division)
    const sw=k=>k>=0&&k<groups.length-1?movesBetween(groups[k].cnt,groups[k+1].cnt):0;
    // up: the final four of a lower division's play-offs (14 Dec 2026); down: the last of the regular-season table, the final four left out
    const ups=groups.map((g,k)=>k>0?upFinal(fin&&fin[divsNow?cupOf(g.d):'t'],g.tbl,sw(k-1)):[]);
    const downs=downsFor(lg.no,groups.map(g=>g.cnt));
    const moveOf=id=>{if(!divsNow)return null;const k=groups.findIndex(g=>g.tbl.some(t=>t.id===id));if(k<0)return null;if(ups[k].includes(id))return 'up';
      const rest=groups[k].tbl.filter(t=>!ups[k].includes(t.id)),j=rest.findIndex(t=>t.id===id);return downs[k]&&j>=rest.length-downs[k]?'down':null;};
    // managers who played part of this league and then went away get their place recorded too
    const all=(await store.allTeams()).map(t=>map.get(t.id)||t);
    const away=all.filter(t=>!map.has(t.id)&&t.league_no===lg.no&&t.w+t.l>0);
    for(const t of away){rows.push(t);map.set(t.id,t);}
    const redraft=CFG.REDRAFT_AFTER.includes(lg.no);
    // the birthday: when an Autumn League ends (the next is a Winter League) every player turns a year older, and from 29 on
    // may lose a little speed (age, 23 Nov 2026; players born for the first Winter League are not a year older at its start)
    // From the Spring League (retirement, 9 Dec 2026) the birthday comes at the end of every league, and a player of 33 or more may then
    // announce that the next league is his last (never a computer team's player; a player already leaving has no more birthdays)
    // Every team is changed at a league's end, also one that sat this league out (birthdays, announcements, the traits), so all
    // are saved with the rows, as the fresh draft does (9 Dec 2026: the Spring study found a team that sat a league out kept its
    // old ages; manager actions wait while a match day is played, so nothing of theirs is overwritten)
    if(!redraft)for(const t of all)if(!map.has(t.id)){rows.push(t);map.set(t.id,t);}
    // the new hidden traits: every player made before them gets his one chance when the league before TRAITS_FROM ends
    if(CFG.TRAITS_FROM>0&&lg.no+1>=CFG.TRAITS_FROM)for(const t of new Set([...all,...rows])){const d=t.data||{};
      for(const p of [...(d.players||[]),...(d.agents||[]),...((d.mid&&d.mid.agents)||[]),...((d.redraft&&d.redraft.pool)||[])])newTraits(p);}
    if(retireOn(lg.no+1)&&!redraft){
      for(const t of new Set([...all,...rows]))for(const p of ((t.data&&t.data.players)||[])){if(p.lastLg)continue;birthday(p);
        if(!t.is_house&&p.age&&R()<retireOdds(p.age))p.lastLg=lg.no+1;}}
    else if(isSeasonal(lg.no)&&seasonOf(nextMatchTime(lg.next_match_at,lg.no+1)).i===0&&!redraft){
      for(const t of new Set([...all,...rows]))for(const p of ((t.data&&t.data.players)||[]))birthday(p);}
    const taken=await takenNames(store,true);const fresh=(n,avoid)=>{const ps=n===14?fairPool([...taken,...(avoid||[])],CAP):newPlayers(n,[...taken,...(avoid||[])]);for(const p of ps)taken.add(p.n);return ps;};   // new players never repeat a name in the league; a pool of fourteen is always draftable under the cap
    // the ladder for the next league's divisions (from the end of the Winter League on: Winter is the qualifier). A team whose
    // manager has not been seen for DIV_IDLE_DAYS goes after everyone, with the newcomers.
    const ladder=divOn(lg.no+1)?new Map(ladderOf(groups.map(g=>g.tbl),groups.map(g=>g.cnt),divsNow?ups:null,divsNow?downs:null).map((id,i)=>[id,i])):null;
    const idleBefore=now-CFG.DIV_IDLE_DAYS*DAY_MS-(P?Math.ceil(CFG.PO_DAYS/3)*7*DAY_MS:0);   // the play-off weeks do not count
    for(const t of [...humans,...away]){
      const place=placeOf(t.id),g=gOf(t.id)||g1,of=g.tbl.length,dv=divsNow?g.d:null;
      const title=P?(t.id===champId?'champion':dv>1&&t.id===g.champId?'division':null):null;   // 'division': won a division below the first
      const move=moveOf(t.id);
      t.data.final={league:lg.no,name:endedName,next:nextName,place,of,champion:g.champ,top:g.top,title,seen:false,...(dv?{div:dv,move,champ1:champ}:{})};
      t.data.played=(t.data.played||0)+1;if(t.id===champId)t.data.won=(t.data.won||0)+1;
      t.data.history=[...(t.data.history||[]),{league:lg.no,name:endedName,as:t.name,place,of,w:t.w,l:t.l,pts:t.pts,champion:g.champ,title,ended:now,...(dv?{div:dv}:{})}].slice(-80);
      // the budget for the next league: the division this team will play in by this table (Winter: everyone $125M)
      if(divOn(lg.no+1)&&CFG.DIV_CAPS){const nd=dv&&movesOn(lg.no)&&groups.length>1?Math.max(1,dv+(move==='up'?-1:move==='down'?1:0)):capsOn(lg.no+1)?divOfPlace(place+groups.slice(0,groups.indexOf(g)).reduce((a,x)=>a+x.tbl.length,0),lg.no+1):1;t.data.capBase=divCap(nd);}else t.data.capBase=undefined;
      if(ladder&&ladder.has(t.id)){const idle=t.last_seen<idleBefore;t.data.ladder={lg:lg.no+1,pos:ladder.get(t.id)+(idle?100000:0)};if(idle)t.data.final.idle=true;}   // idle: told on the screen after the league
      t.data.agents=redraft?[]:fresh(7);
      for(const p of t.data.players){delete p.inj;delete p.hurt;delete p.injN;p.en=4;delete p.enWas;}   // the break between leagues heals everyone, restores every player's energy (Harry, 26 Nov 2026) and starts the count of injuries again
    }
    // before the first divisions: a team that was not in this league starts with the new ones, in the lowest division, so it has that budget too
    if(capsOn(lg.no+1)&&lg.no+1===CFG.CAPS_FROM&&humans.length)for(const t of all)if(t.league_no!==lg.no&&!t.is_house)t.data.capBase=divCap(divSizes(humans.length+away.length,lg.no+1).length);
    // A fresh draft: every team (also one that never played in this league) picks seven new players from fourteen on
    // its way into the next league. The old squad stays until then; the computer team simply gets new players.
    if(redraft)for(const t of [...all,...rows.filter(t=>t.is_house)]){   // `all` is every manager's team; the computer team is among the rows in play
      if(t.is_house){const pool=fresh(14);t.data.players=capSeven(pool,CAP)||pool.slice(0,7);firstLineup(t.data);t.data.orders=null;continue;}
      if(!map.has(t.id)){rows.push(t);map.set(t.id,t);}
      t.data.redraft={after:lg.no,pool:fresh(14)};
    }
    // the wage cap: no extra between leagues (Harry, 14 Dec 2026): the $8M for the lower half is for the mid-season window only
    for(const t of [...humans,...away])delete t.data.capBonus;
    // budgets by division: a team that will be over its cap must be able to fit with FIT_SWAPS changes, so its free agents are
    // drawn again (up to 40 times) until its dearest players for the cheapest of them save enough
    // Retirement too: a team whose player retires now must be able to replace him (and fit), so the same redraw applies
    if(!redraft)for(const t of [...humans,...away]){const d=t.data,gone=leavingOf(d,lg.no+1),cap=capOf(d,true);
      if(!gone.length&&!(CFG.DIV_CAPS&&divOn(lg.no+1)&&squadValue(d.players)>cap))continue;
      for(let k=0;k<40&&!canFit(d.players,gone,d.agents,cap,Math.max(CFG.MAX_SWAPS,CFG.DIV_CAPS&&divOn(lg.no+1)?CFG.FIT_SWAPS:0));k++)d.agents=fresh(7);}
    // the all-time list: how many leagues each team has won, of how many it finished
    const hall=all.filter(t=>(t.data.played||0)>0).map(t=>({id:t.id,name:t.name,was:(t.data.formerly||[]).slice(-1)[0]||null,won:t.data.won||0,played:t.data.played||0,
      t:(t.data.history||[]).filter(x=>wonIt(x,t.name)).slice(-30).map(x=>[x.name||'League '+x.league,x.div||0])}))   // `t`: which leagues, and in which division (0: before the divisions; Harry, 16 Dec 2026). `was`: the name before a rename, so a title won under it is recognised
      .sort((a,b)=>b.won-a.won||b.t.length-a.t.length||a.played-b.played||(a.name<b.name?-1:1)).slice(0,CFG.HALL_SIZE);
    const cupKept=lg.final&&lg.final.cup||undefined;   // the last cup stays readable until the next draw
    // the hall of fame goes on: this league's champions, its cup, and its records where they beat the best so far
    const fame0=(lg.final&&lg.final.fame)||fameSeed(all,lg.no);
    const fame={leagues:[...fame0.leagues.filter(e=>e.no!==lg.no),{no:lg.no,name:endedName,ch:groups.map(g=>[g.champ,divsNow?g.d:0]).filter(x=>x[0]),cup:fameCup(cupKept&&cupKept.lg===lg.no?cupKept:null)}].slice(-400),recs:fameRecs(fame0.recs,groups,lg.no,endedName)};
    lg.final={no:lg.no,name:endedName,cup:cupKept,champion:champ,top,fresh:redraft||undefined,table:groups.flatMap(g=>g.tbl.map(t=>({id:t.id,name:t.name,w:t.w,l:t.l,pf:t.pf,pa:t.pa,pts:t.pts,...(divsNow?{dv:g.d,mv:moveOf(t.id)}:{})}))).slice(0,300),hall,fame,
      ...(divsNow?{divs:groups.map(g=>({d:g.d,n:g.tbl.length,champion:g.champ,top:g.top}))}:{})};   // the whole table (4 Dec 2026), each team openable while its matches are kept
    // Everyone goes back to zero, and nobody is in the next league yet: a team is in it once its manager enters it.
    // (league_no of a manager's team is the last league it entered; only the house team moves on by itself)
    for(const t of rows){t.w=t.l=t.pf=t.pa=t.pts=0;t.pub={...t.pub,lw:null};if(t.is_house)t.league_no=lg.no+1;}
    reset=true;lg.no++;lg.match_no=1;
  }else{
    lg.match_no++;}
  // the mid-season window: once half the matches are played every team in the league gets seven free agents for MID_DAYS match days
  if(!reset&&leagueLength(lg)>=CFG.MID_MIN){const midAt=midAfter(lg);
    if(lg.match_no===midAt+1){const taken=await takenNames(store,true);
      for(const t of humans)if(t.league_no===lg.no){const ps=newPlayers(7,[...taken]);for(const p of ps)taken.add(p.n);t.data.mid={league:lg.no,until:midAt+CFG.MID_DAYS,agents:ps,used:0,bonus:placeOf(t.id)>Math.ceil(sizeOf(t.id)/2)?CAP_BONUS:0,...(divsNow&&capsOn(lg.no)?{base:divCap(dOf(t))}:{})};
        if(t.data.last&&t.data.last.league===lg.no&&t.data.last.match===lg.match_no-1)t.data.last.lines.unshift(`The mid-season window is open until match ${midAt+CFG.MID_DAYS} is played: up to ${CFG.MID_SWAPS} changes from seven free agents, under a window cap of $${midCap(t.data)}M${t.data.mid.bonus?' (extra room: you are in the lower half of the table)':''}. It is in the locker room.`);}}
    if(lg.match_no>midAt+CFG.MID_DAYS)for(const t of humans)delete t.data.mid;
  }
  const justPlayed=lg.rule;lg.rule=newRule;const voteNot=[newRule,justPlayed,...(lg.match_no+1<STREAK.from?['streak']:[])],noVote=!reset&&P&&lg.match_no+1>P.reg;   // no vote for a play-off day: every play-off game has its own rule drawn at random (26 Nov 2026)
  lg.next_match_at=(reset?firstMatchTime:nextMatchTime)(lg.next_match_at,lg.no);lg.busy_until=null;   // lg.no is already the next league's number if one just ended
  if(reset&&CFG.LEAGUE_START[lg.no]&&CFG.LEAGUE_START[lg.no]>lg.next_match_at)lg.next_match_at=CFG.LEAGUE_START[lg.no];   // a set start date for the new league
  lg.vote_opts=noVote?[]:weekRules(lg.no,nextMatchTime(lg.next_match_at,lg.no),...voteNot);   // the vote is for the match after the next one: three rules of that day's hand of its week
  // next pairings, among the managers who are still around
  if(reset){for(const t of rows)t.next_opp=null;}   // the new league starts empty
  else{
    const active=CFG.IDLE_DAYS>0?humans.filter(t=>t.last_seen>=now-CFG.IDLE_DAYS*DAY_MS):humans.slice();   // everybody in the league plays every match day
    for(const t of humans)if(!active.includes(t))t.next_opp=null;
    const nd=poDay(P,lg.match_no);
    if(nd>0)for(const h of houses)h.next_opp=null;   // the computer teams play no play-offs
    if(nd>0)poPair(poAfter(),nd,active,house,await meetings(store,lg.no,matches));
    else{const met=await meetings(store,lg.no,matches),m=lg.match_no,reg=P?P.reg:leagueLength(lg);
      // every division is drawn on its own, with its own computer team (one group without divisions)
      const nDiv=divsNow?Math.max(1,...active.map(dOf),...groups.map(g=>g.d)):1;
      for(let d=1;d<=nDiv;d++){const act=divsNow?active.filter(t=>dOf(t)===d):active,hs=divsNow&&d>1?housesIn(houses,d):[house],hd=hs[0];
        if(!hd)continue;   // (never expected) no computer team for this division
        if(d>1&&!act.length){for(const h of hs)h.next_opp=null;continue;}
        if(isSeasonal(lg.no)&&m<=reg){   // the week's fixtures: drawn after a Sunday match (or when nobody has any), then played as drawn
          const start=m===1||dowUTC(playedAt)===0||act.every(t=>fxOf(t,lg.no,m)===undefined);
          if(start){const k=1+fillOf(divsNow?d:1,act.length);   // a division with few managers is filled with computer teams
            for(const h of hs.slice(k))h.next_opp=null;
            drawWeek([...act,...hs.slice(1,k)],hd,met,leagueLength(lg)-m+1,weekLen(lg,reg),lg.no,m);}
          else useWeek(act,hs,met,lg.no,m);}
        else pairUp(act,hd,met,leagueLength(lg)-m+1);}}
  }
  for(const t of humans)enforceRule(t.data,newRule);
  for(const t of rows)starPub(t);
  await store.commit({league:lg,teams:rows,matches,reset});
  await notifyResults(store,rows,playedLeague,playedMatch);
  return lg;
}

// a match's half-time as others may see it: never the orders set for the other cases (records before 14 Dec 2026 still hold them)
const halfOut=h=>h?{...h,left:h.left?1:null}:null;
// a player let go for a new one (mid-season window, or the change between leagues; 14 Dec 2026): the newcomer takes his place in the
// line-up, his playing time, the star's role and a half-time star order (until then the window wiped the playing time and could name a
// star nobody chose, and the change between leagues left the line-up short)
function handOver(d,outs,ins){outs.forEach((o,i)=>{const n=ins[i];if(n==null)return;
  d.starters=(d.starters||[]).map(id=>id===o?n:id);d.subs=(d.subs||[]).map(id=>id===o?n:id);
  if(d.mins&&d.mins[o]!==undefined){d.mins={...d.mins,[n]:d.mins[o]};delete d.mins[o];}
  if(d.ball===o)d.ball=n;
  if(d.orders)for(const w of ORDER_KEYS){const x=d.orders[w];if(x&&x.k==='star'&&x.pid===o)d.orders[w]={...x,pid:n};}});}
function checkPlan(data,req,rule){
  const ids=new Set(data.players.map(p=>p.id));
  const out=rule==='tall_out'?tallestId(data):null;
  const st=Array.isArray(req.starters)?[...new Set(req.starters)]:null,sb=Array.isArray(req.subs)?[...new Set(req.subs)]:null;
  if(!st||!sb||st.length>3||sb.length>2)return 'bad lineup';
  for(const id of [...st,...sb])if(!ids.has(id)||id===out)return 'bad lineup';
  if(sb.some(id=>st.includes(id)))return 'bad lineup';
  const ball=req.ball==null?null:req.ball;if(ball!==null&&!st.includes(ball))return 'bad star';
  const sh={};for(const k of Object.keys(DEF_SHEET)){const v=req.sheet&&req.sheet[k];if(![0,1,2].includes(v))return 'bad plan';sh[k]=v;}
  // playing time: minutes of 40 for each of the five named players, 120 in all; null = the coach decides; absent = unchanged
  let mins=data.mins||null;
  if(req.mins!==undefined){
    if(req.mins===null)mins=null;
    else{if(typeof req.mins!=='object')return 'bad minutes';if(st.length!==3||sb.length!==2)return 'Name three starters and two substitutes before sharing out the minutes.';
      mins={};let sum=0;for(const id of [...st,...sb]){const v=req.mins[id];if(!Number.isInteger(v)||v<0||v>MINS.game||v%MINS.step)return 'bad minutes';mins[id]=v;sum+=v;}
      if(sum!==MINS.total)return 'Give twelve quarters in all: three players on the court for the whole match.';}}
  // half-time orders: one per case, each an order key, "star" with one of the manager's own players
  let orders=data.orders||null;
  if(req.orders!==undefined){
    if(req.orders===null)orders={behind:null,close:null,ahead:null};
    else{if(typeof req.orders!=='object')return 'bad orders';orders={};
      for(const w of ORDER_KEYS){const o=oneOrder(req.orders[w]);if(o==null){orders[w]=null;continue;}   // a page not yet reloaded may still send the two-change format of 17-18 Nov 2026
        if(typeof o!=='object')return 'bad orders';
        // a banned coach is not in the locker room: the orders are taken, a tone is not (whatever tone was set before the ban stays and comes back after it)
        const talk=(data.ban||0)>0?((((data.orders||{})[w])||{}).talk||null):(o.talk==null?null:o.talk);if(talk!==null&&!TONES.includes(talk))return 'bad orders';
        if(o.k==null){orders[w]=talk?{k:null,talk}:null;continue;}
        if(!orderOf(o.k))return 'bad orders';
        if(o.k==='star'){if(!ids.has(o.pid)||o.pid===out)return 'bad orders';orders[w]={k:'star',pid:o.pid,talk};}else orders[w]={k:o.k,talk};}}
  }
  data.starters=st;data.subs=sb;data.ball=ball;data.sheet=sh;if(orders)data.orders=orders;data.mins=mins;cleanMins(data);
  return null;
}

// the play-offs as the page shows them: the dates, the brackets with every game, and what this team does next
async function poView(store,lg,tbl,row){
  const P=poLen(lg);if(!P)return {info:null,me:null};
  const day=poDay(P,lg.match_no);let at=lg.next_match_at;for(let m=lg.match_no;m<=P.reg;m++)at=nextMatchTime(at,lg.no);
  const info={reg:P.reg,len:P.len,day,startAt:day>0?null:at,cups:null};
  if(!tbl.some(t=>poOf(t,lg.no)))return {info,me:null};
  const cups=poState(tbl,await store.leagueResults(lg.no),lg.no);
  const side=id=>{const t=tbl.find(x=>x.id===id);if(!t)return null;const po=poOf(t,lg.no);return {id,name:t.name,kit:kitPub(t),seed:po?po.seed:null};};
  info.cups=Object.entries(cups).map(([c,cu])=>({c,name:cupName(c,lg.no),size:cu.size,series:Object.values(cu.series).map(s=>({k:s.k,r:s.r,hi:side(s.hi),lo:side(s.lo),wh:s.wh,wl:s.wl,win:s.win,
    games:s.games.map(g=>({m:g.m,hi:g.a===s.hi?g.sa:g.sb,lo:g.a===s.hi?g.sb:g.sa,rule:g.rule}))}))}));
  const po=poOf(row,lg.no);let me=po?{cup:po.cup,seed:po.seed,pos:po.pos}:{};
  if(day>0){const role=poRole(cups,day,row.id);me={...me,role:role.role,bye:!!role.bye};
    if(role.role==='series'&&row.next_opp===role.opp){const ps=poSeriesOf(cups,day,row.id,role.opp);
      me={...me,c:ps.c,s:ps.s,g:ps.g,rule:seriesRule(lg.no,ps.c,ps.s,ps.g),random:true};}}
  return {info,me};
}
async function makeView(store,row,lg,now,extra){
  const tRow=t=>({id:t.id,name:t.name,kit:kitPub(t),sv:t.pub.sv||null,w:t.w,l:t.l,pf:t.pf,pa:t.pa,pts:t.pts,ls:t.pub.ls||null,lw:t.pub.lw,po:poOf(t,lg.no),hh:t.pub.hh&&t.pub.hh.lg===lg.no?{p:t.pub.hh.p}:undefined,fm:t.pub.ld&&t.pub.ld.lg===lg.no?t.pub.ld.f||'':''});
  const vapid=await getVapid(store);
  // only the teams that entered this league; with divisions the manager's own division (the others are sent as `divs`)
  const groups=divGroups(lg.no,await store.tableRows(lg.no)).map(g=>({d:g.d,tbl:tableOf(lg,g.rows)}));
  const divsNow=divOn(lg.no)&&groups.some(g=>g.tbl.some(t=>divOf(t,lg.no))),myDiv=divsNow?divOf(row,lg.no):0;
  let tbl=(groups.find(g=>g.d===myDiv)||groups[0]).tbl;
  const pv=await poView(store,lg,groups.flatMap(g=>g.tbl),row);   // every division's play-offs (15 Dec 2026: Harry could not see Division 2's bracket)
  // trades while the window is open: my open offer and how it stands, offers made to me (with the offered player's dots)
  let trade=null;const d0=row.data;
  if(tradeOn(lg)&&midOpen(d0,lg)){const mine=row.pub||{},t=mine.tro;let out=null;
    if(t&&t.lg===lg.no){const o=await store.teamById(t.to);if(o){const gp=d0.players.find(p=>p.id===t.give),hp=o.data.players.find(p=>p.id===t.get),y=o.pub.trYes,nos=o.pub.trNo||[];
      out={to:o.id,toName:o.name,give:t.give,giveName:gp?gp.n:'?',get:t.get,getName:hp?hp.n:'?',status:y&&y.from===row.id&&y.at===t.at?'accepted':nos.some(x=>x.from===row.id&&x.at===t.at)?'declined':'waiting'};}}
    const ins=[];
    for(const r of await store.tableRows(lg.no)){const x=r.pub&&r.pub.tro;if(!x||x.to!==row.id||x.lg!==lg.no||r.id===row.id)continue;if((mine.trNo||[]).some(n=>n.from===r.id&&n.at===x.at))continue;
      const o=await store.teamById(r.id);const gp=o&&o.data.players.find(p=>p.id===x.give);if(!gp)continue;
      ins.push({from:o.id,fromName:o.name,at:x.at,give:{...pubPlayer(gp),sh:gp.sh,df:gp.df,sp:gp.sp,v:valueOf(gp)},get:x.get,accepted:!!(mine.trYes&&mine.trYes.from===o.id&&mine.trYes.at===x.at)});}
    trade={gap:CFG.TRADE_GAP,out,ins,held:!!(await heldTrade(store,row,lg))};}
  const w0=wishOn(lg)&&d0.wish&&d0.wish.lg===lg.no?d0.wish:null,wp=w0&&byId(d0,w0.pid);
  const wish=wp?{pid:wp.id,n:wp.n,k:w0.k,say:WISH_SAY[w0.k],what:WISHES[w0.k]}:null;
  // during the play-offs: every division's brackets, for who is known to go up (14 Dec 2026)
  // the week of the other divisions: their pairs only (Harry, 16 Dec 2026: the Table page is about the division that is picked)
  const hsAll=divsNow&&groups.length>1?await housesLite(store):[];
  const weekOf=g=>{const w=g.tbl.length?weekView(lg,g.tbl,g.tbl[0],housesIn(hsAll,g.d)):null;return w?{days:w.days.map(d=>({m:d.m,at:d.at,pairs:d.pairs}))}:null;};
  const cupsAll=divsNow&&pv.info&&pv.info.day>0?poState(groups.flatMap(g=>g.tbl),await store.leagueResults(lg.no),lg.no):null;
  if(pv.info&&pv.info.cups)tbl=[...tbl].sort((a,b)=>((poOf(a,lg.no)||{}).pos||999)-((poOf(b,lg.no)||{}).pos||999));   // after the regular season: the final order, head-to-head included
  let opp=null;
  const ct=await cupNow(store,lg,row);   // a cup Monday comes first: everything about "the next match" is that match
  if(ct||row.next_opp){const o=ct?ct.opp:await store.teamById(row.next_opp);
    if(o){const top=[...o.data.players].sort((a,b)=>rating(b)-rating(a)).slice(0,3).map(p=>p.id);
      const st=(o.pub.st||[]).filter(id=>o.data.players.some(p=>p.id===id));
      opp={id:o.id,name:o.name,kit:kitPub(o),sv:squadValue(o.data.players),house:o.is_house,w:o.w,l:o.l,pf:o.pf,pa:o.pa,pts:o.pts,players:o.data.players.map(pubPlayer),topS:topScorer(o,lg.no),
        starters:st.length===3?st:top,ball:o.pub.ball&&st.includes(o.pub.ball)?o.pub.ball:null,ls:o.pub.ls||null,rep:o.pub.rep?{...o.pub.rep,half:halfOut(o.pub.rep.half)}:null,sc:o.pub.sc&&o.pub.sc.lg===lg.no?o.pub.sc:null};}}
  const d=row.data;
  return {phase:'week',now,
    league:{...leagueInfo(lg),vote_opts:lg.vote_opts,final:lg.final?{...lg.final,cup:undefined,fame:undefined}:null,po:pv.info,cup:cupView(lg,groups),fame:fameView(lg,groups),derbies:derbiesOf(groups.flatMap(g=>g.tbl)),...(ct?{next_match_at:ct.at,rule:ct.rule,cupNow:{k:ct.k,...(ct.g===undefined?{}:{g:ct.g,wa:ct.wa,wb:ct.wb,a:ct.a}),name:ct.name,at:ct.at,lat:lg.next_match_at,lrule:lg.rule}}:{})},
    me:{id:row.id,gone:leavingOf(d,lg.no).map(p=>p.id),name:row.name,kit:kitPub(row),redraft:d.redraft?d.redraft.pool.map(ownPlayer):null,sv:squadValue(d.players),cap:capOf(d),capW:midOpen(d,lg)?midCap(d):capOf(d,true),capBase:midOpen(d,lg)?(d.mid.base||CAP_WINDOW):(d.capBase||CAP_WINDOW),fit:fitSwaps(d,lg),trade,wish,mid:midOpen(d,lg)?{until:d.mid.until,left:CFG.MID_SWAPS-d.mid.used-(trade&&trade.held?1:0),agents:d.mid.agents.map(ownPlayer)}:null,out:row.league_no!==lg.no&&!tbl.some(t=>t.id===row.id),w:row.w,l:row.l,pf:row.pf,pa:row.pa,pts:row.pts,players:d.players.map(ownPlayer),topS:topScorer(row,lg.no),starters:d.starters,subs:d.subs,ball:d.ball,mins:d.mins||null,
      sheet:d.sheet,orders:d.orders||{behind:null,close:null,ahead:null},ban:d.ban||0,banFor:d.banFor||null,trashWeek:CFG.TRASH_LIMIT==='week'&&isSeasonal(lg.no),trashUsed:ct&&ct.g!==undefined?CFG.TRASH_LIMIT==='week'&&d.trashCup===lg.no+':'+ct.k[0]:CFG.TRASH_LIMIT==='week'&&isSeasonal(lg.no)&&!!d.trashUsed&&d.trashUsed.lg===lg.no&&d.trashUsed.key===await trashKey(store,lg,row.id),trash:d.trash&&d.trash.league===lg.no&&d.trash.match===(ct?ct.no:lg.match_no)&&d.trash.opp===(ct?ct.opp.id:row.next_opp)?(d.trash.v===3?d.trash.i:([0,null,1,2][d.trash.i]??null)):null,teamTalked:!!d.teamTalked,room:d.teamTalked?(d.room||0):null,roomRep:!!(d.teamTalked&&d.roomRep),lastTeam:d.lastTeamTone||null,vote:d.vote,last:d.last,final:d.final,agents:(d.agents||[]).map(ownPlayer),won:d.won||0,cupsWon:d.cupsWon||[],cupLog:cupLog(d,row.id,lg),played:d.played||0,history:d.history||[],push:(d.push||[]).length,pushEnds:(d.push||[]).map(x=>x.endpoint.slice(-12)),pushLog:d.pushLog||null,po:ct&&pv.me&&pv.me.role?{...pv.me,role:'cup',next:pv.me.role,rule:undefined}:pv.me,   // the last cup Monday can come after the regular season: the cup match first
      rested:d.rested&&d.rested.league===lg.no?d.rested.match:null},
    push_key:vapid?vapid.pub:null,
    opp,week:weekView(lg,tbl,row,housesIn(await housesLite(store),myDiv||1)),leaders:isSeasonal(lg.no)?leadersOf(tbl,lg.no):null,table:tbl.slice(0,300).map(tRow),teams:tbl.length,
    div:divsNow?(myDiv||null):null,divs:divsNow?groups.map((g,k)=>({d:g.d,n:g.tbl.length,cnt:inSeason(lg,g.tbl),dn:downsFor(lg.no,groups.map(x=>inSeason(lg,x.tbl)))[k],up:k>0&&cupsAll?upIds(cupsAll[cupOf(g.d)],g.tbl.map(t=>t.id),movesBetween(inSeason(lg,groups[k-1].tbl),inSeason(lg,g.tbl))):[],table:g.d===(myDiv||groups[0].d)?null:g.tbl.slice(0,300).map(tRow),leaders:g.d===(myDiv||groups[0].d)?null:leadersOf(g.tbl,lg.no),week:g.d===(myDiv||groups[0].d)?null:weekOf(g)})):null,   // divisions: every division's table, mine is `table`
    ...(extra||{})};
}

// ───────────────────────── match reports ─────────────────────────
// One match day as everybody may read it: every score, each side's plan, three strong and three weak points.
// What a manager was told in private about their own match (the "lines") is never part of it.
const ROUND_MAX=60;   // matches sent for one match day
// one team's season: every match it played in the running league, with its side of each report (the season view, 13 Nov 2026)
// did this team win that league? The play-offs decide, not the place in the table (10 Dec 2026); before them the first of the table
// stars above the badge (Harry, 29 Dec 2026): a GOLD star for every league title (the champion of 3nD: Division 1, or the only
// division), a SILVER one for every title of a lower division (Harry, 29 Dec evening: "cup winner will not get a silver, div2 winners
// will get a silver"; a cup gives no star, it keeps its medal in the list of trophies). Counted from the team's own history into
// pub.tw=[gold,silver] ("titles won") at every match day and cup day and whenever the manager opens the game, and sent with the kit
// wherever a badge is shown. NOT pub.st: that is the starters of the last match (the first release of the same day used it by mistake
// and showed their ids as stars; no match day ran on it, so nothing was lost).
function starPub(t){if(!t||t.is_house||!t.data)return;const won=(t.data.history||[]).filter(x=>wonIt(x,t.name)),c=won.filter(x=>x.div>1).length,g=won.length-c,o=t.pub&&t.pub.tw;
  if(g||c){if(!o||o[0]!==g||o[1]!==c)t.pub={...t.pub,tw:[g,c]};}else if(o){const p={...t.pub};delete p.tw;t.pub=p;}}
const starsOf=s=>Array.isArray(s)&&s.length===2&&s.every(n=>Number.isInteger(n)&&n>=0&&n<1000)&&(s[0]||s[1])?[s[0],s[1]]:null;
// the stars on the badges of a played match (Harry, 1 Jan 2027): a match keeps the kit worn that day, the stars are the team's of today
async function starMap(store){const m=new Map();try{const lg=await store.league();for(const t of await store.tableRows(lg.no)){const x=starsOf(t.pub&&t.pub.tw);if(x)m.set(t.id,x);}}catch(e){}return m;}
const kitStar=(k,id,sm)=>k&&sm.has(id)?{...k,st:sm.get(id)}:k;
const kitPub=t=>{const k=kitOf(t.pub&&t.pub.kit,t.name),s=starsOf(t.pub&&t.pub.tw);return s?{...k,st:s}:k;};
const wonIt=(x,name)=>!!x.title||x.place===1&&x.champion===(x.as||name);
async function teamView(store,lg,req,me){
  const id=req.id;if(typeof id!=='string'&&typeof id!=='number')return {error:'bad team'};
  const L=Number.isInteger(req.league)&&req.league>0&&req.league<lg.no?req.league:lg.no;   // an ended league: its season while its matches are kept (a week, SQL 6)
  const t=await store.teamById(id);if(!t||(L===lg.no&&t.league_no!==lg.no&&!t.is_house))return {error:'No such team in this league.'};
  const fin=L<lg.no&&lg.final&&lg.final.no===L&&(lg.final.table||[]).find(x=>x.id===t.id);if(L<lg.no&&!fin)return {error:'That league\'s season is no longer kept.'};
  const side=d=>({kit:(d&&d.kit)||null,sheet:(d&&d.sheet)||null,half:halfOut(d&&d.half),trash:(d&&d.trash)||null,pros:(d&&d.pros)||[],cons:(d&&d.cons)||[],box:(d&&d.box)||null});
  const rows=(await store.teamMatches(L,t.id)).sort((a,b)=>((a.detail||{}).at||0)-((b.detail||{}).at||0)||a.match_no-b.match_no);   // cup matches in their place among the league's
  if(L<lg.no&&!rows.length)return {error:'The matches of '+lg.final.name+' were deleted a week after it ended. Its final table stays.'};
  const sm=await starMap(store);
  const matches=rows.map(m=>{const mine=m.a===t.id;const d=(m.detail||{});return {match:m.match_no,cup:d.cup||null,opp:mine?m.b_name:m.a_name,oppId:mine?m.b:m.a,us:mine?m.score_a:m.score_b,them:mine?m.score_b:m.score_a,rule:m.rule,side:(x=>({...x,kit:kitStar(x.kit,t.id,sm)}))(side(mine?d.a:d.b)),theirs:{sheet:((mine?d.b:d.a)||{}).sheet||null,kit:kitStar(((mine?d.b:d.a)||{}).kit||null,mine?m.b:m.a,sm)}};});
  // trades (15 Dec 2026): while both windows are open, a rival's players show their price (never their dots), so an offer can be made
  const canBuy=!fin&&!!me&&me.id!==t.id&&!t.is_house&&tradeOn(lg)&&midOpen(me.data,lg)&&midOpen(t.data,lg);
  // head-to-head (Harry's friends, 21 Dec 2026): every match of the manager's team against this one, in all leagues, latest first: league, play-off and cup
  // matches alike. Only scores, which everybody can read in the match reports anyway. A name a team had then is told when it is another one now
  let h2h=null;
  if(me&&me.id!==t.id&&store.pairMatches){const ms=await store.pairMatches(me.id,t.id),now=fin?fin.name:t.name,was=[],myWas=[];let w=0,l=0;
    const list=ms.map(m=>{const mine=m.a===me.id,us=mine?m.score_a:m.score_b,them=mine?m.score_b:m.score_a,mn=mine?m.a_name:m.b_name,on=mine?m.b_name:m.a_name;
      if(us>them)w++;else l++;if(mn&&mn!==me.name&&!myWas.includes(mn))myWas.push(mn);if(on&&on!==now&&!was.includes(on))was.push(on);
      return {league:m.league_no,lname:m.lname||'League '+m.league_no,match:m.match_no,cup:m.cup||null,po:m.po?1:null,us,them,rule:m.rule};});
    h2h={w,l,was,myWas,list};}
  const S0=fin||t;return {id:t.id,trade:canBuy,name:fin?fin.name:t.name,kit:kitPub(t),house:t.is_house,w:S0.w,l:S0.l,pf:S0.pf,pa:S0.pa,sv:fin?null:squadValue(t.data.players),
    // the roster, as everybody may see it (Harry, 10 Dec 2026): looks, body, age, injury. Not the dots, so that a team is read from its matches (his friends, later that day); no character, gift, mood or energy (pubPlayer). In the
    // order of the shirt numbers, so it does not tell who starts. And the leagues this team has won
    // each player's points and matches in this league (Harry, 31 Dec 2026): the same sums the top scorers' table is made of (pub.ld), public from the box scores
    squad:fin?null:t.data.players.map(p=>{const q=pubPlayer(p);delete q.sh;delete q.df;delete q.sp;delete q.tr;if(canBuy)q.v=valueOf(p);const z=t.pub&&t.pub.ld&&t.pub.ld.lg===lg.no&&t.pub.ld.p?t.pub.ld.p[p.id]:null;q.gp=z?z[1]:0;q.pts=z?z[2]:0;return q;}).sort((a,b)=>(a.num||0)-(b.num||0)),
    cups:(t.data.history||[]).filter(x=>wonIt(x,t.name)).map(x=>({name:x.name||'League '+x.league,div:x.div||null})).concat((t.data.cupsWon||[]).map(x=>({name:x.name,cup:true}))),
    h2h,sc:t.pub.sc&&t.pub.sc.lg===L?t.pub.sc:null,league:L,lname:fin?lg.final.name:leagueName(lg.no,lg.next_match_at),matches};
}
async function roundView(store,req){
  let L=Number.isInteger(req.league)&&req.league>0?req.league:null,M=Number.isInteger(req.match)&&req.match>0?req.match:null;
  if(L===null||M===null){const last=await store.roundNear(null,null,-1);if(!last)return {none:true};L=last.league_no;M=last.match_no;}
  const rows=(await store.roundMatches(L,M,ROUND_MAX+1)).filter(m=>!(m.detail&&m.detail.hh));   // not the matches between two computer teams
  if(!rows.length)return {none:true,league:L,match:M};
  const pos=x=>x?{league:x.league_no,match:x.match_no}:null;
  const side=d=>({kit:(d&&d.kit)||null,sheet:(d&&d.sheet)||null,half:halfOut(d&&d.half),trash:(d&&d.trash)||null,pros:(d&&d.pros)||[],cons:(d&&d.cons)||[],box:(d&&d.box)||null});
  const d0=rows[0].detail||{},sm=await starMap(store);
  const plain=rows.find(m=>!(m.detail&&m.detail.po))||rows[0];   // on a play-off day the series have their own rules: the day's rule is the friendlies'
  return {league:L,match:M,name:d0.lname||'League '+L,rule:plain.rule,at:d0.at||null,more:rows.length>ROUND_MAX,
    cup:d0.cup||null,
    prev:d0.cup?(M>CUP_NO+1?{league:L,match:M-1}:null):pos(await store.roundNear(L,M,-1)),next:d0.cup?((await store.roundMatches(L,M+1,1)).length?{league:L,match:M+1}:null):pos(await store.roundNear(L,M,1)),
    matches:rows.slice(0,ROUND_MAX).map(m=>({a:m.a,b:m.b,an:m.a_name,bn:m.b_name,sa:m.score_a,sb:m.score_b,rule:m.rule,po:(m.detail&&m.detail.po)||null,dv:(m.detail&&m.detail.dv)||null,ra:(x=>({...x,kit:kitStar(x.kit,m.a,sm)}))(side((m.detail||{}).a)),rb:(x=>({...x,kit:kitStar(x.kit,m.b,sm)}))(side((m.detail||{}).b))}))};
}

// ───────────────────────── result notifications ─────────────────────────
// The signing key is made once and kept in the database (table b3_config). If that table is not there,
// notifications are simply off and everything else works as before.
let VAPID_CACHE=null;
async function getVapid(store){
  if(VAPID_CACHE)return VAPID_CACHE;
  try{
    let v=await store.config('vapid');
    if(!v){await store.setConfig('vapid',await newVapid());v=await store.config('vapid');}   // if two requests race, the first one stored wins
    if(v&&v.jwk&&v.pub)VAPID_CACHE=v;
    return VAPID_CACHE;
  }catch(e){return null;}
}
function resultMessage(row){
  const l=row.data.last;if(!l)return null;
  let b=(l.won?'You beat ':'You lost to ')+l.opp+' '+l.us+'–'+l.them+'.';
  if(l.place&&!l.cup)b+=' You are '+ord(l.place)+' of '+l.of+(l.div?' in Division '+l.div:'')+'.';
  const f=row.data.final;
  if(f&&!f.seen&&f.league===l.league)b+=' '+(f.name||'League '+f.league)+' is over: you finished '+ord(f.place)+'. Open the game to enter '+(f.next?(/^League \d/.test(f.next)?'':'the ')+f.next:'the next league')+'.';
  else if(l.lines&&l.lines[0])b+=' '+l.lines[0];
  return {t:'3nD Basketball · '+(l.cup?l.cup.name+', '+cupRound(l.cup.k)+(l.cup.g===undefined?'':', game '+(l.cup.g+1)):'match '+l.match),b:b.slice(0,220),tag:'b3-'+l.league+'-'+l.match+(l.cup?'c':'')};
}
// send one message to every device of one team; returns the addresses that no longer exist
async function pushToTeam(row,msg,vapid){
  const subs=(row.data.push||[]).filter(s=>pushHostOk(s.endpoint));const dead=[];let sent=0;
  const codes=[];
  for(const s of subs){const st=await sendPush(s,msg,vapid);codes.push(st);if(st===404||st===410)dead.push(s.endpoint);else if(st>=200&&st<300)sent++;}
  return {sent,dead,devices:subs.length,codes};
}
// after a match day: tell every manager who asked. Never allowed to disturb the match day itself.
async function notifyResults(store,rows,league,match){
  try{
    const teams=rows.filter(r=>!r.is_house&&r.data.push&&r.data.push.length&&r.data.last&&r.data.last.league===league&&r.data.last.match===match).slice(0,300);   // only teams that played this match
    if(!teams.length)return;
    const vapid=await getVapid(store);if(!vapid)return;
    for(let i=0;i<teams.length;i+=20){
      await Promise.all(teams.slice(i,i+20).map(async t=>{
        try{const msg=resultMessage(t);if(!msg)return;
          const r=await pushToTeam(t,msg,vapid);
          const fresh=await store.teamById(t.id);
          if(fresh){if(r.dead.length)fresh.data.push=(fresh.data.push||[]).filter(s=>!r.dead.includes(s.endpoint));
            fresh.data.pushLog={league,match,at:Date.now(),devices:r.devices,sent:r.sent,codes:r.codes};await store.saveTeam(fresh);}
        }catch(e){}
      }));
    }
  }catch(e){}
}

// One request from a browser. `req.a` is the action, `req.key` the secret that stands in for an account.
async function handle(store,req,now,hash){
  const a=String(req&&req.a||'');const key=String(req&&req.key||'');
  if(a==='ping'){   // a scheduled job calls this: it keeps the server awake and plays any match that is due
    const lg=await tick(store,now);
    let managers=null,sql=null,db_mb=null;
    try{managers=(await store.tableRows(lg.no)).length;sql=await store.config('sql');const b=store.dbSize?await store.dbSize():null;if(b!==null)db_mb=Math.round(b/1048576*10)/10;}catch(e){}
    return {ok:true,league:lg.no,match_no:lg.match_no,next_match_at:lg.next_match_at,up_to_date:now<lg.next_match_at&&!cupDue(lg,now),build:SERVER_BUILD,name:leagueName(lg.no,lg.next_match_at),matches:leagueLength(lg),swaps:CFG.MAX_SWAPS,managers,sql,db_mb,db_limit_mb:CFG.DB_LIMIT_MB};
  }
  if(!/^[a-f0-9]{32,64}$/.test(key))return {error:'bad key'};
  const h=await hash(key);
  try{return await handle2(store,req,a,h,now,hash);}
  catch(e){if(e&&e.message==='conflict')return {busy:true};throw e;}
}
async function handle2(store,req,a,h,now,hash){   // `hash` is needed again for the connection pool (a missing parameter here broke every new manager's draft on 14-15 Nov 2026: "hash is not defined"; the suites hid it with a global of the same name, now called `sha`)
  const lg=await tick(store,now);
  // a match day is being played by another request right now: touch nothing, the browser asks again in a moment
  if(now>=lg.next_match_at||cupDue(lg,now))return {busy:true};
  // another request is drawing the first week or opening a division: what is saved now could be overwritten
  if(lg.busy_until&&lg.busy_until>now)return {busy:true};
  let row=await store.teamByKey(h);
  if(row&&a==='join')a='view';   // the page repeats a join that was told to wait, after the team was made
  if(!row){
    if(a==='view'){
      // fourteen players are offered once; the manager picks seven of those and cannot ask for others
      let pool=await store.pool(h);const cap=await newTeamCap(store,lg),bad=p=>stalePool(p)||!poolFits(p,cap);
      if(bad(pool)){
        // the same connection keeps the same fourteen until somebody joins from it: a new browser or a cleared one
        // sees what the first one saw (Harry, 14 Nov 2026: refreshing for better players is unfair)
        const ipHash=req._ip?await hash('ip:'+req._ip):null;const shared=ipHash?await store.pool(ipHash):null;
        if(shared&&!bad(shared)&&shared.players.length===14)pool={players:shared.players,rerolls:0};
        else{pool={players:fairPool([...await takenNames(store,true)],cap),rerolls:0};if(ipHash)await store.savePool(ipHash,pool);}
        await store.savePool(h,pool);}
      return {phase:'draft',now,pool:pool.players.map(ownPlayer),league:leagueInfo(lg),cap};
    }
    if(a==='join'){
      const pool=await store.pool(h);if(stalePool(pool))return {error:'These players are from before the Winter League. Reload the game to get new ones.'};
      const picks=Array.isArray(req.picks)?[...new Set(req.picks)]:[];
      const mine=pool.players.filter(p=>picks.includes(p.id));
      if(picks.length!==7||mine.length!==7)return {error:'Pick exactly seven players.'};
      const name=cleanName(req.name);if(name.length<2)return {error:'Give your team a name.'};
      if(!nameFit(name))return {error:'That name is not fit for the table. Try another.'};
      const myCap=await newTeamCap(store,lg);{const e=overCap(mine,myCap);if(e)return {error:e};}
      if(isHouseName(name)||await store.nameTaken(name.toLowerCase()))return {error:'That team name is taken. Try another.'};
      // a player already taken by a team that joined in the meantime (two people on one connection see the same fourteen)
      // is replaced by a completely fresh player: new name, body, dots, character, age and hidden traits, of a price as close
      // as possible to his and never higher, so the squad stays under the cap (Harry, 3 Dec 2026: not even a twin in disguise).
      // The other open pools do not count here, they were made to avoid this one.
      {const taken=await takenNames(store,false);
        for(let i=0;i<mine.length;i++){const p=mine[i];if(!taken.has(p.n))continue;
          usedNames.clear();for(const x of taken)usedNames.add(x);for(const q of mine)usedNames.add(q.n);
          const v=valueOf(p);let best=null;
          for(let t=0;t<400;t++){const q=makePlayer();const d=v-valueOf(q);if(d>=0&&(!best||d<v-valueOf(best)))best=q;else usedNames.delete(q.n);if(best&&v-valueOf(best)<0.5)break;}
          if(best){best.id=p.id;mine[i]=best;taken.add(best.n);}
          else{p.n=makeName();taken.add(p.n);newLooks(p);quirks(p);}}}   // (never seen: no cheaper player in 400 draws)
      const fresh=newTeamRow(h,name,mine,lg.no,now,req.kit);if(myCap!==CAP)fresh.data.capBase=myCap;enforceRule(fresh.data,lg.rule);fresh.pub.sv=squadValue(mine);
      try{row=await store.insertTeam(fresh);}
      catch(e){   // the same manager joining twice at once (two taps, two devices), or two managers taking one name at once
        row=await store.teamByKey(h);
        if(!row){if(await store.nameTaken(name.toLowerCase()))return {error:'That team name is taken. Try another.'};throw e;}
      }
      if(!(poDay(poLen(lg),lg.match_no)>0)){await attachTeam(store,row,lg,now);}else await placeLate(store,row,lg);await store.dropPool(h);if(req._ip)await store.dropPool(await hash('ip:'+req._ip));   // the next browser on that connection gets a fresh pool; in the play-offs a newcomer has no match (no friendlies)
      row=await fxOnAttach(store,await store.teamByKey(h),lg);
      return makeView(store,row,lg,now,{joined:true});
    }
    return {error:'no team'};
  }
  // A league that has ended leaves every team outside the next one until its manager enters it.
  const out=row.league_no!==lg.no;
  if(!out){
    // back after a long absence, or the pairing broke: find this manager an opponent
    let paired=!!row.next_opp;
    if(paired){const o=await store.teamById(row.next_opp);paired=!!(o&&o.next_opp===row.id);}
    // in the play-offs a team without a series game (a bye, a decided series, out of the brackets, knocked out) rests: it is not given the computer team
    if(!paired){const day=poDay(poLen(lg),lg.match_no);
      const rests=day>0&&poRole(poState(await store.tableRows(lg.no),await store.leagueResults(lg.no),lg.no),day,row.id).role!=='series';   // no friendlies (26 Nov 2026): in the play-offs only a team with a series game gets an opponent
      if(!rests){await attachTeam(store,row,lg,now);row=await fxOnAttach(store,await store.teamByKey(h),lg);}}
  }
  const d=row.data;let extra=null,dirty=false;
  if(seasonBanGone(d,lg.no))dirty=true;
  {const tw=JSON.stringify(row.pub&&row.pub.tw);starPub(row);if(JSON.stringify(row.pub&&row.pub.tw)!==tw)dirty=true;}   // the stars above the badge are also counted when the manager opens the game, not only at a match day
  {const taken=()=>takenNames(store,true);   // players of an older generation waiting for this team (POOL_GEN): new ones in their place
    if(d.redraft&&stalePool({players:d.redraft.pool})){d.redraft={...d.redraft,pool:fairPool([...await taken()],CAP)};dirty=true;}
    if(Array.isArray(d.agents)&&d.agents.length&&stalePool({players:d.agents})){d.agents=newPlayers(d.agents.length,[...await taken()]);dirty=true;}
    // the free agents must allow a way in: replace the retired and fit the budget. The league's end sees to it; this is for a team that
    // sat out a league (10 Dec 2026: done when the team opens the game, so the page never shows free agents that are gone)
    if(out&&!d.redraft&&d.final&&!d.final.seen){const g=leavingOf(d,lg.no),cap=capOf(d,true),k=Math.max(CFG.MAX_SWAPS,fitSwaps(d,lg));
      if((g.length||squadValue(d.players)>cap)&&!canFit(d.players,g,d.agents||[],cap,k)){const tk=[...await taken()];
        for(let i=0;i<40&&!canFit(d.players,g,d.agents||[],cap,k);i++)d.agents=newPlayers(7,tk);dirty=true;}}}
  if(now-row.last_seen>3600000){row.last_seen=now;dirty=true;}
  if(out&&['talk','teamtalk','plan','vote'].includes(a))return {error:'Your team is not in '+(isSeasonal(lg.no)?'the ':'')+leagueName(lg.no,lg.next_match_at,true)+' yet. Enter the league first.'};
  // a banned coach is kept away from the players for one match: no talks, no team talk, no half-time talk, no trash talk (the plan is set as usual)
  const bannedMsg=()=>'You are banned for this match'+(d.banFor?' for trash-talking '+d.banFor:'')+': no talks with your players, no team talk, no half-time talk, no trash talk. The plan, the line-up and the orders are yours as usual.';
  if((d.ban||0)>0&&['talk','teamtalk','trash'].includes(a))return {error:bannedMsg()};
  if(a==='newteam'){   // "Start a new team" (Harry, 28 Nov 2026): this team retires and the manager drafts a new one, from zero
    if(!isSeasonal(lg.no))return {error:'A new team can be started from the Winter League on.'};
    if(poDay(poLen(lg),lg.match_no)>0)return {error:'Not during the play-offs: you can start a new team when the league is over.'};
    if(d.born===lg.no&&row.league_no===lg.no)return {error:'You started this team in this league: one new team per league.'};
    if(lg.busy_until&&lg.busy_until>now)return {error:'A match day is being played. Try again in a minute.'};
    d.retired={league:lg.no,at:now};
    const opp=row.next_opp;
    await store.retireTeam(row,'retired:'+row.id+':'+now,now);
    if(opp){const o=await store.teamById(opp);if(o&&!o.is_house&&o.next_opp===row.id){try{await attachTeam(store,o,lg,now);}catch(e){}}}   // the old opponent is not left without a match
    return {...await handle(store,{a:'view',key:req.key,_ip:req._ip},now,hash),retired:true};   // straight to the new draft (the page needs a screen to show)
  }
  if(a==='trash'){   // the last word before tip-off, sent to the next opponent; i=null takes it back
    if(out)return {error:'Your team is not in the league yet.'};
    if(req.i===null||req.i===undefined){d.trash=null;dirty=true;}
    else{if(!Number.isInteger(req.i)||!TRASH[req.i])return {error:'bad line'};const ct=await cupNow(store,lg,row);if(!ct&&!row.next_opp)return {error:'No opponent yet.'};
      if(CFG.TRASH_LIMIT==='week'&&ct&&ct.g!==undefined){if(d.trashCup===lg.no+':'+ct.k[0])return {error:'You have used your trash talk in this '+cupRound(ct.k)+': one for all its games.'};}
      else if(CFG.TRASH_LIMIT==='week'&&isSeasonal(lg.no)){const key=await trashKey(store,lg,row.id),u=d.trashUsed;
        if(u&&u.lg===lg.no&&u.key===key)return {error:key[0]==='p'?'You have used your trash talk in this series: one per play-off series.':'You have used your trash talk this week: one a week.'};}
      d.trash={league:lg.no,match:ct?ct.no:lg.match_no,opp:ct?ct.opp.id:row.next_opp,i:req.i,v:3};dirty=true;}   // v:3 = an index into the three lines of 25 Nov 2026
  }else if(a==='talk'){
    const p=d.players.find(x=>x.id===req.pid);
    if(!p||!TONES.includes(req.tone))return {error:'bad talk'};
    if(p.talked)return {error:'You already talked to '+p.n+' before this match.'};
    const before=p.mood;const r=talkTo(p,req.tone);
    extra={said:{pid:p.id,text:r[0],before}};dirty=true;
  }else if(a==='teamtalk'){
    if(!TONES.includes(req.tone))return {error:'bad talk'};
    if(d.teamTalked)return {error:'You already talked to the whole team before this match.'};
    const before={};for(const p of d.players)before[p.id]=p.mood;
    const res=teamTalkTo(d,req.tone);
    extra={team:{msg:res.msg,before}};dirty=true;
  }else if(a==='plan'){
    const err=checkPlan(d,req,lg.rule);if(err)return {error:err};
    dirty=true;
  }else if(a==='vote'){
    if(![0,1,2].includes(req.i))return {error:'bad vote'};
    d.vote=req.i;dirty=true;
  }else if(a==='porule'){   // older pages may still ask: the rule of a play-off game is drawn at random since 21 Nov 2026
    return {error:'In the play-offs the rule of every game is drawn at random.'};
  }else if(a==='mid'){   // the mid-season window: up to MID_SWAPS changes in all, one free agent in for each player out, under the window cap
    if(!midOpen(d,lg))return {error:'The mid-season window is not open.'};
    const outs=Array.isArray(req.outs)?[...new Set(req.outs)]:[],ins=Array.isArray(req.ins)?[...new Set(req.ins)]:[];
    if(!outs.length||outs.length!==ins.length)return {error:'One free agent in for each player out.'};
    const held=await heldTrade(store,row,lg);   // a trade that will go through at the next match keeps one change and its player
    if(held&&outs.includes(held.pid))return {error:'That player is in a trade that goes through before the next match.'};
    const left=CFG.MID_SWAPS-d.mid.used-(held?1:0);if(outs.length>left)return {error:left>0?'You may change '+left+' more player'+(left===1?'':'s')+' in this window.':'You have made your two changes in this window.'};
    if(outs.some(id=>!d.players.some(p=>p.id===id))||ins.some(id=>!d.mid.agents.some(p=>p.id===id)))return {error:'bad swap'};
    const after=d.players.filter(p=>!outs.includes(p.id)).concat(d.mid.agents.filter(p=>ins.includes(p.id)));
    {const e=overCap(after,midCap(d));if(e)return {error:e};}
    d.players=after;d.mid.agents=d.mid.agents.filter(p=>!ins.includes(p.id));d.mid.used+=outs.length;
    // the line-up: the free agent takes the place of the one let go (his spot, playing time, star role, star order)
    handOver(d,outs,ins);enforceRule(d,lg.rule);
    cleanMins(d);row.pub={...row.pub,sv:squadValue(d.players)};dirty=true;
  }else if(a==='troffer'){   // offer a trade: one of mine for one of theirs (replaces an open offer that has not been accepted)
    if(!tradeOn(lg))return {error:'Trades start with the Spring League.'};
    if(await heldTrade(store,row,lg))return {error:'You already have a trade that goes through before the next match.'};
    if(typeof req.to!=="string"&&typeof req.to!=="number")return {error:"No trade with that team."};const o=await store.teamById(req.to);const give=req.give,get=req.get;
    const e=tradeBlock(row,o,give,get,lg);if(e)return {error:e};
    row.pub={...row.pub,tro:{lg:lg.no,to:o.id,give,get,at:now}};dirty=true;
  }else if(a==='trcancel'){   // take an open offer back (not once it is accepted)
    const t=row.pub&&row.pub.tro;if(!t)return {error:'You have no open offer.'};
    if(await heldTrade(store,row,lg))return {error:'It was accepted: the trade goes through before the next match.'};
    const p={...row.pub};delete p.tro;row.pub=p;dirty=true;
  }else if(a==='trreply'){   // accept or decline an offer made to me
    if(!tradeOn(lg))return {error:'Trades start with the Spring League.'};
    const o=(typeof req.from==="string"||typeof req.from==="number")?await store.teamById(req.from):null,t=o&&o.pub.tro;
    if(!t||t.to!==row.id||t.lg!==lg.no||t.at!==+req.at)return {error:'That offer is no longer open.'};
    if(req.yes){if(await heldTrade(store,row,lg))return {error:'You already have a trade that goes through before the next match.'};
      const e=tradeBlock(o,row,t.give,t.get,lg);if(e)return {error:e};
      row.pub={...row.pub,trYes:{lg:lg.no,from:o.id,at:t.at}};}
    else row.pub={...row.pub,trNo:[...((row.pub.trNo||[]).filter(x=>x.lg===lg.no)),{lg:lg.no,from:o.id,at:t.at}].slice(-20)};
    dirty=true;
  }else if(a==='kit'){   // the team's two colours and its badge; may be changed at any time, it changes nothing in a match
    const k=cleanKit(req.kit);if(!k)return {error:'Pick two different colours and a badge (up to three letters or digits for your own).'};if(!badgeFit(k.t))return {error:'Those letters are not allowed on a badge.'};
    row.pub={...row.pub,kit:k};dirty=true;
  }else if(a==='enter'||a==='swap'){   // enter the league that is running now, changing a player on the way in if the last league just ended ('swap' is what older copies of the game send)
    const fresh=!!(d.final&&!d.final.seen);   // this team finished a league and has not started another since
    if(!out&&!fresh)return a==='enter'?makeView(store,row,lg,now,null):{error:'No swaps now. They open when a league ends.'};
    const outs=Array.isArray(req.outs)?[...new Set(req.outs)]:[],ins=Array.isArray(req.ins)?[...new Set(req.ins)]:[];
    // a new name on the way into a league (Harry, 23 Nov 2026 at the fresh draft; since 1 Dec 2026 at the start of every league, like a
    // club with a new sponsor), checked as for a new team; the old name is remembered (the all-time list shows it)
    if(typeof req.name==='string'&&out){const name=cleanName(req.name);
      if(name&&name!==row.name){if(name.length<2)return {error:'Give your team a name.'};
        if(!nameFit(name))return {error:'That name is not fit for the table. Try another.'};
        const lc=name.toLowerCase();if(isHouseName(name)||(lc!==row.name_lc&&await store.nameTaken(lc)))return {error:'That team name is taken. Try another.'};
        d.formerly=[...(d.formerly||[]),row.name].slice(-5);
        for(const x of d.history||[])if(!x.as)x.as=row.name;   // the leagues played so far keep the name they were played under (Harry, 3 Dec 2026)
        row.name=name;row.name_lc=lc;d.name=name;}}
    if(d.redraft){   // the fresh draft: seven of the fourteen new players replace the whole squad
      const picks=Array.isArray(req.picks)?[...new Set(req.picks)]:[];const mine=d.redraft.pool.filter(p=>picks.includes(p.id));
      if(picks.length!==7||mine.length!==7)return {error:'Pick exactly seven of the new players. (If you see no new players, update the game first.)'};
      {const e=overCap(mine,capOf(d));if(e)return {error:e};}
      d.players=mine;firstLineup(d,lg.rule);d.sheet={...DEF_SHEET,...(d.sheet||{})};d.orders=null;d.teamTalked=false;d.heard={};delete d.redraft;
      const k=cleanKit(req.kit);if(k&&badgeFit(k.t))row.pub={...row.pub,kit:k};
    }else if(leavingOf(d,lg.no).some(p=>!outs.includes(p.id))){   // a player who has retired must be changed for a free agent first
      const g=leavingOf(d,lg.no);
      return {error:g.map(p=>p.n).join(' and ')+(g.length>1?' have':' has')+' retired. Change '+(g.length>1?'them':'him')+' for '+(g.length>1?'free agents':'a free agent')+', then enter.'};
    }else if(fitSwaps(d,lg)&&!outs.length&&!ins.length){   // over the budget: no way in without changes that fit
      return {error:'Your squad is worth '+money(squadValue(d.players))+' and your cap for this league is '+money(capOf(d,true))+'. Change up to '+CFG.FIT_SWAPS+' players so it fits, then enter.'};
    }else if(outs.length||ins.length){
      if(!fresh)return {error:'No player changes now. They open when a league you played in ends.'};
      const maxSw=Math.max(CFG.MAX_SWAPS,fitSwaps(d,lg))+leavingOf(d,lg.no).length;   // each retired player is a change of his own
      if(outs.length>maxSw||outs.length!==ins.length)return {error:'You may change '+(maxSw===1?'one player':'up to '+maxSw+' players')+', one in for each one out.'};
      const agents=d.agents||[];
      if(outs.some(id=>!d.players.some(p=>p.id===id))||ins.some(id=>!agents.some(p=>p.id===id)))return {error:'bad swap'};
      {const after=d.players.filter(p=>!outs.includes(p.id)).concat(agents.filter(p=>ins.includes(p.id)));const e=overCap(after,capOf(d,true));if(e)return {error:e};}   // the window cap
      d.players=d.players.filter(p=>!outs.includes(p.id)).concat(agents.filter(p=>ins.includes(p.id)));
      handOver(d,outs,ins);   // the newcomer takes the place of the one let go, as at the mid-season window
    }
    d.agents=[];if(d.final)d.final.seen=true;row.pub={...row.pub,sv:squadValue(d.players)};
    if(out)d.vote=null;
    enforceRule(d,lg.rule);row.last_seen=now;
    if(out){try{await store.enterLeague(row,lg.no);}catch(e){if(/duplicate|unique|23505/i.test(String(e&&e.message)))return {error:'That team name is taken. Try another.'};throw e;}
      if(!(poDay(poLen(lg),lg.match_no)>0)){await attachTeam(store,row,lg,now);row=await fxOnAttach(store,await store.teamByKey(h),lg);}else await placeLate(store,row,lg);}   // into this league from zero, then an opponent (and its week); in the play-offs no match (no friendlies, 26 Nov 2026)
    else await store.saveTeam(row);
    return makeView(store,row,lg,now,{entered:out});
  }else if(a==='round'){           // the match reports of one match day (the latest one if none is named)
    extra={round:await roundView(store,req)};
  }else if(a==='team'){            // one team's season: all its matches of this league
    extra={team:await teamView(store,lg,req,row)};
  }else if(a==='push'){            // this device wants result notifications
    const s=req.sub||{},k=s.keys||{};
    if(typeof s.endpoint!=='string'||s.endpoint.length>600||!pushHostOk(s.endpoint)||typeof k.p256dh!=='string'||typeof k.auth!=='string'||k.p256dh.length>120||k.auth.length>60)return {error:'This browser cannot receive notifications from the game.'};
    try{if(ub64(k.p256dh).length!==65||ub64(k.auth).length<8)throw 0;}catch(e){return {error:'This browser cannot receive notifications from the game.'};}
    d.push=[...(d.push||[]).filter(x=>x.endpoint!==s.endpoint),{endpoint:s.endpoint,p256dh:k.p256dh,auth:k.auth,at:now}].slice(-4);   // up to four devices
    dirty=true;
  }else if(a==='pushoff'){         // stop on this device, or on all of them
    d.push=typeof req.endpoint==='string'?(d.push||[]).filter(x=>x.endpoint!==req.endpoint):[];
    dirty=true;
  }else if(a==='pushtest'){        // send a test notification to this manager's devices
    const vapid=await getVapid(store);if(!vapid||!(d.push||[]).length)return {error:'Notifications are not turned on for this team.'};
    if(now-(d.pushTestAt||0)<20000)return {error:'A test was sent a moment ago.'};
    d.pushTestAt=now;
    const r=await pushToTeam(row,{t:'3nD Basketball',b:'Notifications work. You will get one after each match, with your result.',tag:'b3-test'},vapid);
    if(r.dead.length)d.push=d.push.filter(x=>!r.dead.includes(x.endpoint));
    extra={pushtest:{sent:r.sent,devices:r.devices}};dirty=true;
  }else if(a!=='view')return {error:'unknown action'};
  if(dirty)await store.saveTeam(row);
  return makeView(store,row,lg,now,extra);
}

// ======================= store_rest.js =======================
// 3nD Basketball: the real database behind the online league (Supabase tables, reached over its REST interface).
function restStore(base,keys,prefix){
  if(prefix===undefined)prefix='/rest/v1/';
  let ki=0;
  async function q(path,opt){
    opt=opt||{};
    for(let attempt=0;attempt<keys.length;attempt++){
      const key=keys[ki];
      const headers={apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'};
      if(opt.prefer)headers.Prefer=opt.prefer;
      const r=await fetch(base+prefix+path,{method:opt.method||'GET',headers,body:opt.body===undefined?undefined:JSON.stringify(opt.body)});
      if((r.status===401||r.status===403)&&keys.length>1&&attempt<keys.length-1){ki=(ki+1)%keys.length;continue;}
      const t=await r.text();
      if(!r.ok)throw new Error('database '+r.status+': '+t.slice(0,300));
      return t?JSON.parse(t):null;
    }
    throw new Error('database refused the server key');
  }
  const one=async path=>{const a=await q(path);return (a&&a[0])||null;};
  const TEAM='id,key_hash,name,name_lc,is_house,league_no,w,l,pf,pa,pts,next_opp,last_seen,ver,pub,data';
  const pages=async(path,size)=>{const out=[];for(let off=0;;off+=size){const a=await q(path+'&limit='+size+'&offset='+off);out.push(...a);if(a.length<size)break;}return out;};
  return {
    league:()=>one('b3_league?id=eq.1'),
    saveLeague:lg=>q('b3_league?on_conflict=id',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:lg}),
    house:()=>one('b3_teams?is_house=is.true&select='+TEAM+'&order=created_at&limit=1'),   // Division 1's computer team, the first one made
    houses:()=>pages('b3_teams?is_house=is.true&select='+TEAM+'&order=created_at',100),       // every division's (divisions, 9 Dec 2026)
    housesLite:async()=>(await pages('b3_teams?is_house=is.true&select=id,name,is_house,next_opp,pub,div:data->div,slot:data->slot&order=created_at',100)).map(h=>({id:h.id,name:h.name,is_house:true,next_opp:h.next_opp,pub:h.pub||{},data:{div:h.div||1,slot:h.slot||1}})),   // without the squads: read at every view
    teamByKey:h=>one('b3_teams?key_hash=eq.'+h+'&select='+TEAM),
    teamById:id=>one('b3_teams?id=eq.'+id+'&select='+TEAM),
    teamsInPlay:()=>pages('b3_teams?or=(next_opp.not.is.null,is_house.is.true)&select='+TEAM+'&order=id',500),
    allTeams:()=>pages('b3_teams?is_house=is.false&select='+TEAM+'&order=id',500),
    tableRows:no=>pages('b3_teams?is_house=is.false&league_no=eq.'+(+no)+'&select=id,name,w,l,pf,pa,pts,pub&order=pts.desc,id',1000),   // the teams that entered league `no`
    // match reports: the matches of one match day; and the match day just before (dir -1) or after (dir 1) a given one, or the latest of all
    // (matches from 901 on are cup matches, 16 Dec 2026: only roundMatches and teamMatches see them)
    leaguePairs:L=>pages('b3_matches?league_no=eq.'+(+L)+'&match_no=lt.900&select=a,b&order=id',1000),   // who met whom in one league
    leagueResults:L=>pages('b3_matches?league_no=eq.'+(+L)+'&match_no=lt.900&select=match_no,a,b,score_a,score_b,rule,po:detail->po&order=id',1000),   // every score of one league, with the play-off tag (head-to-head and the series)
    roundMatches:(L,M,limit)=>q('b3_matches?league_no=eq.'+(+L)+'&match_no=eq.'+(+M)+'&select=id,a,b,a_name,b_name,score_a,score_b,rule,detail&order=id&limit='+(+limit)),
    teamMatches:(L,id)=>q('b3_matches?league_no=eq.'+(+L)+'&or=(a.eq.'+encodeURIComponent(id)+',b.eq.'+encodeURIComponent(id)+')&select=id,league_no,match_no,a,b,a_name,b_name,score_a,score_b,rule,detail&order=match_no&limit=60'),   // one team's matches of a league, the season view
    // head-to-head (21 Dec 2026): every match two teams played against each other, in all leagues. The matches still kept in full, and
    // the score lines of older leagues (table b3_scores, SQL 8: a match's score line is copied there when the match is deleted). Without that table: the kept ones only
    pairMatches:async(x,y)=>{const X=encodeURIComponent(x),Y=encodeURIComponent(y),w='or=(and(a.eq.'+X+',b.eq.'+Y+'),and(a.eq.'+Y+',b.eq.'+X+'))&order=id.desc&limit=200&select=id,league_no,match_no,a,b,a_name,b_name,score_a,score_b,rule,';
      const [now,old]=await Promise.all([q('b3_matches?'+w+'cup:detail->cup,po:detail->po,lname:detail->>lname'),q('b3_scores?'+w+'cup,po,lname').catch(()=>[])]);
      const seen=new Set((now||[]).map(m=>m.id));return [...(now||[]),...(old||[]).filter(m=>!seen.has(m.id))].sort((a,b)=>b.id-a.id);},
    // every match a team has played, in all leagues, as score lines (the derbies, 22 Dec 2026): read once for a team
    teamScores:async id=>{const X=encodeURIComponent(id),w='or=(a.eq.'+X+',b.eq.'+X+')&order=id.desc&limit=1000&select=id,a,b,score_a,score_b';
      const [now,old]=await Promise.all([q('b3_matches?'+w),q('b3_scores?'+w).catch(()=>[])]);
      const seen=new Set((now||[]).map(m=>m.id));return [...(now||[]),...(old||[]).filter(m=>!seen.has(m.id))];},
    roundNear:(L,M,dir)=>one('b3_matches?match_no=lt.900&select=league_no,match_no'+(L===null?'':'&or=(league_no.'+(dir<0?'lt':'gt')+'.'+(+L)+',and(league_no.eq.'+(+L)+',match_no.'+(dir<0?'lt':'gt')+'.'+(+M)+'))')
      +'&order=league_no.'+(dir<0?'desc':'asc')+',match_no.'+(dir<0?'desc':'asc')+'&limit=1'),
    insertTeam:async row=>(await q('b3_teams?select='+TEAM,{method:'POST',prefer:'return=representation',body:row}))[0],
    saveTeam:async row=>{
      const a=await q('b3_teams?id=eq.'+row.id+'&ver=eq.'+row.ver+'&select=id',{method:'PATCH',prefer:'return=representation',
        body:{last_seen:row.last_seen,data:row.data,pub:row.pub,ver:row.ver+1}});   // who meets whom is never written from here (pub: the kit can change between matches)
      if(!a||!a.length)throw new Error('conflict');
      row.ver++;
    },
    // a team retires (Harry, 28 Nov 2026, "Start a new team"): it leaves every league and gives up its key and the lower-case name,
    // so its manager can start again (even under the same name); its record, history and titles stay
    retireTeam:async(row,newHash,now)=>{
      const a=await q('b3_teams?id=eq.'+row.id+'&ver=eq.'+row.ver+'&is_house=is.false&select=id',{method:'PATCH',prefer:'return=representation',
        body:{key_hash:newHash,league_no:0,next_opp:null,name_lc:'~retired~'+row.id,last_seen:now,data:row.data,pub:row.pub,ver:row.ver+1}});
      if(!a||!a.length)throw new Error('conflict');
      row.ver++;
    },
    // a team enters league `no`: from zero, together with whatever else changed on the way in
    enterLeague:async(row,no)=>{
      const a=await q('b3_teams?id=eq.'+row.id+'&ver=eq.'+row.ver+'&is_house=is.false&select=id',{method:'PATCH',prefer:'return=representation',
        body:{league_no:no,w:0,l:0,pf:0,pa:0,pts:0,name:row.name,name_lc:row.name_lc,last_seen:row.last_seen,data:row.data,pub:row.pub,ver:row.ver+1}});   // the name too: a team may take a new one at the fresh draft
      if(!a||!a.length)throw new Error('conflict');
      row.ver++;row.league_no=no;
    },
    // how much room the database takes, in bytes (null if the SQL file from before this was added is still in place)
    dbSize:async()=>{try{const v=await q('rpc/b3_size',{method:'POST',body:{}});return typeof v==='number'?v:null;}catch(e){return null;}},
    // small settings kept by the server itself (table b3_config). If the table is missing these simply fail and the caller copes.
    config:async key=>{const row=await one('b3_config?key=eq.'+encodeURIComponent(key)+'&select=value');return row?row.value:null;},
    setConfig:(key,value)=>q('b3_config?on_conflict=key',{method:'POST',prefer:'resolution=ignore-duplicates,return=minimal',body:{key,value}}),
    attach:async(id,now,house)=>{   // `house`: the computer team of the manager's division (SQL 7); without it the first one, as before divisions
      try{await q(house?'rpc/b3_attach_to':'rpc/b3_attach',{method:'POST',body:house?{p_id:id,p_now:now,p_house:house}:{p_id:id,p_now:now}});}
      catch(e){if(String(e.message).includes('b3_busy'))throw new Error('conflict');throw e;}
    },
    nameTaken:async lc=>!!(await one('b3_teams?name_lc=eq.'+encodeURIComponent(lc)+'&select=id')),
    pool:h=>one('b3_pools?key_hash=eq.'+h+'&select=players,rerolls'),
    savePool:(h,p)=>q('b3_pools?on_conflict=key_hash',{method:'POST',prefer:'resolution=merge-duplicates,return=minimal',body:{key_hash:h,players:p.players,rerolls:p.rerolls}}),
    dropPool:h=>q('b3_pools?key_hash=eq.'+h,{method:'DELETE',prefer:'return=minimal'}),
    poolNames:async()=>(await pages('b3_pools?select=players',200)).flatMap(x=>(x.players||[]).map(p=>p.n)),   // names in the draft pools still open
    // the lock for work that is not a match day (the first week's draw): free when no match day or other work runs
    lockFree:async now=>{
      const a=await q('b3_league?id=eq.1&or=(busy_until.is.null,busy_until.lt.'+now+')&select=id',
        {method:'PATCH',prefer:'return=representation',body:{busy_until:now+60000}});
      return !!(a&&a.length);
    },
    lock:async now=>{
      const a=await q('b3_league?id=eq.1&next_match_at=lte.'+now+'&or=(busy_until.is.null,busy_until.lt.'+now+')&select=id',
        {method:'PATCH',prefer:'return=representation',body:{busy_until:now+60000}});
      return !!(a&&a.length);
    },
    commit:({league,teams,matches,reset})=>q('rpc/b3_commit',{method:'POST',body:{
      p_league:league,
      p_teams:teams.map(t=>({id:t.id,w:t.w,l:t.l,pf:t.pf,pa:t.pa,pts:t.pts,league_no:t.league_no,next_opp:t.next_opp,pub:t.pub,data:t.data})),
      p_matches:matches,p_reset:!!reset}}),
  };
}

// ======================= serve_deno.js =======================
// 3nD Basketball: the server function itself. Answers one browser request at a time.
function serverKeys(){
  const keys=[];
  try{const j=Deno.env.get('SUPABASE_SECRET_KEYS');if(j){const o=JSON.parse(j);const v=o.default||Object.values(o)[0];if(v)keys.push(String(v));}}catch(_e){}
  const legacy=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');if(legacy)keys.push(legacy);
  return keys;
}
async function sha256hex(s){
  const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
  return [...b].map(x=>x.toString(16).padStart(2,'0')).join('');
}
const CORS={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Access-Control-Allow-Methods':'POST, OPTIONS'};
const STORE=restStore(Deno.env.get('SUPABASE_URL'),serverKeys());
Deno.serve(async req=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:CORS});
  let out;
  try{
    const body=await req.json();
    // where the request comes from, for one thing only: a new browser on the same connection is offered the same fourteen
    // players until one of them joins (14 Nov 2026), so nobody fishes for a better pool. Never stored, only hashed.
    if(body&&typeof body==='object')body._ip=String(req.headers.get('x-forwarded-for')||req.headers.get('cf-connecting-ip')||'').split(',')[0].trim();
    out=await handle(STORE,body,Date.now(),sha256hex);
  }catch(e){
    console.error(e);
    out={error:'The server had a problem: '+String(e&&e.message||e).slice(0,200)};
  }
  return new Response(JSON.stringify(out),{headers:{...CORS,'Content-Type':'application/json'}});
});
