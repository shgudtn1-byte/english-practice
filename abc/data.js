const ORDER = [...'abcdefghijklmnopqrstuvwxyz'];
// 글자별 그림 단어 [영어, 그림, 한국어]
const WORDS = {
  a:[['ant','🐜','개미'],['apple','🍎','사과'],['alligator','🐊','악어'],
     ['ambulance','🚑','구급차'],['astronaut','🧑‍🚀','우주인'],['avocado','🥑','아보카도'],['angry','😠','화난'],['anchor','⚓','닻'],['acrobat','🤸','곡예사'],['animals','🐾','동물들']],
  b:[['ball','⚽','공'],['bear','🐻','곰'],['banana','🍌','바나나'],
     ['book','📖','책'],['bus','🚌','버스'],['bee','🐝','벌'],['butterfly','🦋','나비'],['bread','🍞','빵'],['boy','👦','남자아이'],['bed','🛏️','침대']],
  c:[['cat','🐱','고양이'],['car','🚗','자동차'],['cake','🎂','케이크'],
     ['cow','🐮','소'],['cookie','🍪','쿠키'],['cup','🥤','컵'],['corn','🌽','옥수수'],['carrot','🥕','당근'],['crab','🦀','게'],['crayon','🖍️','크레용']],
  d:[['dog','🐶','강아지'],['duck','🦆','오리'],['door','🚪','문'],
     ['dinosaur','🦕','공룡'],['dolphin','🐬','돌고래'],['donut','🍩','도넛'],['drum','🥁','북'],['dress','👗','원피스'],['deer','🦌','사슴'],['dice','🎲','주사위']],
  e:[['egg','🥚','달걀'],['elephant','🐘','코끼리'],['elf','🧝','요정'],
     ['envelope','✉️','편지 봉투'],['eggplant','🍆','가지'],['elevator','🛗','엘리베이터'],['exercise','🏋️','운동'],['excited','🤩','신난'],['end','🔚','끝'],['empty','🪫','텅 빈']],
  f:[['fish','🐟','물고기'],['frog','🐸','개구리'],['fox','🦊','여우'],
     ['fire','🔥','불'],['flower','🌸','꽃'],['foot','🦶','발'],['five','5️⃣','다섯'],['fries','🍟','감자튀김'],['flag','🚩','깃발'],['family','👪','가족']],
  g:[['goat','🐐','염소'],['grapes','🍇','포도'],['gift','🎁','선물'],
     ['girl','👧','여자아이'],['guitar','🎸','기타'],['gorilla','🦍','고릴라'],['ghost','👻','유령'],['green','🟢','초록색'],['glasses','👓','안경'],['game','🎮','게임']],
  h:[['hat','🎩','모자'],['horse','🐴','말'],['hand','✋','손'],
     ['house','🏠','집'],['heart','❤️','하트'],['hen','🐔','암탉'],['honey','🍯','꿀'],['hot','🥵','더운'],['hippo','🦛','하마'],['hamburger','🍔','햄버거']],
  i:[['igloo','@igloo','이글루'],['insect','🪲','곤충'],['ill','🤒','아픈'],
     ['ink','🖋️','잉크'],['in','📥','안에'],['iguana','🦎','이구아나'],['inch','📏','인치'],['infant','👶','아기'],['invitation','💌','초대장'],['internet','🌐','인터넷']],
  j:[['juice','🧃','주스'],['jeans','👖','청바지'],['jacket','🧥','재킷'],
     ['jet','🛩️','제트기'],['jar','🫙','유리병'],['jeep','🚙','지프차'],['jewel','💎','보석'],['juggle','🤹','저글링하다'],['judge','🧑‍⚖️','판사'],['joker','🃏','조커']],
  k:[['king','🤴','왕'],['key','🔑','열쇠'],['kite','🪁','연'],
     ['kangaroo','🦘','캥거루'],['koala','🐨','코알라'],['kiwi','🥝','키위'],['kiss','💋','뽀뽀'],['kid','🧒','아이'],['kitten','🐈','아기 고양이'],['kimono','👘','기모노']],
  l:[['lion','🦁','사자'],['lemon','🍋','레몬'],['leaf','🍃','나뭇잎'],
     ['leg','🦵','다리'],['lips','👄','입술'],['light','💡','불빛'],['lollipop','🍭','막대 사탕'],['ladybug','🐞','무당벌레'],['lock','🔒','자물쇠'],['ladder','🪜','사다리']],
  m:[['moon','🌙','달'],['monkey','🐵','원숭이'],['milk','🥛','우유'],
     ['mom','👩','엄마'],['mouse','🐭','쥐'],['map','🗺️','지도'],['mushroom','🍄','버섯'],['mango','🥭','망고'],['money','💵','돈'],['mermaid','🧜‍♀️','인어']],
  n:[['nose','👃','코'],['nut','🥜','땅콩'],['nest','🪺','새 둥지'],
     ['net','🥅','그물'],['nine','9️⃣','아홉'],['noodles','🍜','국수'],['night','🌃','밤'],['necklace','📿','목걸이'],['nurse','🧑‍⚕️','간호사'],['newspaper','📰','신문']],
  o:[['octopus','🐙','문어'],['otter','🦦','수달'],['ox','🐂','황소'],
     ['olive','🫒','올리브'],['omelet','🍳','오믈렛'],['orange','🍊','오렌지'],['on','🔛','켜진'],['office','🏢','사무실'],['officer','👮','경찰관'],['octagon','🛑','팔각형']],
  p:[['pig','🐷','돼지'],['pizza','🍕','피자'],['panda','🐼','판다'],
     ['penguin','🐧','펭귄'],['pencil','✏️','연필'],['pumpkin','🎃','호박'],['peach','🍑','복숭아'],['potato','🥔','감자'],['popcorn','🍿','팝콘'],['parrot','🦜','앵무새']],
  q:[['queen','👸','여왕'],['question','❓','질문'],['quiet','🤫','조용한'],
     ['quack','🦆','꽥꽥'],['quiz','📝','퀴즈'],['quarter','🪙','동전'],['quick','💨','빠른'],['quilt','@quilt','조각 이불'],['quill','🪶','깃펜'],['quail','🐦','메추라기']],
  r:[['rabbit','🐰','토끼'],['rain','🌧️','비'],['robot','🤖','로봇'],
     ['rocket','🚀','로켓'],['ring','💍','반지'],['rose','🌹','장미'],['rainbow','🌈','무지개'],['rice','🍚','밥'],['red','🔴','빨간색'],['rhino','🦏','코뿔소']],
  s:[['sun','☀️','해'],['sock','🧦','양말'],['snake','🐍','뱀'],
     ['star','⭐','별'],['sandwich','🥪','샌드위치'],['strawberry','🍓','딸기'],['seal','🦭','물개'],['spider','🕷️','거미'],['snail','🐌','달팽이'],['soap','🧼','비누']],
  t:[['tiger','🐯','호랑이'],['tooth','🦷','이'],['taxi','🚕','택시'],
     ['turtle','🐢','거북이'],['tomato','🍅','토마토'],['taco','🌮','타코'],['tent','⛺','텐트'],['ten','🔟','열'],['teacher','🧑‍🏫','선생님'],['telephone','☎️','전화기']],
  u:[['umbrella','☂️','우산'],['up','⬆️','위로'],['underwear','🩲','속옷'],
     ['uncle','👨','삼촌'],['unlock','🔓','잠금을 풀다'],['unhappy','😢','슬픈'],['underwater','🤿','물속'],['undo','↩️','되돌리다'],['ugly','👹','못생긴'],['upside-down','🙃','거꾸로']],
  v:[['van','🚐','승합차'],['violin','🎻','바이올린'],['volcano','🌋','화산'],
     ['vest','🦺','조끼'],['vase','🏺','꽃병'],['vegetables','🥦','채소'],['video','📹','비디오'],['vampire','🧛','뱀파이어'],['village','🏘️','마을'],['volleyball','🏐','배구공']],
  w:[['watermelon','🍉','수박'],['wolf','🐺','늑대'],['watch','⌚','손목시계'],
     ['water','💧','물'],['window','🪟','창문'],['whale','🐳','고래'],['worm','🪱','벌레'],['wind','🌬️','바람'],['witch','🧙‍♀️','마녀'],['wave','🌊','파도']],
  x:[['box','📦','상자'],['six','6️⃣','여섯'],['fox','🦊','여우'],
     ['ox','🐂','황소'],['ax','🪓','도끼'],['lunchbox','🍱','도시락'],['mix','🥣','섞다'],['wax','🕯️','양초'],['mailbox','📬','우체통'],['toolbox','🧰','공구 상자']],
  y:[['yo-yo','🪀','요요'],['yarn','🧶','털실'],['yellow','🟡','노란색'],
     ['yes','✅','네'],['yawn','🥱','하품'],['yummy','😋','맛있는'],['yam','🍠','고구마'],['yoga','🧘','요가'],['yell','🗣️','소리치다'],['yacht','🛥️','요트']],
  z:[['zebra','🦓','얼룩말'],['zero','0️⃣','영'],['zigzag','@zigzag','지그재그'],
     ['zipper','🤐','지퍼'],['zoo','@zoo','동물원'],['zombie','🧟','좀비'],['zoom','🔍','크게 보다'],['zucchini','🥒','애호박'],['zap','⚡','번쩍'],['zone','🚧','구역']],
};
// 소리를 이어 읽는 세 글자 단어
const CVC = [['tap','🚰','수도꼭지'],['pan','🍳','프라이팬'],['nap','😴','낮잠'],['pin','📌','핀'],['map','🗺️','지도'],['man','👨','남자'],
  ['mom','👩','엄마'],['dog','🐶','강아지'],['pig','🐷','돼지'],['pot','🍲','냄비'],['cat','🐱','고양이'],['cap','🧢','모자'],['can','🥫','캔'],
  ['ten','🔟','열'],['pen','🖊️','펜'],['net','🥅','그물'],['sun','☀️','해'],['cup','🥤','컵'],['nut','🥜','땅콩'],['red','🔴','빨간색'],
  ['run','🏃','달리다'],['hat','🎩','모자'],['hot','🥵','더운'],['hen','🐔','암탉'],['bed','🛏️','침대'],['bus','🚌','버스'],['bag','🎒','가방'],
  ['bat','🦇','박쥐'],['bug','🐛','벌레'],['leg','🦵','다리'],['log','🪵','통나무'],['lip','👄','입술'],['jet','🛩️','제트기'],['van','🚐','승합차'],
  ['web','🕸️','거미줄'],['box','📦','상자'],['fox','🦊','여우'],['six','6️⃣','여섯']];
