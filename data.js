// GB Kinder sample: Level A - 1, 최고의 선물 / The Best Gift.
// Story lines = the designer's final book (cest-la-vie/print-book/the-best-gift/final-english/The-Best-Gift-Korean-English-text-by-page.txt).
// QUESTION / THINK / EXPRESS = the lesson pptx (이야기 나누기, 마음 읽기, 몸으로 표현하기, 마음을 담은 선물 이야기, 돌아보기).
window.GBK = {
  id: 'a1', level: 'A', title: '최고의 선물', titleEn: 'The Best Gift', cover: 'art/story-A1.jpg',

  // LISTEN: Korean story. If app/video/a1-ko.mp4 exists it plays instead of these pages.
  listen: [
    { pic: 'art/ko-03.jpg', lines: ['최고의 선물'] },
    { pic: 'art/ko-04.jpg', lines: ['오늘은 로지의 생일이야!', '야호! 야호!', '커다란 선물상자!', '파란 토끼인형!', '축하해!', '어떡해! 어떡해!', '선물상자도 없고, 토끼인형도 없어!', '난... 선물이 없어!'] },
    { pic: 'art/ko-05.jpg', lines: ['얼굴이 빨개빨개, 새빨개!', '쿵쾅! 쿵쾅!', '두근, 두근! 내 심장이 뛰어!', '주머니에 뭐가 있지?', '우와! 나에게 연필이 있어!', '쓱쓱, 쓱쓱.', '그래! 내 마음을 담은 그림을 친구에게 주는 거야!', '하지만... 친구가 좋아할까?', '포장지에 그린 그림을.'] },
    { pic: 'art/ko-06.jpg', lines: ['자, 선물!', '우와! 날 그린 거야?', '정말 마음에 들어!', '고마워, 레오!', '마음을 담은 선물이 최고의 선물이야!', '생일 축하해, 로지!'] }
  ],

  // QUESTION 질문하기: 묻고 답해요 (Korean, narrator)
  question: [
    { type: 'pick', pic: 'art/ko-04.jpg', q: '오늘은 누구의 생일일까요?', ans: 0, fb: '맞아요! 오늘은 로지의 생일이에요.',
      choices: [{ img: 'art/who-rosie.jpg', t: '로지' }, { img: 'art/who-leo.jpg', t: '레오' }] },
    { type: 'pick', pic: 'art/ko-05.jpg', q: '레오의 주머니에는 무엇이 있었나요?', ans: 1, fb: '맞아요! 주머니에 연필이 있었어요.',
      choices: [{ img: 'art/it-bunny.jpg', t: '토끼 인형' }, { img: 'art/it-pencil.jpg', t: '연필' }, { img: 'art/it-box.jpg', t: '선물 상자' }] },
    { type: 'pick', pic: 'art/ko-06.jpg', q: '레오는 로지에게 무엇을 선물했나요?', ans: 2, fb: '맞아요! 레오는 마음을 담은 그림을 선물했어요.',
      choices: [{ img: 'art/it-box.jpg', t: '선물 상자' }, { img: 'art/it-bunny.jpg', t: '토끼 인형' }, { img: 'art/it-picture.jpg', t: '그림' }] },
    { type: 'pick', pic: 'art/ko-06.jpg', q: '최고의 선물은 무엇일까요?', ans: 0, fb: '마음을 담은 선물이 최고의 선물이에요!',
      choices: [{ img: 'art/it-picture.jpg', t: '마음을 담은 선물' }, { img: 'art/it-box.jpg', t: '커다란 선물' }] }
  ],

  // THINK 생각하기: 마음 읽기, 몸으로 표현하기, 돌아보기 (Korean, narrator)
  think: [
    { type: 'pick', pic: 'art/ko-04.jpg', q: '선물을 받은 로지는 기분이 어떨까요?', ans: 0, fb: '그래요. 선물을 받은 로지는 기뻐요.',
      choices: [{ e: '😊', t: '기뻐요' }, { e: '😢', t: '속상해요' }, { e: '😠', t: '화나요' }] },
    { type: 'pick', pic: 'art/ko-04.jpg', q: '선물을 준비하지 못한 레오는 기분이 어떨까요?', ans: 1, fb: '그래요. 선물이 없는 레오는 속상해요.',
      choices: [{ e: '😊', t: '기뻐요' }, { e: '😢', t: '속상해요' }, { e: '😠', t: '화나요' }] },
    { type: 'pick', any: true, words: true, pic: 'art/ko-05.jpg', q: '레오는 왜 얼굴이 빨개지고 심장이 뛰었나요?', fb: '그래요. 그래서 얼굴이 빨개지고 심장이 뛰었어요.',
      choices: [{ t: '창피해서' }, { t: '선물이 없어서' }, { t: '미안해서' }, { t: '당황해서' }] },
    { type: 'breathe', pic: 'art/ko-05.jpg', q: '손을 가슴에 대고 쿵쿵 심장 소리를 느껴 봐요. 후~ 크게 숨을 쉬어 봐요.', fb: '마음이 편안해졌어요.' },
    { type: 'order', q: '이야기를 순서대로 떠올려요! 그림을 순서대로 눌러 봐요.', fb: '잘했어요! 이야기의 순서를 맞혔어요.',
      pics: ['art/ko-06.jpg', 'art/ko-04.jpg', 'art/ko-05.jpg'], order: [1, 2, 0] }
  ],

  // EXPRESS 표현하기 = a KOREAN VIDEO of the book's last activity page (pages 32-33, 비밀친구 마니또!).
  // If app/video/a1-express.mp4 exists it plays; until then these pages are read aloud as a stand-in.
  // (The page prints "고마웠던 마을을"; we say 마음을.)
  express: [
    { pic: 'art/ko-17-l.jpg', lines: ['비밀친구 마니또!', '마니또는 나를 몰래 도와주고 기쁘게 해주는 비밀친구예요.', '마니또 놀이 방법.', '하나. 친구 이름을 뽑아 나의 비밀 친구를 정해요.', '둘. 내가 뽑은 친구가 무엇을 좋아하는지 살펴봐요.', '셋. 친구 몰래 도와주고 사랑을 표현해요.', '넷. 예쁜 그림이나 작은 선물을 몰래 전해요.', '다섯. 마지막에 나의 마니또가 누구인지 공개해요.', '놀이 약속.', '쉿! 비밀 친구가 들키지 않도록 조심해요.'] },
    { pic: 'art/ko-17-r.jpg', lines: ['마니또 공개하기!', '몰래 전한 작은 마음이 우리 모두를 행복하게 만들었어요!', '하나. 내가 일주일 동안 몰래 도와준 친구를 소개해요.', '둘. 친구에게 마음의 선물을 전해요.', '셋. 친구에게 고마웠던 마음을 이야기해요.', '넷. 서로 안아 주거나 하이파이브해요.', '다섯. 모두 함께 우정의 사진을 찍어요.', '우정을 위한 한마디.', '친구는 최고의 선물이에요.'] }
  ],

  // RECORD 녹음: the English story, each line said twice, then the child says it and it is recorded (English)
  record: [
    { pic: 'art/en-03.jpg', text: 'The Best Gift' },
    { pic: 'art/en-04.jpg', text: "It's Rosie's birthday!" },
    { pic: 'art/en-04.jpg', text: 'Hooray! Hooray!' },
    { pic: 'art/en-04.jpg', text: 'A big gift box! A blue bunny!' }, { pic: 'art/en-04.jpg', text: "Happy birthday!" },
    { pic: 'art/en-04.jpg', text: 'Oh, no! Oh, no!' },
    { pic: 'art/en-04.jpg', text: 'No gift box, no bunny!' },
    { pic: 'art/en-04.jpg', text: 'I... have no gift!' },
    { pic: 'art/en-05.jpg', text: 'My face is red, red, so red!' },
    { pic: 'art/en-05.jpg', text: 'Boom! Boom! Thump, thump!' },
    { pic: 'art/en-05.jpg', text: 'My heart is racing!' },
    { pic: 'art/en-05.jpg', text: "What's in my pocket?" },
    { pic: 'art/en-05.jpg', text: 'Wow! I have a pencil!' }, { pic: 'art/en-05.jpg', text: "Scribble, scribble." },
    { pic: 'art/en-05.jpg', text: "I'll draw a picture from my heart for my friend!" },
    { pic: 'art/en-05.jpg', text: 'But... will my friend like it?' }, { pic: 'art/en-05.jpg', text: "A drawing on wrapping paper..." },
    { pic: 'art/en-06.jpg', text: 'For you!' },
    { pic: 'art/en-06.jpg', text: 'Wow! Is that me?' },
    { pic: 'art/en-06.jpg', text: 'I really love it!' },
    { pic: 'art/en-06.jpg', text: 'Thank you, Leo!' },
    { pic: 'art/en-06.jpg', text: 'A gift from the heart is the best gift!' },
    { pic: 'art/en-06.jpg', text: 'Happy birthday, Rosie!' }
  ],

  // narrator's short lines (Korean)
  say: { again: '다시 생각해 볼까요?', great: '참 잘했어요!', soon: '곧 열려요!', myBook: '내 목소리로 읽은 나만의 책을 들어 봐요!', speak: '이제 말해 봐요!' }
};

