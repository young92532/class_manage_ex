// 초등 6학년(예비 중1) 맞춤 영단어 데이터베이스
// 난이도: basic(초등 기초), core(초등 핵심), bridge(예비 중1)

window.WQ = window.WQ || {};
window.WQ.CHAPTERS = [
  {
    id: 'ch1',
    title: '학교생활과 공부',
    level: 'basic',
    levelLabel: '초등 기초',
    icon: '🏫',
    description: '교실, 수업, 시험과 관련된 필수 단어'
  },
  {
    id: 'ch2',
    title: '감정과 성격',
    level: 'basic',
    levelLabel: '초등 기초',
    icon: '🎭',
    description: '기분과 성격을 표현하는 형용사'
  },
  {
    id: 'ch3',
    title: '자주 쓰는 일상 동사',
    level: 'core',
    levelLabel: '초등 핵심',
    icon: '⚡',
    description: '매일 쓰는 핵심 동작 및 상태 동사'
  },
  {
    id: 'ch4',
    title: '자연과 과학',
    level: 'core',
    levelLabel: '초등 핵심',
    icon: '🌍',
    description: '지구, 날씨, 과학 탐구 어휘'
  },
  {
    id: 'ch5',
    title: '중학 교과 필수 명사',
    level: 'bridge',
    levelLabel: '예비 중1',
    icon: '🚀',
    description: '중학교 1학년 교과서 빈출 핵심 명사'
  },
  {
    id: 'ch6',
    title: '예비 중1 핵심 동사·형용사',
    level: 'bridge',
    levelLabel: '예비 중1',
    icon: '💎',
    description: '독해와 서술형에 꼭 필요한 심화 어휘'
  }
];