// 학교 말 [영어, 그림, 한국어, 첫소리를 배울 낱말]
const SCHOOL = {
  me:[['Help, please.','🥺','도와주세요.','Help'],['Bathroom, please.','🚽','화장실 가고 싶어요.','Bathroom'],['Water, please.','💧','물 주세요.','Water'],
    ['I miss Mommy.','👩','엄마 보고 싶어요.','miss'],['It hurts.','🤕','아파요.','hurts'],['Can I play?','⚽','나도 같이 놀아도 돼?','play'],["I'm sad.",'😢','슬퍼요.','sad'],
    ['Thank you.','💐','고마워요.','you'],["I'm hungry.",'😋','배고파요.','hungry'],["I don't know.",'🤷','잘 모르겠어요.',"don't"],['Stop, please.','🛑','하지 마세요.','Stop'],
    ["I'm cold.",'🥶','추워요.','cold'],["I'm sorry.",'🙇','미안해요.','sorry'],["I'm done.",'✅','다 했어요.','done']],
  teacher:[['Sit down.','🪑','앉으세요.','Sit'],['Line up.','🚶','줄 서세요.','Line'],['Come here.','🤗','이리 오세요.','Come'],['Listen.','👂','잘 들으세요.','Listen'],
    ['Look.','👀','보세요.','Look'],['Stand up.','🧍','일어나세요.','Stand'],['Wash your hands.','🧼','손 씻으세요.','Wash'],['Snack time!','🍪','간식 시간이에요!','Snack'],
    ['Clean up.','🧹','정리하세요.','Clean'],['Quiet, please.','🤫','조용히 해 주세요.','Quiet'],['Raise your hand.','✋','손을 드세요.','Raise'],['Open your book.','📖','책을 펴세요.','book'],
    ['Lunch time!','🍱','점심시간이에요!','Lunch'],['Time to go home!','🏠','집에 갈 시간이에요!','home']],
  friend:[['Hello!','👋','안녕!','Hello'],["Let's play!",'🛝','같이 놀자!','play'],["What's your name?",'📛','너는 이름이 뭐야?','name'],['Are you okay?','🫂','너 괜찮아?','you'],
    ['My turn.','☝️','내가 할 차례야.','turn'],['Your turn.','👉','이제 너 할 차례야.','Your'],['Sit with me.','👬','나랑 같이 앉자.','Sit'],['Come on!','🏃','빨리 와!','Come'],
    ['Good job!','👍','잘했어!','job'],['Do you like it?','😍','이거 마음에 들어?','like'],['Follow me.','👣','나를 따라와.','Follow'],["It's mine.",'🧸','이건 내 거야.','mine'],
    ["Let's share.",'🍕','같이 나눠 쓰자.',"Let's"],['See you tomorrow!','🚌','내일 만나!','See']],
};
// 하루에 내 말·선생님 말·친구 말을 하나씩 배운다
const PHRASES = SCHOOL.me.flatMap((m,i) => [[...m,'me'],[...SCHOOL.teacher[i],'teacher'],[...SCHOOL.friend[i],'friend']]);
// 말하기 2단계: 두 낱말 [영어, 그림, 한국어]
const TWO = [['red apple','🍎','빨간 사과'],['yellow banana','🍌','노란 바나나'],['green frog','🐸','초록 개구리'],['blue fish','🐟','파란 물고기'],
  ['pink pig','🐷','분홍 돼지'],['brown bear','🐻','갈색 곰'],['white rabbit','🐰','하얀 토끼'],['purple grapes','🍇','보라색 포도'],['red car','🚗','빨간 자동차'],
  ['orange fox','🦊','주황색 여우'],['green leaf','🍃','초록 잎'],['yellow lemon','🍋','노란 레몬'],['two dogs','🐶🐶','강아지 두 마리'],['three cats','🐱🐱🐱','고양이 세 마리'],
  ['two balls','⚽⚽','공 두 개'],['three stars','⭐⭐⭐','별 세 개'],['two ducks','🦆🦆','오리 두 마리'],['three eggs','🥚🥚🥚','달걀 세 개'],['big elephant','🐘','큰 코끼리'],
  ['little ant','🐜','작은 개미'],['my hat','🎩','내 모자'],['my bag','🎒','내 가방'],['my book','📖','내 책'],['cold milk','🥛','차가운 우유']];