// Level B - 1 and Level C - 1 (two stories). LISTEN and RECORD only so far: lines from cest-la-vie/print-book/<story>/source,
// pages cut from each story's all-pages picture. QUESTION, THINK and EXPRESS wait for their lesson material.
window.GBK_MORE = [
 {
  "id": "b1",
  "level": "B",
  "title": "어깨동무 친구!",
  "titleEn": "Arm in Arm, Buddy!",
  "cover": "art/b1-ko-1.jpg",
  "listen": [
   {
    "pic": "art/b1-ko-1.jpg",
    "lines": [
     "어깨동무 친구!"
    ]
   },
   {
    "pic": "art/b1-ko-2.jpg",
    "lines": [
     "에이미는 공이 있어요.",
     "야옹아, 야옹아! 공놀이하자!",
     "싫어, 싫어! 너무 졸려.",
     "하암! 하암!",
     "새야, 새야! 공놀이하자!",
     "지금은 안 돼! 나 바빠!",
     "파닥! 파닥!"
    ]
   },
   {
    "pic": "art/b1-ko-3.jpg",
    "lines": [
     "물고기야, 물고기야! 공놀이하자!",
     "안 돼, 안 돼! 난 물속에서만 놀 수 있어!",
     "첨벙! 첨벙!",
     "아무도 나랑 안 놀아 줘!",
     "에이미가 공을 던져요.",
     "휘익!",
     "흥! 흥!",
     "왜 다들 나랑 안 노는 거야?"
    ]
   },
   {
    "pic": "art/b1-ko-4.jpg",
    "lines": [
     "작은 강아지가 공을 잡았어요!",
     "멍! 멍!",
     "나랑 같이 놀래?",
     "멍! 멍! 그래, 같이 놀자!",
     "우리는 금방 친구가 되었어요!",
     "고마워, 친구야!",
     "우리는 영원한 친구예요!"
    ]
   }
  ],
  "record": [
   {
    "pic": "art/b1-en-1.jpg",
    "text": "Arm in Arm, Buddy!"
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Amy has a ball."
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Kitty, Kitty! Let's play ball!"
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "No, no! I'm so sleepy."
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Yawn! Yawn!"
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Birdie, Birdie! Let's play ball!"
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Not now! I'm busy!"
   },
   {
    "pic": "art/b1-en-2.jpg",
    "text": "Flap! Flap!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Fishy, Fishy! Let's play ball!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "No, no! I can only play in the water!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Splash! Splash!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Nobody wants to play with me!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Amy throws the ball."
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Whoosh!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Hmph! Hmph!"
   },
   {
    "pic": "art/b1-en-3.jpg",
    "text": "Why won't anyone play with me?"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "A little puppy catches the ball!"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Woof! Woof!"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Will you play with me?"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Woof! Woof! Yes, let's play!"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Friends right away!"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Thank you, Buddy!"
   },
   {
    "pic": "art/b1-en-4.jpg",
    "text": "Friends forever!"
   }
  ]
 },
 {
  "id": "c1a",
  "level": "C",
  "title": "꼬옥! 따뜻한 품",
  "titleEn": "Grandma Knows Me Best!",
  "cover": "art/c1a-cover.jpg",
  "listen": [
   {
    "pic": "art/c1a-ko-1.jpg",
    "lines": [
     "할머니가 크고 예쁜 선물을 가져오셨어요.",
     "짜잔! 널 위한 선물이란다!",
     "가슴이 콩닥콩닥 뛰어요! 빨리 열어 보고 싶어요!",
     "찌익! 찌익! 부욱!",
     "우아! 뭐가 들었을까?",
     "세상에! 크고 폭신한 곰 인형이에요!",
     "그런데... 그런데... 곰 인형은 싫어요!"
    ]
   },
   {
    "pic": "art/c1a-ko-2.jpg",
    "lines": [
     "얼굴이 빨개져요. 너무 화가 나요!",
     "왜 이걸 주셨어요? 이거 싫어요!",
     "자동차를 원했어요!",
     "할머니는 말없이 나를 바라보세요.",
     "나는 소리치고도 죄송하다고 하지 않아요.",
     "나는 엉엉 울다가 잠이 들어요.",
     "우르릉! 쾅!",
     "휘이잉! 후드득!",
     "천둥이 하늘을 흔들어요. 번개가 방을 가득 채워요.",
     "나는 이불을 꼭 붙잡아요.",
     "무서워요... 할머니! 어디 계세요?"
    ]
   },
   {
    "pic": "art/c1a-ko-3.jpg",
    "lines": [
     "어두운 방을 둘러봐요.",
     "내 곰 인형!",
     "곰 인형을 꼭 안아요. 부드럽고 따뜻해요.",
     "괜찮아. 네가 내 곁에 있잖아.",
     "이제 그렇게 무섭지 않아요.",
     "포근포근... 스르르 잠이 들어요.",
     "다음 날 아침, 나는 할머니 품으로 달려가요.",
     "소리 질러서 죄송해요. 곰 인형 고맙습니다!",
     "넌 언제나 나의 특별한 아이란다.",
     "내가 원한 건 자동차였지만, 할머니는 내게 필요한 걸 아셨어요.",
     "할머니의 사랑이 곰 인형에 가득해요."
    ]
   }
  ],
  "record": [
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "Grandma is here with a big, beautiful present."
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "Surprise! This is for you, my dear!"
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "My heart goes thump, thump! I can't wait to open it!"
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "Rip! Rip! Tear!"
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "Wow! What's inside?"
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "Oh, my goodness! It's a big, fluffy teddy bear!"
   },
   {
    "pic": "art/c1a-en-1.jpg",
    "text": "But... but... I don't want a teddy bear!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "My face turns red. I feel so angry!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "Why did you give me this? I don't want it!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "I wanted a car!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "Grandma looks at me quietly."
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "I shout at her, but I don't say sorry."
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "I cry and cry until I fall asleep."
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "Boom! Crash!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "Whoosh! Pitter-patter!"
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "Thunder shakes the sky. Lightning fills my room."
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "I hold my blanket tight."
   },
   {
    "pic": "art/c1a-en-2.jpg",
    "text": "I'm scared... Grandma! Where are you?"
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "I look around my dark room."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "My teddy bear!"
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "I hug it tightly. It feels soft and warm."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "It's okay. You're here with me."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "I am not so scared anymore."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "Snuggle, snuggle... I fall asleep."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "The next morning, I run into Grandma's arms."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "I'm sorry I shouted at you. Thank you for my teddy!"
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "You are always my special little one."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "I wanted a car, but Grandma knew what I needed."
   },
   {
    "pic": "art/c1a-en-3.jpg",
    "text": "Grandma's love is all in my teddy bear."
   }
  ]
 },
 {
  "id": "c1b",
  "level": "C",
  "title": "세계 여러 나라의 춤 여행",
  "titleEn": "Dance Around the World!",
  "cover": "art/c1b-ko-1.jpg",
  "listen": [
   {
    "pic": "art/c1b-ko-1.jpg",
    "lines": [
     "짝! 짝! 올라! 스페인에 온 걸 환영해요!",
     "쿵! 쿵!",
     "플라멩코는 오래전 안달루시아에서 시작됐어요.",
     "무용수들은 손뼉을 치고 발을 굴러요.",
     "알록달록한 드레스가 빙글빙글 돌아요!",
     "아일랜드로 떠나요!",
     "아일랜드 지그는 수백 년 동안 사랑받아 온 춤이에요.",
     "빠르고 작은 걸음으로 깡충깡충 뛰어요.",
     "몸은 꼿꼿이 세우고 발로 신나게 춤춰요!",
     "폴짝! 폴짝!"
    ]
   },
   {
    "pic": "art/c1b-ko-2.jpg",
    "lines": [
     "안녕, 미국!",
     "탁! 탁!",
     "들어 봐요! 발이 바로 북이에요!",
     "아프리카계 미국인의 리듬과 아일랜드 춤이 만났어요.",
     "탭 댄스 구두에는 작은 쇠가 있어요.",
     "알로하! 하와이에 온 걸 환영해요!",
     "훌라는 하와이 원주민의 전통 춤이에요.",
     "손으로 자연 이야기를 들려줘요.",
     "바다 물결처럼 몸을 흔들어요.",
     "살랑! 살랑!"
    ]
   },
   {
    "pic": "art/c1b-ko-3.jpg",
    "lines": [
     "발레의 세계로 가 봐요!",
     "사뿐! 빙글!",
     "발레는 이탈리아 궁정에서 시작됐어요.",
     "프랑스에서 자라고 러시아에서도 유명해졌어요.",
     "무용수들은 몸을 곧게 펴고 나비처럼 돌고, 뛰고, 가볍게 날아올라요.",
     "사르륵!",
     "안녕! 한국에 온 걸 환영해요!",
     "부채춤은 아름다운 한국 춤이에요.",
     "부채가 꽃처럼 활짝 피어나요.",
     "물결도 되고 나비도 돼요.",
     "세상은 하나, 춤은 여러 가지! 우리 다 함께 춤춰요!"
    ]
   }
  ],
  "record": [
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Clap! Clap! Hola! Welcome to Spain!"
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Stomp! Stomp!"
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Long ago, flamenco began in Andalusia."
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Dancers clap their hands and stamp their feet."
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Their colorful dresses swirl around and around!"
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Let's travel to Ireland!"
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "People have danced the Irish jig for hundreds of years."
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "They take quick little steps and jump up and down."
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "They keep their bodies straight and let their feet dance!"
   },
   {
    "pic": "art/c1b-en-1.jpg",
    "text": "Hop! Hop!"
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Hello, America!"
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Tap! Tap!"
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Listen! The feet are the drums!"
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Tap dance grew from African American rhythms and Irish steps."
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "The shoes have little metal taps."
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Aloha! Welcome to Hawaii!"
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Hula is a traditional dance of the Native Hawaiian people."
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "The hands tell stories about nature."
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Dancers sway like ocean waves."
   },
   {
    "pic": "art/c1b-en-2.jpg",
    "text": "Sway! Sway!"
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "Let's visit the world of ballet!"
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "Tiptoe! Twirl!"
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "Ballet began in the royal courts of Italy."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "It grew in France and became famous in Russia."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "The dancers stand tall. They spin, leap, and float like butterflies."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "Swish!"
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "Annyeong! Welcome to Korea!"
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "The fan dance is a beautiful Korean dance."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "The fans open like blooming flowers."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "They make waves and butterflies."
   },
   {
    "pic": "art/c1b-en-3.jpg",
    "text": "One world, many dances! Let's dance together!"
   }
  ]
 }
];