window.WQ.WORDS = [
  // Ch1: 학교생활과 공부 (basic)
  { id: 'w01', chapterId: 'ch1', word: 'subject', pos: '명사', meaning: '과목, 주제', example: 'My favorite subject is science.', exampleKo: '내가 가장 좋아하는 과목은 과학이다.', icon: '📚' },
  { id: 'w02', chapterId: 'ch1', word: 'homework', pos: '명사', meaning: '숙제', example: 'I finished my homework before dinner.', exampleKo: '나는 저녁 식사 전에 숙제를 끝냈다.', icon: '📝' },
  { id: 'w03', chapterId: 'ch1', word: 'library', pos: '명사', meaning: '도서관', example: 'Let us study together at the library.', exampleKo: '도서관에서 함께 공부하자.', icon: '🏛️' },
  { id: 'w04', chapterId: 'ch1', word: 'question', pos: '명사', meaning: '질문, 문제', example: 'Raise your hand if you have a question.', exampleKo: '질문이 있으면 손을 드세요.', icon: '❓' },
  { id: 'w05', chapterId: 'ch1', word: 'answer', pos: '명사/동사', meaning: '대답, 정답', example: 'She knew the right answer.', exampleKo: '그녀는 올바른 정답을 알고 있었다.', icon: '💡' },
  { id: 'w06', chapterId: 'ch1', word: 'practice', pos: '동사/명사', meaning: '연습하다, 연습', example: 'You need to practice speaking English.', exampleKo: '너는 영어 말하기를 연습할 필요가 있다.', icon: '🎯' },
  { id: 'w07', chapterId: 'ch1', word: 'grade', pos: '명사', meaning: '학년, 성적', example: 'I am in the sixth grade.', exampleKo: '나는 6학년이다.', icon: '🎓' },
  { id: 'w08', chapterId: 'ch1', word: 'uniform', pos: '명사', meaning: '교복, 제복', example: 'Middle school students wear a uniform.', exampleKo: '중학생들은 교복을 입는다.', icon: '👔' },
  { id: 'w09', chapterId: 'ch1', word: 'schedule', pos: '명사', meaning: '시간표, 일정', example: 'Check your class schedule for Monday.', exampleKo: '월요일 수업 시간표를 확인해라.', icon: '📅' },
  { id: 'w10', chapterId: 'ch1', word: 'notebook', pos: '명사', meaning: '공책, 노트', example: 'Write down the new words in your notebook.', exampleKo: '새 단어들을 공책에 적어라.', icon: '📓' },

  // Ch2: 감정과 성격 (basic)
  { id: 'w11', chapterId: 'ch2', word: 'excited', pos: '형용사', meaning: '신난, 들뜬', example: 'We are excited about the school trip.', exampleKo: '우리는 수학여행 때문에 신이 났다.', icon: '🤩' },
  { id: 'w12', chapterId: 'ch2', word: 'nervous', pos: '형용사', meaning: '긴장한, 불안한', example: 'He felt nervous before the speech.', exampleKo: '그는 발표 전에 긴장감을 느꼈다.', icon: '😰' },
  { id: 'w13', chapterId: 'ch2', word: 'friendly', pos: '형용사', meaning: '친절한, 다정한', example: 'Our new classmate is very friendly.', exampleKo: '우리 새 반 친구는 매우 친절하다.', icon: '😊' },
  { id: 'w14', chapterId: 'ch2', word: 'brave', pos: '형용사', meaning: '용감한', example: 'The brave firefighter saved the cat.', exampleKo: '용감한 소방관이 고양이를 구했다.', icon: '🦁' },
  { id: 'w15', chapterId: 'ch2', word: 'honest', pos: '형용사', meaning: '정직한, 솔직한', example: 'Thank you for being honest with me.', exampleKo: '나에게 솔직하게 말해줘서 고마워.', icon: '🤝' },
  { id: 'w16', chapterId: 'ch2', word: 'proud', pos: '형용사', meaning: '자랑스러운', example: 'I am so proud of your hard work.', exampleKo: '너의 노력이 정말 자랑스럽다.', icon: '🏆' },
  { id: 'w17', chapterId: 'ch2', word: 'bored', pos: '형용사', meaning: '지루해하는', example: 'I got bored waiting for the bus.', exampleKo: '버스를 기다리다가 지루해졌다.', icon: '🥱' },
  { id: 'w18', chapterId: 'ch2', word: 'polite', pos: '형용사', meaning: '예의 바른', example: 'It is polite to say thank you.', exampleKo: '고맙다고 말하는 것은 예의 바른 행동이다.', icon: '🙇' },
  { id: 'w19', chapterId: 'ch2', word: 'curious', pos: '형용사', meaning: '호기심이 많은', example: 'Cats are very curious animals.', exampleKo: '고양이는 호기심이 매우 많은 동물이다.', icon: '🔍' },
  { id: 'w20', chapterId: 'ch2', word: 'cheerful', pos: '형용사', meaning: '명랑한, 쾌활한', example: 'Her cheerful smile made me happy.', exampleKo: '그녀의 명랑한 미소가 나를 행복하게 했다.', icon: '🌞' },

  // Ch3: 자주 쓰는 일상 동사 (core)
  { id: 'w21', chapterId: 'ch3', word: 'remember', pos: '동사', meaning: '기억하다', example: 'Please remember to bring your umbrella.', exampleKo: '우산 가져오는 것을 꼭 기억해라.', icon: '🧠' },
  { id: 'w22', chapterId: 'ch3', word: 'forget', pos: '동사', meaning: '잊어버리다', example: 'Do not forget your promise.', exampleKo: '네 약속을 잊지 마라.', icon: '💭' },
  { id: 'w23', chapterId: 'ch3', word: 'decide', pos: '동사', meaning: '결정하다', example: 'We decided to go camping this weekend.', exampleKo: '우리는 이번 주말에 캠핑을 가기로 결정했다.', icon: '⚖️' },
  { id: 'w24', chapterId: 'ch3', word: 'choose', pos: '동사', meaning: '고르다, 선택하다', example: 'Choose one card from the deck.', exampleKo: '카드 덱에서 한 장을 골라라.', icon: '👆' },
  { id: 'w25', chapterId: 'ch3', word: 'borrow', pos: '동사', meaning: '빌리다', example: 'May I borrow your eraser?', exampleKo: '지우개 좀 빌려도 될까요?', icon: '🤲' },
  { id: 'w26', chapterId: 'ch3', word: 'arrive', pos: '동사', meaning: '도착하다', example: 'The train will arrive at ten.', exampleKo: '기차는 10시에 도착할 것이다.', icon: '🚉' },
  { id: 'w27', chapterId: 'ch3', word: 'prepare', pos: '동사', meaning: '준비하다', example: 'Let us prepare for the final test.', exampleKo: '기말고사를 준비하자.', icon: '🎒' },
  { id: 'w28', chapterId: 'ch3', word: 'explain', pos: '동사', meaning: '설명하다', example: 'Can you explain this rule again?', exampleKo: '이 규칙을 다시 설명해 줄 수 있니?', icon: '🗣️' },
  { id: 'w29', chapterId: 'ch3', word: 'believe', pos: '동사', meaning: '믿다', example: 'I believe you can do it.', exampleKo: '나는 네가 해낼 수 있다고 믿는다.', icon: '✨' },
  { id: 'w30', chapterId: 'ch3', word: 'promise', pos: '동사/명사', meaning: '약속하다, 약속', example: 'I promise I will be on time.', exampleKo: '제시간에 오겠다고 약속할게.', icon: '🤙' },

  // Ch4: 자연과 과학 (core)
  { id: 'w31', chapterId: 'ch4', word: 'planet', pos: '명사', meaning: '행성', example: 'Earth is the third planet from the sun.', exampleKo: '지구는 태양에서 세 번째 행성이다.', icon: '🪐' },
  { id: 'w32', chapterId: 'ch4', word: 'weather', pos: '명사', meaning: '날씨', example: 'The weather is sunny and warm today.', exampleKo: '오늘 날씨는 맑고 따뜻하다.', icon: '⛅' },
  { id: 'w33', chapterId: 'ch4', word: 'forest', pos: '명사', meaning: '숲', example: 'Many wild animals live in the forest.', exampleKo: '많은 야생 동물이 숲에 산다.', icon: '🌲' },
  { id: 'w34', chapterId: 'ch4', word: 'ocean', pos: '명사', meaning: '대양, 큰 바다', example: 'Whales swim across the deep ocean.', exampleKo: '고래들은 깊은 바다를 헤엄쳐 건넌다.', icon: '🌊' },
  { id: 'w35', chapterId: 'ch4', word: 'energy', pos: '명사', meaning: '에너지, 힘', example: 'We can get energy from sunlight.', exampleKo: '우리는 햇빛으로부터 에너지를 얻을 수 있다.', icon: '🔋' },
  { id: 'w36', chapterId: 'ch4', word: 'recycle', pos: '동사', meaning: '재활용하다', example: 'We should recycle paper and plastic.', exampleKo: '우리는 종이와 플라스틱을 재활용해야 한다.', icon: '♻️' },
  { id: 'w37', chapterId: 'ch4', word: 'protect', pos: '동사', meaning: '보호하다', example: 'Let us protect nature for the future.', exampleKo: '미래를 위해 자연을 보호하자.', icon: '🛡️' },
  { id: 'w38', chapterId: 'ch4', word: 'season', pos: '명사', meaning: '계절', example: 'Autumn is my favorite season.', exampleKo: '가을은 내가 가장 좋아하는 계절이다.', icon: '🍂' },
  { id: 'w39', chapterId: 'ch4', word: 'shadow', pos: '명사', meaning: '그림자', example: 'My shadow grows longer in the afternoon.', exampleKo: '내 그림자는 오후에 더 길어진다.', icon: '👤' },
  { id: 'w40', chapterId: 'ch4', word: 'island', pos: '명사', meaning: '섬', example: 'Jeju is a famous island in Korea.', exampleKo: '제주는 한국의 유명한 섬이다.', icon: '🏝️' },

  // Ch5: 중학 교과 필수 명사 (bridge)
  { id: 'w41', chapterId: 'ch5', word: 'culture', pos: '명사', meaning: '문화', example: 'I love learning about world culture.', exampleKo: '나는 세계 문화에 대해 배우는 것을 좋아한다.', icon: '🎎' },
  { id: 'w42', chapterId: 'ch5', word: 'opinion', pos: '명사', meaning: '의견', example: 'Everyone has a different opinion.', exampleKo: '모두가 서로 다른 의견을 가지고 있다.', icon: '💬' },
  { id: 'w43', chapterId: 'ch5', word: 'habit', pos: '명사', meaning: '습관', example: 'Reading every day is a good habit.', exampleKo: '매일 독서하는 것은 좋은 습관이다.', icon: '⏰' },
  { id: 'w44', chapterId: 'ch5', word: 'future', pos: '명사', meaning: '미래', example: 'What do you want to be in the future?', exampleKo: '미래에 무엇이 되고 싶니?', icon: '🔮' },
  { id: 'w45', chapterId: 'ch5', word: 'health', pos: '명사', meaning: '건강', example: 'Good sleep is important for your health.', exampleKo: '충분한 수면은 건강에 중요하다.', icon: '❤️' },
  { id: 'w46', chapterId: 'ch5', word: 'reason', pos: '명사', meaning: '이유, 원인', example: 'Tell me the reason why you are late.', exampleKo: '네가 늦은 이유를 말해줘.', icon: '📌' },
  { id: 'w47', chapterId: 'ch5', word: 'effort', pos: '명사', meaning: '노력', example: 'Success comes from steady effort.', exampleKo: '성공은 꾸준한 노력에서 온다.', icon: '💪' },
  { id: 'w48', chapterId: 'ch5', word: 'chance', pos: '명사', meaning: '기회, 가능성', example: 'Do not miss this great chance.', exampleKo: '이 좋은 기회를 놓치지 마라.', icon: '🍀' },
  { id: 'w49', chapterId: 'ch5', word: 'problem', pos: '명사', meaning: '문제', example: 'We can solve the problem together.', exampleKo: '우리는 함께 그 문제를 해결할 수 있다.', icon: '🧩' },
  { id: 'w50', chapterId: 'ch5', word: 'goal', pos: '명사', meaning: '목표, 골', example: 'My goal is to learn ten words a day.', exampleKo: '내 목표는 하루에 단어 10개를 외우는 것이다.', icon: '🥅' },

  // Ch6: 예비 중1 핵심 동사·형용사 (bridge)
  { id: 'w51', chapterId: 'ch6', word: 'improve', pos: '동사', meaning: '향상시키다, 나아지다', example: 'Practice will improve your English skills.', exampleKo: '연습은 너의 영어 실력을 향상시킬 것이다.', icon: '📈' },
  { id: 'w52', chapterId: 'ch6', word: 'discover', pos: '동사', meaning: '발견하다', example: 'Scientists discover new things every year.', exampleKo: '과학자들은 매년 새로운 것들을 발견한다.', icon: '🔭' },
  { id: 'w53', chapterId: 'ch6', word: 'imagine', pos: '동사', meaning: '상상하다', example: 'Imagine living on another planet.', exampleKo: '다른 행성에 사는 것을 상상해 봐.', icon: '🦄' },
  { id: 'w54', chapterId: 'ch6', word: 'share', pos: '동사', meaning: '공유하다, 나누다', example: 'Let us share our ideas with the class.', exampleKo: '우리의 아이디어를 반 친구들과 나누자.', icon: '🤲' },
  { id: 'w55', chapterId: 'ch6', word: 'create', pos: '동사', meaning: '만들어 내다, 창조하다', example: 'You can create your own story.', exampleKo: '너만의 이야기를 만들어 낼 수 있다.', icon: '🎨' },
  { id: 'w56', chapterId: 'ch6', word: 'important', pos: '형용사', meaning: '중요한', example: 'Water is very important for all life.', exampleKo: '물은 모든 생명에게 매우 중요하다.', icon: '⭐' },
  { id: 'w57', chapterId: 'ch6', word: 'different', pos: '형용사', meaning: '다른', example: 'We like different kinds of music.', exampleKo: '우리는 서로 다른 종류의 음악을 좋아한다.', icon: '🔀' },
  { id: 'w58', chapterId: 'ch6', word: 'possible', pos: '형용사', meaning: '가능한', example: 'Nothing is impossible if you try.', exampleKo: '노력한다면 불가능한 것은 없다.', icon: '✅' },
  { id: 'w59', chapterId: 'ch6', word: 'useful', pos: '형용사', meaning: '유용한, 쓸모 있는', example: 'This dictionary app is very useful.', exampleKo: '이 사전 앱은 매우 유용하다.', icon: '🛠️' },
  { id: 'w60', chapterId: 'ch6', word: 'popular', pos: '형용사', meaning: '인기 있는', example: 'Soccer is popular all around the world.', exampleKo: '축구는 전 세계적으로 인기가 많다.', icon: '🔥' }
];

window.WQ.BADGES = [
  { id: 'first_step', name: '첫 발걸음', desc: '첫 번째 단어 세트 완료', icon: '🌱' },
  { id: 'streak_3', name: '작심삼일 돌파', desc: '3일 연속 학습 달성', icon: '🔥' },
  { id: 'words_20', name: '단어 수집가', desc: '누적 20단어 암기 완료', icon: '📘' },
  { id: 'perfect_quiz', name: '스피드 퀴즈왕', desc: '스피드 퀴즈 만점 달성', icon: '⚡' },
  { id: 'bridge_ready', name: '예비 중1 마스터', desc: '예비 중1 챕터 완료', icon: '🚀' }
];