// 3단계: 짧은 문장
const SENT = [['I see a dog.','🐶','강아지가 보여요.'],['I see a lion.','🦁','사자가 보여요.'],['I see a bus.','🚌','버스가 보여요.'],['I see the moon.','🌙','달이 보여요.'],
  ['I like pizza.','🍕','피자가 좋아요.'],['I like apples.','🍎','사과가 좋아요.'],['I like cake.','🎂','케이크가 좋아요.'],['I like my mom.','👩','엄마가 좋아요.'],
  ['I want juice.','🧃','주스 먹고 싶어요.'],['I want a cookie.','🍪','쿠키 먹고 싶어요.'],['I want a banana.','🍌','바나나 먹고 싶어요.'],['I want milk.','🥛','우유 먹고 싶어요.'],
  ['I have a ball.','⚽','나는 공이 있어요.'],['I have a bag.','🎒','나는 가방이 있어요.'],['I have a robot.','🤖','나는 로봇이 있어요.'],['I have a book.','📖','나는 책이 있어요.'],
  ['I can run.','🏃','나는 달릴 수 있어요.'],['I can swim.','🏊','나는 수영할 수 있어요.'],['I can dance.','💃','나는 춤출 수 있어요.'],['I can read.','📚','나는 읽을 수 있어요.'],
  ["I'm happy.",'😊','나는 행복해요.'],["I'm five.",'🖐️','나는 다섯 살이에요.'],["I'm strong.",'💪','나는 힘이 세요.'],["I'm ready.",'🚀','나는 준비됐어요.']];