// ---- The A and B pattern (user, 24 Dec 2026) ----
// 1 LISTEN   Korean and English video
// 2 QUESTION the lesson PPT (9 pages) over 4 weeks: week 1 = pages 1-2, week 2 = 3-4, week 3 = 5-6, week 4 = 7-9.
//            Our rounds below are the questions of those pages (odd pages are the story pictures, shown beside the question).
// 3 THINK    the workbook part of the book over 4 weeks: week 1 = the two pages about the cover picture (book pages 12-13);
//            weeks 2-4 = an explanation video, then the workbook activity:
//            week 2 video pages 14-17 + activity 18 (ribbons) and 19 (words and pictures), week 3 video 20-23 + activity 24-25, week 4 video 26-29 + activity 30-31.
//            Until a week's video file exists its pages are read aloud as a stand-in.
// 4 EXPRESS  one video: the last page of the workbook (32-33)
// 5 RECORD   the storybook in the child's own voice, Korean and/or English
(() => { const g = window.GBK, q = g.question, t = g.think;
  /* QUESTION follows the lesson PPT page by page, with the pages' own questions (user, 24 Dec: "week 1 of Question should be these
     two pages" = page 1 the cover picture, page 2 그림을 보고 이야기해요!). 'look' = a picture or a talk-together task with a ✅.
     Answer keys and the choices to tap are OURS (the pages print open questions). */
  const look = (pic, q, fb) => ({ type: 'look', pic, q, fb });
  g.question = [
    // week 1: page 1 (cover picture) + page 2 이야기 나누기
    look('art/ko-03.jpg', '최고의 선물! 그림을 잘 살펴봐요.', '그림을 잘 봤어요!'),
    // user 24 Dec: not two answer cards; "로지를 찾아보세요" and the child taps the character IN the picture
    { type: 'find', seek: true, h: 466, rad: .14, ring: 170, pic: 'art/ko-03.jpg', q: '그림 속에는 누가 있나요? 로지를 찾아보세요!', fb: '그림 속에는 로지와 레오가 있어요.',
      items: [{ t: '로지', say: '찾았어요! 로지예요.', x: .27, y: .70 }, { t: '레오', ask: '이번에는 레오를 찾아보세요!', say: '찾았어요! 레오예요.', x: .42, y: .67 }] },
    // user 24 Dec: all four colors were right answers, so instead the narrator names a color and the child taps that box in the picture
    { type: 'find', seek: true, h: 466, rad: .12, ring: 150, pic: 'art/ko-03.jpg', q: '어떤 색깔 선물 상자가 보이나요? 보라색 선물 상자를 찾아보세요!', fb: '보라색, 주황색, 초록색, 파란색 선물 상자가 있어요.',
      items: [{ t: '보라색', say: '찾았어요! 보라색이에요.', x: .80, y: .42 }, { t: '주황색', ask: '주황색 선물 상자를 찾아보세요!', say: '찾았어요! 주황색이에요.', x: .67, y: .62 },
        { t: '초록색', ask: '초록색 선물 상자를 찾아보세요!', say: '찾았어요! 초록색이에요.', x: .60, y: .85 }, { t: '파란색', ask: '파란색 선물 상자를 찾아보세요!', say: '찾았어요! 파란색이에요.', x: .83, y: .90 }] },
    // boss 28 Dec: two choices and ONE correct answer (was four choices, all accepted)
    { type: 'pick', words: true, wide: true, pic: 'art/ko-03.jpg', q: '최고의 선물은 무엇일까요?', ans: 1, fb: '마음을 담은 선물이 최고의 선물이에요!', choices: [{ t: '선물 상자' }, { t: '마음이 담긴 선물' }] },
    // counting: tap each box, in any order; the narrator counts 하나, 둘, 셋, 넷
    { type: 'find', count: true, h: 466, rad: .12, ring: 150, pic: 'art/ko-03.jpg', q: '손가락으로 세어 봐요! 선물 상자를 하나씩 눌러 보세요.', fb: '선물 상자는 모두 네 개예요!',
      items: [{ t: '1', x: .80, y: .42 }, { t: '2', x: .67, y: .62 }, { t: '3', x: .60, y: .85 }, { t: '4', x: .83, y: .90 }] },
    // week 2: page 3 (story picture) + page 4 마음 읽기
    look('art/ko-04.jpg', '오늘은 로지의 생일이에요. 그림을 잘 살펴봐요.', '그림을 잘 봤어요!'),
    t[0], t[1],
    // boss 28 Dec: two choices, one correct and one wrong (was four kind sayings, all accepted)
    { type: 'pick', words: true, wide: true, pic: 'art/ko-04.jpg', q: '레오에게 어떤 말을 해 주고 싶나요?', ans: 0, fb: '따뜻한 말이에요. 레오가 힘이 날 거예요.', choices: [{ t: '괜찮아, 네 마음이 더 소중해.' }, { t: '빨리 가서 내 선물을 사 와!' }] },
    // week 3: page 5 (story picture) + page 6 몸으로 표현하기
    look('art/ko-05.jpg', '레오의 얼굴이 새빨개졌어요. 그림을 잘 살펴봐요.', '그림을 잘 봤어요!'),
    t[2], t[3],
    // week 4: page 7 (story picture) + page 8 마음을 담은 선물 이야기 + page 9 돌아보기
    look('art/ko-06.jpg', '레오가 선물을 주었어요. 그림을 잘 살펴봐요.', '그림을 잘 봤어요!'),
    q[2],
    { type: 'pick', any: true, pic: 'art/ko-06.jpg', q: '선물을 받은 로지의 마음은 어땠을까요?', fb: '그래요. 로지는 마음을 담은 선물이 정말 좋았어요.', choices: [{ e: '😊', t: '기뻐요' }, { e: '🥰', t: '고마워요' }, { e: '🤩', t: '행복해요' }] },
    { type: 'pick', any: true, words: true, pic: 'art/ko-06.jpg', q: '내가 친구에게 주고 싶은 마음 선물은 무엇인가요?', fb: '멋진 마음 선물이에요!', choices: [{ t: '그림' }, { t: '편지' }, { t: '노래' }, { t: '안아 주기' }] },
    look('art/ko-06.jpg', "해 보아요! 친구의 눈을 보고 '고마워!' 하고 말해 봐요.", '잘했어요! 마음이 따뜻해졌어요.'),
    t[4],
    look('art/ko-06.jpg', '나에게 최고의 선물은 무엇인가요? 친구와 이야기해 봐요.', '마음을 담은 선물이 최고의 선물이에요!')
  ];
  g.think = [{"type":"find","pic":"art/find-a1.jpg","q":"그림을 살펴봐요! 네 개의 물건을 모두 찾아요.","fb":"잘했어요! 네 개를 모두 찾았어요.","items":[{"t":"연필","x":0.43,"y":0.21},{"t":"파티 모자","x":0.13,"y":0.65},{"t":"녹색 선물 상자","x":0.64,"y":0.77},{"t":"분홍 리본","x":0.89,"y":0.71}]},{"type":"draw","pic":"art/wb-13.jpg","q":"최고의 선물! 그림을 그려 보아요.","fb":"멋진 그림이에요!"},{"type":"link","pic":"art/wb-19.jpg","q":"낱말과 그림을 이어요! 낱말을 누르고, 알맞은 그림을 눌러 보세요.","first":"먼저 낱말을 눌러 보세요.","fb":"잘했어요! 낱말과 그림을 모두 이었어요.","pairs":[{"t":"연필","from":[0.194,0.367],"d1":[0.194,0.472],"to":[0.62,0.79],"d2":[0.62,0.631],"col":"#e0313f","say":"맞아요! 연필!"},{"t":"그림","from":[0.406,0.367],"d1":[0.406,0.472],"to":[0.825,0.8],"d2":[0.834,0.631],"col":"#1f6fd0","say":"맞아요! 그림!"},{"t":"토끼","from":[0.62,0.367],"d1":[0.62,0.472],"to":[0.194,0.79],"d2":[0.194,0.631],"col":"#2a9d4a","say":"맞아요! 토끼!"},{"t":"상자","from":[0.831,0.367],"d1":[0.834,0.472],"to":[0.42,0.8],"d2":[0.406,0.631],"col":"#e58a00","say":"맞아요! 상자!"}]},{"type":"draw","pic":"art/wb-24.jpg","q":"콩닥콩닥! 두근두근! 내 심장이 뛰어요. 심장을 색칠해 주세요.","fb":"예쁘게 색칠했어요!"},{"type":"draw","pic":"art/wb-25.jpg","q":"포장지에 그림을 그려요! 친구에게 무엇을 그려 줄까요?","fb":"친구가 정말 좋아하겠어요!"},{"type":"spot","pic":"art/wb-30.jpg","q":"어떤 마음이 생겼을까요? 다행인 마음을 찾아 그림을 눌러 보세요.","fb":"잘했어요! 마음을 모두 찾았어요.","items":[{"y":[0.215,0.455],"at":[0.29,0.336],"say":"나에게 연필이 있어! 다행이야!"},{"y":[0.455,0.695],"at":[0.684,0.573],"ask":"이번에는 행복한 마음을 찾아보세요!","show":"어떤 마음이 생겼을까요? 행복한 마음을 찾아 그림을 눌러 보세요.","say":"정말 마음에 들어! 행복해!"},{"y":[0.695,0.94],"at":[0.29,0.813],"ask":"이번에는 창피한 마음을 찾아보세요!","show":"어떤 마음이 생겼을까요? 창피한 마음을 찾아 그림을 눌러 보세요.","say":"난... 선물이 없어! 창피해!"}]},{"type":"trace","page":"art/wb-31.jpg","pw":800,"q":"뭐라고 말할까요? 점을 따라 쓰세요. 자, 선물! 고마워, 레오!","fb":"참 잘 썼어요!","parts":[{"crop":[60,232,710],"col":"#1f5fd0","say":"자, 선물!","letters":[[480,280,640,400],[440,410,555,540],[556,410,660,540],[661,410,700,540]],"dots":[[574,288],[573,300],[532,309],[519,309],[543,308],[555,309],[507,310],[573,313],[531,323],[573,325],[528,335],[595,335],[574,337],[585,336],[533,344],[523,347],[573,351],[539,353],[515,358],[547,361],[573,364],[555,367],[507,368],[574,376],[623,382],[574,389],[617,399],[526,419],[608,423],[621,423],[580,424],[593,424],[634,424],[473,425],[677,425],[525,430],[469,443],[677,437],[580,438],[633,438],[525,446],[504,444],[515,444],[677,449],[607,451],[621,451],[634,452],[580,452],[593,452],[476,453],[460,460],[677,462],[484,463],[525,463],[582,465],[594,465],[609,465],[620,464],[632,465],[644,465],[655,465],[570,466],[559,466],[452,470],[494,470],[526,474],[677,475],[611,484],[469,486],[677,487],[589,488],[601,488],[625,488],[636,488],[577,488],[468,496],[601,501],[625,502],[636,502],[578,502],[589,502],[613,502],[468,508],[677,515],[468,518],[480,517],[492,517],[504,516],[516,516],[527,517],[578,518],[589,518],[601,517],[613,517],[625,517],[637,517]]},{"crop":[55,578,710],"col":"#e0218a","say":"고마워, 레오!","letters":[[105,630,185,730],[186,630,265,730],[266,630,365,730],[130,745,215,860],[216,745,315,860],[316,745,385,860]],"dots":[[264,639],[363,639],[144,646],[155,645],[166,646],[176,646],[316,645],[326,646],[133,647],[263,649],[362,649],[307,650],[334,651],[176,655],[229,655],[239,655],[249,656],[211,656],[220,656],[264,659],[303,660],[362,659],[338,660],[176,664],[211,666],[248,666],[304,669],[263,670],[337,670],[362,670],[175,673],[210,675],[248,675],[311,676],[330,677],[281,678],[264,679],[272,678],[320,679],[362,680],[174,682],[210,684],[248,684],[155,690],[263,691],[362,691],[306,692],[320,691],[334,692],[343,692],[297,693],[211,694],[248,694],[155,701],[263,701],[321,701],[362,701],[210,703],[220,702],[229,702],[239,702],[248,703],[347,703],[321,709],[155,710],[125,711],[136,710],[145,710],[165,710],[174,710],[184,710],[194,711],[116,711],[264,711],[363,711],[320,717],[264,722],[363,721],[227,748],[209,752],[366,754],[294,757],[306,757],[226,760],[282,761],[316,763],[208,764],[170,767],[366,767],[157,768],[182,769],[145,769],[274,770],[226,773],[323,773],[208,776],[366,779],[271,781],[181,782],[324,785],[226,786],[208,787],[366,792],[275,793],[157,795],[170,795],[182,796],[318,795],[146,797],[208,797],[192,797],[226,799],[284,800],[308,802],[297,808],[366,805],[145,806],[208,811],[226,812],[145,817],[366,817],[208,822],[298,824],[226,825],[170,826],[145,827],[157,827],[182,827],[208,834],[286,836],[298,836],[310,835],[322,836],[274,836],[333,836],[345,836],[227,838],[250,837],[262,836],[366,844],[209,846],[227,850]]}]}];
  g.thinkVideo = [null,{"file":"video/a1-think-w2.mp4","pages":[{"pic":"art/ex-14.jpg","lines":["선물이란 무엇일까요?","선물은 누군가에게 기쁨을 주고 싶을 때 건네는 것이에요.","사랑하는 마음과 축하하는 마음을 담아 선물하기도 해요."]},{"pic":"art/ex-15.jpg","lines":["선물은 비싸고 좋은 물건이 아니라, 기쁘게 해 주고 싶은 마음을 전하는 것이에요.","우리의 웃음도, 사랑도, 따뜻한 말도 모두 멋진 선물이 될 수 있어요!"]},{"pic":"art/ex-16.jpg","lines":["선물은 언제 줄까요?","생일을 축하할 때.","새로운 일에 도전할 때.","친구가 아플 때.","친구와 헤어질 때.","오랜만에 다시 만날 때."]},{"pic":"art/ex-17.jpg","lines":["어떤 마음으로 줄까요?","축하하는 마음으로 선물을 줘요.","응원하는 마음으로 선물을 줘요.","걱정하는 마음으로 선물을 줘요.","아쉬운 마음으로 선물을 줘요.","반가운 마음으로 선물을 줘요."]}]},{"file":"video/a1-think-w3.mp4","pages":[{"pic":"art/ex-20.jpg","lines":["새빨개요! 얼굴이 새빨개졌어요.","얼굴이 언제 새빨개졌는지 말해 봐요.","무대에서 노래를 하고 얼굴이 새빨개졌어요.","선생님께 칭찬을 받고 얼굴이 새빨개졌어요.","동생과 싸우고 얼굴이 새빨개졌어요.","깜짝 선물을 받고 얼굴이 새빨개졌어요.","달리다 꽈당 넘어지고 얼굴이 새빨개졌어요."]},{"pic":"art/ex-21.jpg","lines":["콩닥콩닥! 심장이 콩닥콩닥!","심장이 왜 콩닥콩닥 뛰는지 말해 봐요.","친구들 앞에서 긴장해서 심장이 콩닥콩닥!","칭찬을 받고 행복해서 심장이 콩닥콩닥!","싸우고 화가 나서 심장이 콩닥콩닥!","놀랍고 기뻐서 심장이 콩닥콩닥!","아프고 부끄러워서 심장이 콩닥콩닥!"]},{"pic":"art/ex-22.jpg","lines":["두근두근! 마음이 두근두근!","마음이 두근두근해진 이유를 말해 봐요.","내 노래를 좋아할까? 마음이 두근두근!","다음에도 잘하고 싶어! 마음이 두근두근!","화해할 수 있을까? 마음이 두근두근!","안에 뭐가 있을까? 마음이 두근두근!","나를 봤으면 어쩌지? 마음이 두근두근!"]},{"pic":"art/ex-23.jpg","lines":["새빨개요! 얼굴의 색깔이 변하는 모습.","콩닥콩닥! 심장이 뛰는 소리.","두근두근! 심장이 뛰는 모습.","우리 몸은 마음을 알려 주기도 해요.","마음이 부끄러우면 얼굴이 빨개지고, 놀라거나 설레면 가슴이 콩닥콩닥, 두근두근 뛰어요!"]}]},{"file":"video/a1-think-w4.mp4","pages":[{"pic":"art/ex-26.jpg","lines":["마음이란 무엇일까요?","마음은 우리 안에 있어요.","기쁘고, 슬프고, 화나고, 사랑하는 느낌도 마음에서 생겨요.","누군가를 생각하고 무엇인가를 하고 싶을 때도 마음이 움직여요."]},{"pic":"art/ex-27.jpg","lines":["마음은 눈에 보이지 않지만, 마음은 느낄 수 있어요.","내 마음도 소중하고, 친구의 마음도 소중해요."]},{"pic":"art/ex-28.jpg","lines":["마음은 언제 생길까요?","엄마와 만날 때.","친구가 웃을 때.","인형을 잃어버렸을 때.","친구가 없을 때.","케이크를 먹을 때."]},{"pic":"art/ex-29.jpg","lines":["어떻게 생길까요?","반가운 마음이 생겨요.","즐거운 마음이 생겨요.","속상한 마음이 생겨요.","외로운 마음이 생겨요.","행복한 마음이 생겨요."]}]}];
  // page 18 (누가 준 선물일까요?): follow the ribbons with a finger, then say which gift is Leo's (his green ribbon leads to the picture)
  // page 18 (누가 준 선물일까요?) is a checked matching activity, not drawing: friend -> ribbon -> gift (veils from video/ribbons.py)
  g.think.splice(2, 0, { type: 'match', pic: 'art/wb-18.jpg', q: '누가 준 선물일까요? 친구 손에서 선물까지, 손가락으로 리본을 따라가 보세요.', fb: '잘했어요! 리본을 모두 따라갔어요.',
    hint: '리본을 따라가 봐요! 어떤 선물일까요?', first: '먼저 친구를 눌러 보세요.',
    pairs: [{ veil: 'art/rb-18-yellow.png', from: [.16, .32], to: [.44, .82], t: '선물 상자', say: '맞아요! 초록 손 친구는 선물 상자를 주었어요.' },
      { veil: 'art/rb-18-green.png', from: [.47, .32], to: [.74, .80], t: '그림', say: '맞아요! 레오는 그림을 선물했어요.' },
      { veil: 'art/rb-18-orange.png', from: [.82, .32], to: [.18, .84], t: '토끼 인형', say: '맞아요! 분홍 손 친구는 토끼 인형을 주었어요.' }] });
  // EXPRESS 쓰고 재밌게 놀아요 (boss 28 Dec): week 1 = the video; weeks 2-4 = 따라쓰기 with the story's present box.
  // Number 1 = ㄱ ㄴ ㄷ (her Hangul table, 3월). Week 2 = ㄱ, week 3 = ㄴ, week 4 = ㄷ; each week: trace the letter, put only that letter in the
  // story's present box, then 기억에 남는 선물 (gifts that start with the letter; any is right) and write the letter. Gift pictures are emoji STAND-INS.
  g.friends = [{ id: 'leo', n: '레오', pic: 'art/cut-leo.png', fb: '내 마니또는 레오예요! 쉿, 비밀이에요!' }, { id: 'rosie', n: '로지', pic: 'art/cut-rosie.png', fb: '내 마니또는 로지예요! 쉿, 비밀이에요!' },
    { id: 'bunny', n: '토끼', pic: 'art/cut-bunny.png', fb: '내 마니또는 토끼예요! 쉿, 비밀이에요!' }];
  // MANITO frame (boss 28 Dec): week 2 starts by drawing a secret friend, the box is that friend's gift box, week 4 ends with the reveal.
  /* boss 29 Dec NEW 목차: Level A number 1 = the vowels ㅏ ㅓ (was ㄱ ㄴ ㄷ). Week 2 = ㅏ, week 3 = ㅓ, week 4 = both again + the Manito reveal.
     Gift words start with the SOUND 아 / 어 (our picks; they fit March). The voice calls the letters 아 and 어 (tools/make_voice.cjs SPELL). */
  g.write = [
    { type: 'manito', wpic: 'art/ko-03.jpg', word: 'ㅏ', q: '카드를 한 장 뽑아요. 내 비밀 친구는 누구일까요?', fb: '', fbs: g.friends.map(f => f.fb) },
    { type: 'trace', word: 'ㅏ', sayw: '아', e: '✏️', col: '#e0313f', wpic: 'art/ko-03.jpg', q: 'ㅏ를 따라 써 보세요!', fb: '잘 썼어요! 아!' },
    { type: 'box', letter: 'ㅏ', others: ['ㅓ', 'ㅗ', 'ㅜ'], q: '쉿! 마니또의 선물 상자에 ㅏ만 몰래 넣어요!', fb: '잘했어요! ㅏ를 모두 넣었어요.' },
    { type: 'gift', letter: 'ㅏ', name: '아', col: '#e0313f', pic: 'art/ko-03.jpg', q: '마니또에게 어떤 선물을 줄까요?', q2: 'ㅏ를 써서 선물 이름표를 만들어요!', fb: '참 잘했어요!',
      choices: [{ e: '🦋', t: '나비', s: '나비의 아!', r: '아, 나비! 아, 나비!' }, { e: '🎒', t: '가방', s: '가방의 아!', r: '아, 가방! 아, 가방!' }, { e: '💖', t: '마음', s: '마음의 아!', r: '아, 마음! 아, 마음!' }] },
    { type: 'trace', word: 'ㅓ', sayw: '어', e: '✏️', col: '#1f5fd0', wpic: 'art/ko-05.jpg', q: 'ㅓ를 따라 써 보세요!', fb: '잘 썼어요! 어!' },
    { type: 'box', letter: 'ㅓ', others: ['ㅏ', 'ㅗ', 'ㅜ'], q: '쉿! 마니또의 선물 상자에 ㅓ만 몰래 넣어요!', fb: '잘했어요! ㅓ를 모두 넣었어요.' },
    { type: 'gift', letter: 'ㅓ', name: '어', col: '#1f5fd0', pic: 'art/ko-05.jpg', q: '마니또에게 어떤 선물을 줄까요?', q2: 'ㅓ를 써서 선물 이름표를 만들어요!', fb: '참 잘했어요!',
      choices: [{ e: '🪞', t: '거울', s: '거울의 어!', r: '어, 거울! 어, 거울!' }, { e: '🎀', t: '머리핀', s: '머리핀의 어!', r: '어, 머리핀! 어, 머리핀!' }, { e: '🚌', t: '버스', s: '버스의 어!', r: '어, 버스! 어, 버스!' }] },
    { type: 'trace', word: 'ㅏㅓ', sayw: '아, 어', e: '✏️', col: '#e58a00', wpic: 'art/ko-06.jpg', q: 'ㅏ와 ㅓ를 따라 써 보세요!', fb: '잘 썼어요! 아, 어!' },
    { type: 'box', letter: 'ㅏ', also: 'ㅓ', others: ['ㅗ', 'ㅜ', 'ㅡ'], q: '쉿! 마니또의 선물 상자에 ㅏ와 ㅓ를 몰래 넣어요!', fb: '잘했어요! ㅏ와 ㅓ를 모두 넣었어요.' },
    { type: 'reveal', q: '이제 마니또를 공개해요! 선물 상자를 눌러 보세요.', say1: '내 마니또는 바로 너야!', thanks: '와! 고마워!', q2: '선물을 눌러 보세요!', fb: '고마워, 친구야! 친구는 최고의 선물이에요.' }];
  g.weeks = { question: [[0, 1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11], [12, 13, 14, 15, 16, 17, 18]], listen: [[0, 1, 2, 3], [1], [2], [3]], think: [[0, 1], [2, 3], [4, 5], [6, 7]], express: [null, [0, 1, 2, 3], [4, 5, 6], [7, 8, 9]] };
})();