// 5단계: 묻고 대답하기 [질문, 대답, 그림, 대답 뜻]
const TALK = [['What is it?',"It's a dog.",'🐶','강아지예요.'],['What is it?',"It's a car.",'🚗','자동차예요.'],['What is it?',"It's a frog.",'🐸','개구리예요.'],['What is it?',"It's a hat.",'🎩','모자예요.'],
  ['What color is it?',"It's red.",'🍎','빨간색이에요.'],['What color is it?',"It's yellow.",'🍌','노란색이에요.'],['What color is it?',"It's green.",'🐸','초록색이에요.'],
  ['How many?','Two dogs!','🐶🐶','강아지 두 마리요!'],['How many?','Three stars!','⭐⭐⭐','별 세 개요!'],['How old are you?',"I'm five!",'🖐️','다섯 살이에요!'],
  ['How are you?',"I'm good!",'😊','좋아요!'],['Are you okay?',"I'm okay.",'👌','괜찮아요.'],['Are you hungry?',"Yes, I'm hungry.",'😋','네, 배고파요.'],
  ['Do you like pizza?','Yes, I do!','🍕','네, 좋아해요!'],['Can you run?','Yes, I can!','🏃','네, 할 수 있어요!'],['Do you want to play?',"Yes, let's play!",'⚽','응, 같이 놀자!'],
  ['What do you want?','Juice, please.','🧃','주스 주세요.'],['What do you want?','Water, please.','💧','물 주세요.'],['Good morning!','Good morning!','🌞','좋은 아침이에요!'],['See you tomorrow!','Bye-bye!','👋','안녕, 잘 가!']];
const SAY_KO = {
  rec:'루카스, 이번에는 이 알파벳을 눌러 봐!', rec2:'루카스, 이 친구도 만나 보자! 이 알파벳을 눌러 봐!', recyes:'우와! 새로운 알파벳에 도전하는 루카스, 멋지다!',
  // 칭찬 (c: 아무 때나, v: 마이크로 말한 뒤, again: 틀렸을 때, go: 선물 받을 때)
  c1:'루카스, 정말 잘했어!', c2:'우와, 루카스 최고!', c3:'역시 루카스야!', c4:'루카스가 해냈어!', c5:'루카스, 정말 열심히 하는구나! 멋지다!', c6:'열심히 하는 루카스, 최고야!',
  c7:'루카스는 부모님 말씀을 참 잘 듣는구나!', c8:'루카스, 집중도 정말 잘하네!', c9:'우와, 루카스! 점점 더 잘하고 있어!', c10:'루카스, 끝까지 해내는 모습이 멋져!', c11:'루카스, 너는 정말 소중한 아이야!', c12:'루카스 덕분에 모모도 신난다!',
  v1:'루카스, 발음도 정말 잘하고 있어!', v2:'우와! 루카스 영어 발음 멋지다!', v3:'루카스 목소리, 정말 씩씩하다!', v4:'루카스, 말하기를 정말 열심히 하는구나!', v5:'루카스, 아주 또박또박 잘 말했어!', v6:'루카스, 영어로 말하는 모습이 정말 멋져!',
  again2:'루카스, 포기하지 마! 할 수 있어!', again3:'괜찮아, 루카스! 천천히 다시 해 보자!', again4:'틀려도 괜찮아! 포기하지 않는 루카스가 멋져!',
  go1:'루카스, 오늘도 열심히 해서 정말 자랑스러워!', go2:'루카스, 아프리카에서도 씩씩하게 잘 지내! 모모가 응원할게!', go3:'어려워도 포기하지 않는 루카스, 정말 멋지다!', go4:'루카스, 영어 발음이 점점 좋아지고 있어!',
  go5:'루카스, 이 공부를 하면 영어를 정말 잘하게 될 거야!', go6:'루카스, 영어로 친구를 많이 만들어 보자!', go7:'아프리카 친구들하고 잘 지낼 수 있게, 모모가 도와줄게!', go8:'루카스는 친구들하고 사이좋게 지내는 멋진 아이야!', go9:'루카스는 부모님 말씀도 잘 듣고, 공부도 열심히 하는구나!',
  hi4:'루카스, 안녕! 오늘도 같이 놀자!', hi5:'루카스, 아프리카에서 잘 지내고 있지? 모모는 루카스가 정말 좋아!', hi6:'루카스, 학교에서도 잘할 수 있어! 모모가 응원할게!', hi7:'루카스, 오늘 학교에서 안 울었어? 울어도 괜찮아. 모모는 언제나 루카스 편이야!', hi8:'루카스, 오늘 친구들하고 재미있게 놀았어?', hi9:'루카스, 아프리카 친구들하고 잘 지낼 수 있게 모모가 도와줄게!',
  book1:'우와! 루카스가 스티커를 다 모았어! 정말 최고야! 선물로 스티커 놀이터가 열렸어!', book2:'우와! 루카스가 또 다 모았어! 새로운 놀이터가 열렸어!', wear:'스티커 열 개를 모았어! 모모에게 선물이 생겼어!', play:'스티커를 눌러서 놓아 봐! 손가락으로 옮길 수도 있어!', lock:'스티커를 다 모으면 열려!',
  speak:'말하기 놀이야! 잘 듣고, 마이크를 누르고 크게 따라 말해 봐!', talk:'모모가 물어보면, 마이크를 누르고 대답해 줘!', quiz:'이제 셋을 섞어서 물어볼게! 잘 듣고 골라 봐!', what:'이건 영어로 뭐라고 할까? 마이크를 누르고 말해 봐!', quiet:'잘 안 들렸어. 조금 더 크게 말해 볼까?', splevel:'우와! 루카스, 말을 정말 잘하네! 말하기 다음 단계로 올라가자!',
  school:'이번에는 학교에서 듣는 말이야! 알면 학교가 더 재미있어!', spick:'잘 듣고, 맞는 그림을 눌러 봐.',
  wme:'내가 이렇게 말하면 돼!', wteacher:'선생님이 이렇게 말해!', wfriend:'친구가 이렇게 말해!',
  mic:'마이크를 누르고, 따라 말해 봐!',
  ssay:'이럴 때는, 영어로 뭐라고 할까? 마이크를 누르고 말해 봐!', brave:'루카스, 정말 씩씩하다! 학교에서도 할 수 있어!',
  hi:'안녕! 나는 모모야. 나는 글자를 냠냠 먹는 걸 좋아해!',
  hi2:'루카스, 우리 같이 놀자!', hi3:'배고파! 글자 먹고 싶어!',
  new:'오늘의 새 글자야!', meet:'이 글자 기억나?', tap:'그림을 하나씩 눌러 봐.', say:'따라 말해 봐!',
  trace:'별을 누르고, 손가락을 떼지 말고 길을 따라가 봐!', lift:'괜찮아, 루카스! 포기하지 말고, 별에서 다시 출발해 보자!', traceBig:'이번에는 큰 글자야!',
  pop:'잘 듣고, 이 소리가 나는 글자 풍선을 터뜨려 봐!',
  feed:'모모가 배고파! 이 소리로 시작하는 그림을 모모에게 줘.', feedx:'모모가 배고파! 이 소리로 끝나는 그림을 모모에게 줘.',
  word:'잘 듣고, 맞는 그림을 찾아 봐.', pair:'큰 글자의 짝꿍, 작은 글자를 찾아 봐.',
  blend:'글자를 하나씩 눌러서, 소리를 이어 봐.', which:'무슨 그림일까?',
  echo:'듣고 나서, 마이크를 누르고 따라 말해 봐. 네 목소리를 들려줄게!',
  again:'괜찮아. 다시 들어 봐.', gift:'루카스, 정말 잘했어! 선물을 하나 골라 봐.', master:'우와! 루카스가 이 글자를 다 뗐어!', all:'루카스가 에이부터 지까지 다 뗐어! 정말 정말 대단해!', got:'우와! 새 스티커야!',
  three:'루카스가 별 세 개를 다 모았어! 최고야! 다음 단계로 출발!', board:'글자를 눌러서 소리를 들어 봐.', book:'루카스가 모은 스티커야!',
};
const SAY_EN = {yes:'Yes!',great:'Great job!',awesome:'Awesome!',did:'You did it!',good:'Good!',yum:'Yum yum!',l1:'Great job, Lucas!',l2:'Wow, Lucas!',l3:'You did it, Lucas!',l4:'Awesome, Lucas!',l5:'Way to go, Lucas!',l6:'I am so proud of you, Lucas!',l7:'You are amazing, Lucas!',l8:'You are a good friend, Lucas!',l9:'Keep going, Lucas!',l10:'You work so hard, Lucas!'};
const STICKERS = [...'🦖🦕🐳🦈🐬🦭🐧🦉🦜🦩🦚🦄🐢🦋🐝🐞🐿️🦔🦥🦘🐫🦒🦛🦏🐆🚀🛸🚂🚒🚓🚜🚁⛵🏎️🚲🎠🎡🏰🗿🌈⭐🌍🪐☃️🌻🍄🌵🍩🍭🍦🍿🧁🍓🍒🥨🎈🪅🎺🥁🎸🏆👑💎🧸⚾🏀🛹'.matchAll(/\p{Extended_Pictographic}️?/gu)].map(m=>m[0]);
// 스티커 1권·2권·3권. 이름은 순서대로 vs_번호 소리와 짝이므로 뒤에만 덧붙인다
const BOOK2 = [...new Intl.Segmenter().segment('🐙🦑🦀🦞🐡🐠🐚🦁🐯🐼🐨🐵🦓🐘🦙🦌🐺🦝🦨🦦🐹🐰🐥🦢🦅🦇🐌🐛🐊🐑')].map(x=>x.segment);
const BOOK3 = [...new Intl.Segmenter().segment('🤖👽👻🧙🧚🐉🤴👸🤡⛄🎅🎃🔮🧲🔭🌞🌙🔥🌊🌋🏝️⛺🎢🪁🎨🎤🗝️⚡🎁🧭')].map(x=>x.segment);
const NAMES = ('T-Rex,dinosaur,whale,shark,dolphin,seal,penguin,owl,parrot,flamingo,peacock,unicorn,turtle,butterfly,bee,ladybug,squirrel,hedgehog,sloth,kangaroo,camel,giraffe,hippo,rhino,leopard,rocket,spaceship,train,fire truck,police car,tractor,helicopter,sailboat,race car,bicycle,merry-go-round,Ferris wheel,castle,statue,rainbow,star,Earth,planet,snowman,sunflower,mushroom,cactus,donut,lollipop,ice cream,popcorn,cupcake,strawberry,cherries,pretzel,balloon,piñata,trumpet,drum,guitar,trophy,crown,diamond,teddy bear,baseball,basketball,skateboard,'
  + 'octopus,squid,crab,lobster,puffer fish,fish,seashell,lion,tiger,panda,koala,monkey,zebra,elephant,llama,deer,wolf,raccoon,skunk,otter,hamster,rabbit,chick,swan,eagle,bat,snail,caterpillar,crocodile,sheep,'
  + 'robot,alien,ghost,wizard,fairy,dragon,prince,princess,clown,snowman,Santa,pumpkin,crystal ball,magnet,telescope,sun,moon,fire,wave,volcano,island,tent,roller coaster,kite,paint,microphone,key,lightning,present,compass').split(',');