/* LEVEL C number 1 = 문장 부호 (boss 29 Dec, via the user). Week 1 = the video (NOT made: until video/c1a-express.mp4 exists the cover is shown and a
   short introduction is read). Week 2 = . ? !  ·  week 3 = , “ ” …  ·  week 4 = ‘ ’ :  + all the marks mixed.
   Each mark: a 'mark' round (give the bear's sentence its mark, two sentences) and a 'trace' round (write the mark).
   The names and uses of the marks are the boss's words; the sentences about the bear doll are OURS (user 29 Dec: "keep them all"), stand-ins until
   her own 인형 sentences come. head / sub / hole are shown only (not spoken, tools/make_voice.cjs SKIP). */
(() => { const c = window.GBK_MORE.find(s => s.id === 'c1a'), P1 = 'art/c1a-ko-1.jpg', P2 = 'art/c1a-ko-2.jpg', P3 = 'art/c1a-ko-3.jpg';
  const M = (m, head, sub, q, fb, tiles, items, x) => ({ type: 'mark', head, sub, q, fb, tiles, items: items.map(([hole, say, mm]) => ({ hole, say, m: mm || m })), ...x });
  const T = (word, sayw, col, name) => ({ type: 'trace', word, sayw, e: '✏️', col, q: name + ' 따라 써 보세요!', fb: '잘 썼어요! ' + sayw + '!' });
  const W2 = ['.', '?', '!'], W3 = [',', '“”', '…'], W4 = ['‘’', ':', '“”', ','];
  c.express = [{ pic: 'art/c1a-cover.jpg', lines: ['문장 부호를 만나요!', '마침표, 물음표, 느낌표.', '쉼표, 큰따옴표, 줄임표.', '작은따옴표와 쌍점.', '곰 인형과 함께 문장 부호를 배워요!'] }];
  c.write = [
    M('.', '마침표 .', '문장이 끝났을 때 써요', '마침표는 문장이 끝났을 때 써요. 곰 인형의 문장에 마침표를 넣어 주세요!', '잘했어요! 마침표를 잘 넣었어요.', W2, [['나는 곰 인형을 안아요_', '나는 곰 인형을 안아요.'], ['곰 인형은 내 친구예요_', '곰 인형은 내 친구예요.']], { word: '.?!', wpic: P1 }),
    T('.', '마침표', '#e0313f', '마침표를'),
    M('?', '물음표 ?', '궁금한 것을 물을 때 써요', '물음표는 궁금한 것을 물을 때 써요. 곰 인형의 문장에 물음표를 넣어 주세요!', '잘했어요! 물음표를 잘 넣었어요.', W2, [['곰 인형아, 어디 있니_', '곰 인형아, 어디 있니?'], ['너는 무엇을 좋아하니_', '너는 무엇을 좋아하니?']]),
    T('?', '물음표', '#1f5fd0', '물음표를'),
    M('!', '느낌표 !', '놀람이나 기쁨을 나타낼 때 써요', '느낌표는 놀람이나 기쁨을 나타낼 때 써요. 곰 인형의 문장에 느낌표를 넣어 주세요!', '잘했어요! 느낌표를 잘 넣었어요.', W2, [['와_ 곰 인형이다_', '와! 곰 인형이다!'], ['곰 인형아, 사랑해_', '곰 인형아, 사랑해!']]),
    T('!', '느낌표', '#e58a00', '느낌표를'),
    M(',', '쉼표 ,', '잠깐 쉬어 읽을 때 써요', '쉼표는 잠깐 쉬어 읽을 때 써요. 곰 인형의 문장에 쉼표를 넣어 주세요!', '잘했어요! 쉼표를 잘 넣었어요.', W3, [['곰 인형의 눈_ 코_ 입을 만져요.', '곰 인형의 눈, 코, 입을 만져요.'], ['나는 곰 인형_ 할머니와 함께 자요.', '나는 곰 인형, 할머니와 함께 자요.']], { word: ',“”…', wpic: P2 }),
    T(',', '쉼표', '#e0313f', '쉼표를'),
    M('“”', '큰따옴표 “ ”', '다른 사람이 한 말을 나타낼 때 써요', '큰따옴표는 다른 사람이 한 말을 나타낼 때 써요. 곰 인형의 문장에 큰따옴표를 넣어 주세요!', '잘했어요! 큰따옴표를 잘 넣었어요.', W3, [['할머니가 _곰 인형을 꼭 안아 주렴._이라고 말씀하셨어요.', '할머니가 “곰 인형을 꼭 안아 주렴.”이라고 말씀하셨어요.'], ['나는 _곰 인형아, 잘 자._라고 말했어요.', '나는 “곰 인형아, 잘 자.”라고 말했어요.']]),
    T('“”', '큰따옴표', '#1f5fd0', '큰따옴표를'),
    M('…', '줄임표 …', '말을 줄이거나 여운을 남길 때 써요', '줄임표는 말을 줄이거나 여운을 남길 때 써요. 곰 인형의 문장에 줄임표를 넣어 주세요!', '잘했어요! 줄임표를 잘 넣었어요.', W3, [['곰 인형이 어디 갔지_', '곰 인형이 어디 갔지…'], ['그때 갑자기_', '그때 갑자기…']]),
    T('…', '줄임표', '#e58a00', '줄임표를'),
    M('‘’', '작은따옴표 ‘ ’', '특별히 드러내는 말에 써요', '작은따옴표는 특별히 드러내는 말에 써요. 곰 인형의 문장에 작은따옴표를 넣어 주세요!', '잘했어요! 작은따옴표를 잘 넣었어요.', W4, [['내 곰 인형의 이름은 _곰돌이_예요.', '내 곰 인형의 이름은 ‘곰돌이’예요.'], ['나는 _꼬옥_이라는 말을 좋아해요.', '나는 ‘꼬옥’이라는 말을 좋아해요.']], { word: '‘’:', wpic: P3 }),
    T('‘’', '작은따옴표', '#e0313f', '작은따옴표를'),
    M(':', '쌍점 :', '뒤에 설명을 이어 줄 때 써요', '쌍점은 뒤에 설명을 이어 줄 때 써요. 곰 인형의 문장에 쌍점을 넣어 주세요!', '잘했어요! 쌍점을 잘 넣었어요.', W4, [['내가 좋아하는 것_ 곰 인형, 할머니, 그림책', '내가 좋아하는 것: 곰 인형, 할머니, 그림책'], ['곰 인형과 하는 놀이_ 숨바꼭질, 소꿉놀이', '곰 인형과 하는 놀이: 숨바꼭질, 소꿉놀이']]),
    T(':', '쌍점', '#1f5fd0', '쌍점을'),
    M('.', '문장 부호 놀이', '알맞은 문장 부호를 찾아 주세요', '곰 인형이 문장 부호를 잃어버렸어요. 알맞은 문장 부호를 찾아 주세요!', '고마워요! 곰 인형이 문장 부호를 모두 찾았어요.', ['.', '?', '!', ','],
      [['곰 인형은 내 친구예요_', '곰 인형은 내 친구예요.', '.'], ['너는 무엇을 좋아하니_', '너는 무엇을 좋아하니?', '?'], ['곰 인형아, 사랑해_', '곰 인형아, 사랑해!', '!'], ['나는 곰 인형_ 할머니와 함께 자요.', '나는 곰 인형, 할머니와 함께 자요.', ',']])];
  c.weeks = { ...(c.weeks || {}), express: [null, [0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11], [12, 13, 14, 15, 16]] };
})();

// 1 Jan 2027 (user): Level B - 1 has a GIVEN song video for its 한글 lesson (받침 이응): video/b1-express.mp4 = the whole Express step for now (no weeks, no activities yet).
(() => { const b = window.GBK_MORE.find(s => s.id === 'b1'); b.express = [{ pic: b.cover, lines: [] }]; })();