// 글자 획 (따라 쓰기 순서 그대로). 100x155 칸, 밑줄 y=105
const circ='M75 80 A25 25 0 0 0 25 80 A25 25 0 0 0 75 80', cw='M25 80 A25 25 0 0 1 75 80 A25 25 0 0 1 25 80';
const STROKES = {
  "'":['M50 18 L47 34'], '.':['M50 104 L50 105'], ',':['M51 103 L46 116'], '!':['M50 15 L50 78','M50 104 L50 105'], '?':['M30 36 A21 21 0 1 1 56 60 L50 78','M50 104 L50 105'],
  a:[circ,'M75 55 L75 105'], b:['M25 15 L25 105',cw], c:['M70 63 A26 26 0 1 0 70 97'], d:[circ,'M75 15 L75 105'],
  e:['M26 80 L74 80 A24 24 0 1 0 67 97'], f:['M70 24 A17 17 0 0 0 42 35 L42 105','M24 55 L62 55'],
  g:[circ,'M75 55 L75 118 A25 25 0 0 1 28 127'], h:['M26 15 L26 105','M26 79 A24 24 0 0 1 74 79 L74 105'],
  i:['M50 55 L50 105','M50 33 L50 34'], j:['M58 55 L58 124 A17 17 0 0 1 26 130','M58 33 L58 34'],
  k:['M28 15 L28 105','M70 55 L28 83','M42 74 L72 105'], l:['M50 15 L50 105'],
  m:['M14 55 L14 105','M14 73 A18 18 0 0 1 50 73 L50 105','M50 73 A18 18 0 0 1 86 73 L86 105'],
  n:['M26 55 L26 105','M26 79 A24 24 0 0 1 74 79 L74 105'], o:['M50 55 A25 25 0 0 0 50 105 A25 25 0 0 0 50 55'],
  p:['M25 55 L25 142',cw], q:[circ,'M75 55 L75 140 L87 130'], r:['M34 55 L34 105','M34 80 A24 24 0 0 1 69 61'],
  s:['M69 63 C60 50 30 52 31 67 C32 82 70 77 70 92 C70 108 36 110 29 96'], t:['M46 28 L46 90 A14 14 0 0 0 70 99','M26 55 L68 55'],
  u:['M26 55 L26 81 A24 24 0 0 0 74 81','M74 55 L74 105'], v:['M24 55 L50 105 L76 55'], w:['M12 55 L31 105 L50 60 L69 105 L88 55'],
  x:['M26 55 L74 105','M74 55 L26 105'], y:['M26 55 L51 102','M76 55 L36 140'], z:['M27 55 L73 55 L27 105 L73 105'],
  A:['M50 15 L16 105','M50 15 L84 105','M28 74 L72 74'], B:['M24 15 L24 105','M24 15 L48 15 A21 21 0 0 1 48 57 L24 57','M24 57 L52 57 A24 24 0 0 1 52 105 L24 105'],
  C:['M82 31 A42 45 0 1 0 82 89'], D:['M22 15 L22 105','M22 15 L38 15 A45 45 0 0 1 38 105 L22 105'],
  E:['M26 15 L26 105','M26 15 L76 15','M26 59 L66 59','M26 105 L76 105'], F:['M28 15 L28 105','M28 15 L76 15','M28 59 L66 59'],
  G:['M82 31 A42 45 0 1 0 88 66 L60 66'], H:['M20 15 L20 105','M80 15 L80 105','M20 59 L80 59'], I:['M50 15 L50 105','M30 15 L70 15','M30 105 L70 105'],
  J:['M66 15 L66 80 A24 24 0 0 1 19 84'], K:['M24 15 L24 105','M78 15 L24 66','M42 49 L80 105'], L:['M28 15 L28 105 L76 105'],
  M:['M14 15 L14 105','M14 15 L50 78 L86 15','M86 15 L86 105'], N:['M20 15 L20 105','M20 15 L80 105','M80 15 L80 105'],
  O:['M50 15 A41 45 0 0 0 50 105 A41 45 0 0 0 50 15'], P:['M26 15 L26 105','M26 15 L50 15 A24 24 0 0 1 50 63 L26 63'],
  Q:['M50 15 A41 45 0 0 0 50 105 A41 45 0 0 0 50 15','M60 80 L88 110'], R:['M26 15 L26 105','M26 15 L50 15 A24 24 0 0 1 50 63 L26 63','M48 63 L78 105'],
  S:['M77 32 C66 8 24 10 25 38 C26 64 80 54 79 82 C78 112 28 112 20 86'], T:['M50 15 L50 105','M16 15 L84 15'],
  U:['M19 15 L19 74 A31 31 0 0 0 81 74 L81 15'], V:['M18 15 L50 105 L82 15'], W:['M8 15 L29 105 L50 30 L71 105 L92 15'],
  X:['M20 15 L80 105','M80 15 L20 105'], Y:['M18 15 L50 60','M82 15 L50 60 L50 105'], Z:['M22 15 L78 15 L22 105 L78 105'],
};
if (typeof module !== 'undefined') module.exports = {BOOK2,BOOK3,NAMES,TWO,SENT,TALK,PHRASES,ORDER,WORDS,CVC,SAY_KO,SAY_EN,STROKES,STICKERS};
