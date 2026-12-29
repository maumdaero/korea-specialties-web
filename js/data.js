// 대한민국 팔도 특산물 · 판매처 · 계절별 찾기 · 농어촌 체험장 통합 데이터

export const REGIONS = [
  { id: 'all', name: '전국', shortName: '전국', desc: '대한민국 팔도 전역' },
  { id: 'gyeonggi', name: '경기·인천', shortName: '경기', desc: '이천·여주·강화·안성' },
  { id: 'gangwon', name: '강원', shortName: '강원', desc: '횡성·평창·양양·속초' },
  { id: 'chungbuk', name: '충북', shortName: '충북', desc: '충주·영동·괴산·단양' },
  { id: 'chungnam', name: '충남·세종', shortName: '충남', desc: '논산·금산·서산·부여' },
  { id: 'jeonbuk', name: '전북', shortName: '전북', desc: '고창·순창·남원·부안' },
  { id: 'jeonnam', name: '전남·광주', shortName: '전남', desc: '보성·완도·영광·나주' },
  { id: 'gyeongbuk', name: '경북·대구', shortName: '경북', desc: '청송·영덕·성주·의성' },
  { id: 'gyeongnam', name: '경남·부산·울산', shortName: '경남', desc: '통영·하동·산청·밀양' },
  { id: 'jeju', name: '제주', shortName: '제주', desc: '서귀포·제주시·우도' }
];

export const SEASONS = [
  { id: 'all', name: '전체 계절', months: '1~12월', icon: '🌿', accent: '#1F4E3D' },
  { id: 'spring', name: '봄', months: '3~5월', icon: '🌸', accent: '#D46A84' },
  { id: 'summer', name: '여름', months: '6~8월', icon: '☀️', accent: '#2D8A68' },
  { id: 'autumn', name: '가을', months: '9~11월', icon: '🍂', accent: '#C86D2D' },
  { id: 'winter', name: '겨울', months: '12~2월', icon: '❄️', accent: '#3B6E9C' }
];

export const CATEGORIES = [
  { id: 'all', name: '전체 품목' },
  { id: '과일·채소', name: '과일·채소' },
  { id: '축산물', name: '축산물' },
  { id: '수산물', name: '수산물' },
  { id: '곡류·특용작물', name: '곡류·특용작물' },
  { id: '가공·전통식품', name: '가공·전통식품' }
];

export const SPECIALTIES = [
  {
    id: 'jeju-hallabong',
    name: '제주 한라봉 · 노지감귤',
    regionId: 'jeju',
    regionName: '제주',
    origin: '제주특별자치도 서귀포시 · 제주시 일대',
    category: '과일·채소',
    seasons: ['winter', 'spring'],
    peakMonths: '11월 ~ 3월',
    isCurrentPeak: true,
    image: 'assets/images/hallabong.jpg',
    tagline: '제주의 해풍과 화산회토가 키워낸 진한 당도와 향기',
    description:
      '서귀포의 따뜻한 일조량과 배수가 뛰어난 화산회토에서 자라 당도와 산미의 조화가 뛰어납니다. 겨울철 비타민 C가 풍부해 대표 제철 과일로 사랑받습니다.',
    certification: '지리적 표시 제4호 (제주감귤)',
    priceMin: 18000,
    priceSummary: '한라봉 3kg 28,000 ~ 38,000원',
    prices: [
      { label: '노지감귤 가정용 5kg (로얄과)', price: '18,000 ~ 24,000원' },
      { label: '서귀포 한라봉 3kg (선물용)', price: '28,000 ~ 38,000원' },
      { label: '레드향 · 천혜향 3kg (특품)', price: '33,000 ~ 45,000원' }
    ],
    sellers: [
      {
        type: '지자체 공식몰',
        name: '서귀포in정 (서귀포시 공식 쇼핑몰)',
        phone: '064-733-3122',
        url: 'https://www.seogwipoinjeong.com',
        note: '서귀포시 인증 고당도 감귤 산지 직송'
      },
      {
        type: '지역 농협',
        name: '제주감귤농업협동조합 (감협 하나로마트)',
        phone: '064-720-2114',
        url: 'https://www.jejugamgyul.co.kr',
        note: '비파괴 당도선별 공동출하 상품 판매'
      },
      {
        type: '지자체 문의',
        name: '서귀포시 감귤농정과',
        phone: '064-760-2691',
        url: 'https://www.seogwipo.go.kr',
        note: '직거래 장터 및 체험농장 안내'
      }
    ],
    storageTip: '서늘하고 통풍이 잘되는 곳(5~10℃)에서 2~3일 후숙하면 신맛이 줄고 당도가 더욱 높아집니다.'
  },
  {
    id: 'hoengseong-hanwoo',
    name: '횡성 한우',
    regionId: 'gangwon',
    regionName: '강원',
    origin: '강원특별자치도 횡성군 일대',
    category: '축산물',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakMonths: '사계절 (명절·겨울 인기)',
    isCurrentPeak: true,
    image: 'assets/images/hanwoo.jpg',
    tagline: '맑은 물과 큰 일교차, 엄격한 군수 품질인증 명품 한우',
    description:
      '청정 산간 지역의 맑은 물과 자연환경 속에서 전용 사육 프로그램으로 길러내어 육즙이 풍부하고 마블링이 섬세합니다. 횡성군수 품질인증제로 안심하고 구매할 수 있습니다.',
    certification: '지리적 표시 단체표장 · 횡성군수 품질인증',
    priceMin: 15500,
    priceSummary: '1++ 등심 100g 15,500 ~ 18,000원',
    prices: [
      { label: '1++등급 등심 · 채끝 (100g)', price: '15,500 ~ 18,000원' },
      { label: '1+등급 불고기 · 국거리 (500g)', price: '26,000 ~ 32,000원' },
      { label: '명품 구이 선물세트 (1.2kg)', price: '165,000 ~ 225,000원' }
    ],
    sellers: [
      {
        type: '지역 축협',
        name: '횡성축산업협동조합 (횡성축협한우)',
        phone: '033-343-3481',
        url: 'https://www.hshanwoo.com',
        note: '축협 직영 한우프라자 및 온라인 산지직송'
      },
      {
        type: '지자체 공식몰',
        name: '강원더몰 (강원특별자치도 공식몰)',
        phone: '033-749-3360',
        url: 'https://gwdmall.kr',
        note: '강원도 인증 특산물 및 할인 기획전'
      },
      {
        type: '지자체 문의',
        name: '횡성군청 축산과 (한우유통팀)',
        phone: '033-340-2300',
        url: 'https://www.hsg.go.kr',
        note: '횡성한우축제 및 인증 판매점 안내'
      }
    ],
    storageTip: '냉장(0~4℃) 상태에서 진공포장 보관하며, 굽기 20분 전 실온에 두면 육즙 손실을 줄일 수 있습니다.'
  },
  {
    id: 'yeongdeok-snowcrab',
    name: '영덕 대게',
    regionId: 'gyeongbuk',
    regionName: '경북·대구',
    origin: '경상북도 영덕군 강구항 · 축산항 일대',
    category: '수산물',
    seasons: ['winter', 'spring'],
    peakMonths: '12월 ~ 5월 (2~3월 최성기)',
    isCurrentPeak: true,
    image: 'assets/images/snowcrab.jpg',
    tagline: '동해 청정 심해의 담백하고 쫄깃한 겨울 바다의 왕',
    description:
      '영덕 연안의 깨끗한 모래 바닥과 찬 해류에서 자라 다리 살이 꽉 차고 단맛이 뛰어납니다. 특히 살수율이 80% 이상인 ‘박달대게’는 별도 완장이 부착되어 출하됩니다.',
    certification: '지리적 표시 단체표장 (영덕대게)',
    priceMin: 48000,
    priceSummary: '1마리 48,000 ~ 135,000원',
    prices: [
      { label: '일반 영덕대게 (중/1마리)', price: '48,000 ~ 72,000원' },
      { label: '완장 박달대게 (800g~1kg/1마리)', price: '95,000 ~ 145,000원' },
      { label: '홍게 (붉은대게 3kg/6~8마리)', price: '39,000 ~ 55,000원' }
    ],
    sellers: [
      {
        type: '지역 수협',
        name: '강구수산업협동조합 위판장·직판장',
        phone: '054-733-5111',
        url: 'https://ganggu.suhyup.co.kr',
        note: '매일 새벽 경매 직송 및 시세 문의 가능'
      },
      {
        type: '지자체 공식몰',
        name: '사이소 (경상북도 공식 농특산물 쇼핑몰)',
        phone: '054-850-5600',
        url: 'https://www.cyso.co.kr',
        note: '경북도 인증 수산물 및 제철 기획전'
      },
      {
        type: '지자체 문의',
        name: '영덕군청 해양수산과',
        phone: '054-730-6291',
        url: 'https://www.yd.go.kr',
        note: '영덕대게축제 및 어촌계 직판장 안내'
      }
    ],
    storageTip: '활대게는 수령 당일 배가 위로 향하게 찜기에 올려 20분 찌고 5분 뜸을 들이면 내장이 흐르지 않습니다.'
  },
  {
    id: 'nonsan-strawberry',
    name: '논산 설향 딸기',
    regionId: 'chungnam',
    regionName: '충남·세종',
    origin: '충청남도 논산시 부적면 · 광석면 · 성동면 일대',
    category: '과일·채소',
    seasons: ['winter', 'spring'],
    peakMonths: '12월 ~ 4월',
    isCurrentPeak: true,
    image: 'assets/images/strawberry.jpg',
    tagline: '전국 최대 딸기 주산지, 과즙 가득한 명품 설향·킹스베리',
    description:
      '비옥한 논산 평야와 맑은 지하수로 재배하여 과육이 부드럽고 상큼한 단맛이 일품입니다. 겨울철 첫 수확 딸기가 가장 단단하고 당도가 높습니다.',
    certification: '농산물 우수관리(GAP) 인증 주산지',
    priceMin: 18000,
    priceSummary: '설향 특품 1kg 18,000 ~ 26,000원',
    prices: [
      { label: '설향 딸기 특품 1kg (2팩)', price: '18,000 ~ 26,000원' },
      { label: '비타베리 고당도 1kg', price: '24,000 ~ 31,000원' },
      { label: '킹스베리 대형과 1kg (선물용)', price: '29,000 ~ 38,000원' }
    ],
    sellers: [
      {
        type: '지역 농협',
        name: '논산농협 조합공동사업법인 (예스민)',
        phone: '041-735-8801',
        url: 'https://www.yesmin.kr',
        note: '당일 새벽 수확 딸기 공동선별 출하'
      },
      {
        type: '지자체 공식몰',
        name: '농사랑 (충청남도 공식 온라인 쇼핑몰)',
        phone: '041-635-1717',
        url: 'https://www.nongsarang.co.kr',
        note: '충남 농가 직송 및 제철 딸기 특가'
      },
      {
        type: '지자체 문의',
        name: '논산시 농업기술센터 딸기팀',
        phone: '041-746-8381',
        url: 'https://www.nonsan.go.kr',
        note: '논산딸기축제 및 체험농장 연결'
      }
    ],
    storageTip: '씻지 않은 상태로 키친타월을 깐 밀폐용기에 담아 냉장 보관하고, 먹기 직전 꼭지를 떼지 않고 흐르는 물에 30초 내로 헹굽니다.'
  },
  {
    id: 'tongyeong-oyster',
    name: '통영 생굴',
    regionId: 'gyeongnam',
    regionName: '경남·부산·울산',
    origin: '경상남도 통영시 한려수도 청정해역',
    category: '수산물',
    seasons: ['winter', 'autumn'],
    peakMonths: '11월 ~ 3월',
    isCurrentPeak: true,
    image: 'assets/images/oyster.jpg',
    tagline: '미국 FDA 인증 청정해역에서 키운 바다의 우유',
    description:
      '남해 한려수도의 풍부한 플랑크톤과 조류 덕분에 알이 통통하고 바다 향이 진합니다. 겨울철 김장용 생굴부터 석화구이까지 활용도가 높습니다.',
    certification: '지리적 표시 단체표장 · FDA 지정 청정해역',
    priceMin: 16000,
    priceSummary: '생굴 1kg 16,000 ~ 23,000원',
    prices: [
      { label: '통영 깐 생굴 1kg (당일작업)', price: '16,000 ~ 23,000원' },
      { label: '각굴 (석화) 5kg 박스', price: '17,000 ~ 24,000원' },
      { label: '하프쉘 (반각굴) 20미 세트', price: '22,000 ~ 29,000원' }
    ],
    sellers: [
      {
        type: '지역 수협',
        name: '굴수하식수산업협동조합',
        phone: '055-645-4511',
        url: 'https://www.gulsuhyup.or.kr',
        note: '수협 공식 위판장 및 직매장 운영'
      },
      {
        type: '지자체 공식몰',
        name: 'e경남몰 (경상남도 공식 쇼핑몰)',
        phone: '055-249-8070',
        url: 'https://egnmall.kr',
        note: '경남 인증 수산물 산지직송'
      },
      {
        type: '지자체 문의',
        name: '통영시청 수산과',
        phone: '055-650-5110',
        url: 'https://www.tongyeong.go.kr',
        note: '한려수도 굴축제 및 어촌계 안내'
      }
    ],
    storageTip: '생굴은 굵은 소금물에 살살 흔들어 씻은 뒤 냉장 보관하고 2일 이내 섭취하는 것이 가장 신선합니다.'
  },
  {
    id: 'cheongsong-apple',
    name: '청송 꿀사과',
    regionId: 'gyeongbuk',
    regionName: '경북·대구',
    origin: '경상북도 청송군 부남면 · 현동면 · 주왕산면 일대',
    category: '과일·채소',
    seasons: ['autumn', 'winter'],
    peakMonths: '10월 ~ 1월',
    isCurrentPeak: true,
    image: 'assets/images/apple.jpg',
    tagline: '해발 250m 이상 청정 산간의 큰 일교차가 빚은 아삭한 꿀사과',
    description:
      '낮과 밤의 기온 차가 크고 일조량이 풍부해 과육이 치밀하고 아삭하며 당도가 매우 높습니다. 부사(후지) 품종은 저장성도 우수해 겨울까지 아삭하게 즐길 수 있습니다.',
    certification: '지리적 표시 제94호 (청송사과)',
    priceMin: 28000,
    priceSummary: '가정용 5kg 28,000 ~ 38,000원',
    prices: [
      { label: '청송 부사 가정용 5kg', price: '28,000 ~ 38,000원' },
      { label: '청송 꿀사과 선물용 특품 5kg', price: '44,000 ~ 59,000원' },
      { label: '황금사과 (시나노골드) 3kg', price: '29,000 ~ 37,000원' }
    ],
    sellers: [
      {
        type: '지자체 공식몰',
        name: '청송몰 · 청송사과유통공사',
        phone: '054-874-9600',
        url: 'https://www.csapple.co.kr',
        note: '청송군 출자 유통센터 비파괴 당도선별'
      },
      {
        type: '지역 농협',
        name: '청송농협 농산물산지유통센터(APC)',
        phone: '054-873-2041',
        url: 'https://www.cyso.co.kr',
        note: '농협 직거래 및 하나로마트 공급'
      },
      {
        type: '지자체 문의',
        name: '청송군청 농정과',
        phone: '054-870-6281',
        url: 'https://www.cs.go.kr',
        note: '청송사과축제 및 농가 직판 안내'
      }
    ],
    storageTip: '사과는 에틸렌 가스를 배출하므로 다른 과일과 분리해 비닐팩에 개별 밀봉하여 김치냉장고(0~2℃)에 보관하세요.'
  },
  {
    id: 'boseong-greentea',
    name: '보성 녹차',
    regionId: 'jeonnam',
    regionName: '전남·광주',
    origin: '전라남도 보성군 보성읍 · 회천면 계단식 다원',
    category: '곡류·특용작물',
    seasons: ['spring', 'summer'],
    peakMonths: '4월 하순 ~ 6월 (햇차)',
    isCurrentPeak: false,
    image: 'assets/images/greentea.jpg',
    tagline: '바다 안개와 산간 안개가 어우러진 대한민국 1호 지리적표시 명차',
    description:
      '온화한 해양성 기후와 풍부한 강수량, 약산성 토양에서 자란 어린 찻잎을 정성껏 덖어 구수하고 깔끔한 감칠맛을 냅니다. 곡우 전 따는 우전차가 최고급으로 꼽힙니다.',
    certification: '지리적 표시 제1호 (보성녹차)',
    priceMin: 22000,
    priceSummary: '세작 80g 22,000 ~ 34,000원',
    prices: [
      { label: '보성 우전 햇차 (40g 캔)', price: '38,000 ~ 55,000원' },
      { label: '유기농 세작 녹차 (80g)', price: '22,000 ~ 34,000원' },
      { label: '말차 · 가루녹차 (100g)', price: '16,000 ~ 24,000원' }
    ],
    sellers: [
      {
        type: '지자체 공식몰',
        name: '보성몰 · 남도장터 (전남 공식몰)',
        phone: '061-850-5441',
        url: 'https://www.boseongmall.co.kr',
        note: '보성군 인증 유기농 다원 직송'
      },
      {
        type: '지역 농협',
        name: '보성농협 녹차유통사업소',
        phone: '061-852-2061',
        url: 'https://jnmall.kr',
        note: '농협 수매 유기농 찻잎 가공품'
      },
      {
        type: '생산자 조합',
        name: '보성차생산자조합',
        phone: '061-852-2593',
        url: 'https://www.boseong.go.kr',
        note: '다원별 햇차 예약 및 시음 안내'
      }
    ],
    storageTip: '녹차는 습기와 빛, 냄새에 민감하므로 밀폐 용기에 담아 서늘하고 어두운 곳 또는 냉동 보관하세요.'
  },
  {
    id: 'wando-abalone',
    name: '완도 활전복',
    regionId: 'jeonnam',
    regionName: '전남·광주',
    origin: '전라남도 완도군 노화도 · 보길도 · 소안도 일대',
    category: '수산물',
    seasons: ['summer', 'autumn', 'spring', 'winter'],
    peakMonths: '6월 ~ 9월 (여름 보양식 최성기)',
    isCurrentPeak: false,
    image: 'assets/images/abalone.jpg',
    tagline: '청정 해역의 다시마와 미역만 먹고 자란 전국 생산량 70%의 명품 전복',
    description:
      '맥반석 지질의 완도 앞바다에서 자연산 다시마와 미역을 먹고 자라 육질이 탱탱하고 영양가가 높습니다. 산소포장으로 집까지 살아있는 상태로 배송됩니다.',
    certification: '지리적 표시 제2호 (완도전복)',
    priceMin: 36000,
    priceSummary: '중대 1kg(10~11미) 36,000 ~ 46,000원',
    prices: [
      { label: '중소 전복 1kg (14~16미 / 탕·죽용)', price: '28,000 ~ 35,000원' },
      { label: '중대 전복 1kg (10~11미 / 구이·회용)', price: '36,000 ~ 46,000원' },
      { label: '특대 선물용 1kg (7~8미)', price: '54,000 ~ 68,000원' }
    ],
    sellers: [
      {
        type: '지역 수협',
        name: '완도금일수산업협동조합',
        phone: '061-554-2004',
        url: 'https://wando.suhyup.co.kr',
        note: '산지 직송 산소포장 당일 발송'
      },
      {
        type: '지자체 공식몰',
        name: '완도군이숍 · 남도장터',
        phone: '061-550-5571',
        url: 'https://www.wandofood.go.kr',
        note: '완도군 직영 특산물 쇼핑몰'
      },
      {
        type: '생산자 협회',
        name: '완도전복주식회사 (어가 연합)',
        phone: '061-555-3666',
        url: 'https://www.wando.go.kr',
        note: '어촌계 직거래 및 대량 주문 문의'
      }
    ],
    storageTip: '활전복은 수령 후 2일 이내 냉장 보관하며, 장기 보관 시 솔로 깨끗이 손질해 살과 내장을 분리해 냉동하세요.'
  },
  {
    id: 'seongju-melon',
    name: '성주 꿀참외',
    regionId: 'gyeongbuk',
    regionName: '경북·대구',
    origin: '경상북도 성주군 월항면 · 초전면 · 성주읍 일대',
    category: '과일·채소',
    seasons: ['spring', 'summer'],
    peakMonths: '3월 ~ 8월 (5~6월 최성기)',
    isCurrentPeak: false,
    image: 'assets/images/melon.jpg',
    tagline: '가야산 자락의 풍부한 일조량으로 키운 아삭하고 달콤한 황금빛 참외',
    description:
      '전국 참외 생산량의 70% 이상을 차지하는 대표 주산지입니다. 껍질이 얇고 과육이 아삭하며 태좌(씨 부분)까지 꿀처럼 달콤한 것이 특징입니다.',
    certification: '지리적 표시 제10호 (성주참외)',
    priceMin: 19000,
    priceSummary: '가정용 3kg 19,000 ~ 27,000원',
    prices: [
      { label: '성주 꿀참외 가정용 3kg (10~14과)', price: '19,000 ~ 27,000원' },
      { label: '특품 선물용 5kg (로얄과)', price: '34,000 ~ 46,000원' },
      { label: '꼬마참외 · 못난이 실속 5kg', price: '21,000 ~ 28,000원' }
    ],
    sellers: [
      {
        type: '지역 농협',
        name: '성주조합공동사업법인 (성주농협)',
        phone: '054-933-8500',
        url: 'https://www.sjchamoe.com',
        note: '비파괴 당도 측정 13브릭스 이상 선별'
      },
      {
        type: '지자체 공식몰',
        name: '사이소 (경상북도 공식몰)',
        phone: '054-850-5600',
        url: 'https://www.cyso.co.kr',
        note: '성주참외 제철 기획전 운영'
      },
      {
        type: '지자체 문의',
        name: '성주군청 농정과',
        phone: '054-930-6661',
        url: 'https://www.sj.go.kr',
        note: '성주참외&생명문화축제 안내'
      }
    ],
    storageTip: '신문지나 키친타월로 하나씩 감싸 지퍼백에 넣어 냉장 보관(5℃)하면 아삭함이 1주일 이상 유지됩니다.'
  },
  {
    id: 'icheon-rice',
    name: '이천 임금님표 쌀',
    regionId: 'gyeonggi',
    regionName: '경기·인천',
    origin: '경기도 이천시 호법면 · 모가면 · 장호원읍 일대',
    category: '곡류·특용작물',
    seasons: ['autumn', 'winter', 'spring', 'summer'],
    peakMonths: '10월 ~ 12월 (가을 햅쌀)',
    isCurrentPeak: true,
    image: 'assets/images/rice.jpg',
    tagline: '조선시대 임금님 수라상에 오르던 윤기 흐르는 대한민국 대표 명품쌀',
    description:
      '기름진 충적토와 깨끗한 지하수, 알맞은 일교차 속에서 재배된 국내 육성 품종 ‘알찬미’와 ‘해들’로 밥을 지으면 윤기가 흐르고 찰기와 구수한 향이 뛰어납니다.',
    certification: '지리적 표시 제12호 (이천쌀)',
    priceMin: 36000,
    priceSummary: '알찬미 10kg 36,000 ~ 42,000원',
    prices: [
      { label: '임금님표 이천쌀 알찬미 4kg', price: '16,500 ~ 19,500원' },
      { label: '임금님표 이천쌀 알찬미 10kg', price: '36,000 ~ 42,000원' },
      { label: '임금님표 이천쌀 20kg (당일도정)', price: '69,000 ~ 78,000원' }
    ],
    sellers: [
      {
        type: '지역 농협',
        name: '이천농협 미곡종합처리장(RPC)',
        phone: '031-635-2101',
        url: 'https://www.2000rice.com',
        note: '주문 후 당일 도정 신선 출하'
      },
      {
        type: '지자체 공식몰',
        name: '마켓경기 (경기도 공식 농특산물몰)',
        phone: '031-250-2700',
        url: 'https://www.marketgg.co.kr',
        note: '경기도지사 인증 G마크 농산물'
      },
      {
        type: '지자체 문의',
        name: '임금님표이천브랜드관리본부',
        phone: '031-644-2601',
        url: 'https://www.icheon.go.kr',
        note: '이천쌀문화축제 및 정품 인증 문의'
      }
    ],
    storageTip: '도정일로부터 1개월 내 소비하는 것이 가장 맛있으며, 페트병이나 밀폐용기에 담아 냉장고 채소실에 보관하세요.'
  },
  {
    id: 'geumsan-ginseng',
    name: '금산 수삼 · 홍삼',
    regionId: 'chungnam',
    regionName: '충남·세종',
    origin: '충청남도 금산군 금산읍 · 진산면 · 추부면 일대',
    category: '곡류·특용작물',
    seasons: ['autumn', 'winter'],
    peakMonths: '9월 ~ 11월 (가을 햇수삼)',
    isCurrentPeak: false,
    image: 'assets/images/ginseng.jpg',
    tagline: '1,500년 인삼 종주지, 사포닌이 풍부한 대한민국 대표 건강 특산물',
    description:
      '금산의 비옥한 산간 분지와 서늘한 기후는 인삼 재배의 최적지입니다. 전국 인삼 유통의 70% 이상이 모이는 금산수삼센터에서 신선한 햇수삼과 홍삼 제품을 직거래할 수 있습니다.',
    certification: '세계중요농업유산(GIAHS) · 지리적 표시',
    priceMin: 38000,
    priceSummary: '5~6년근 수삼 750g 38,000 ~ 65,000원',
    prices: [
      { label: '5년근 햇수삼 (750g/1채, 난발·원수삼)', price: '38,000 ~ 52,000원' },
      { label: '6년근 특대 수삼 (750g 선물용)', price: '58,000 ~ 82,000원' },
      { label: '금산농협 6년근 홍삼정 (240g)', price: '95,000 ~ 155,000원' }
    ],
    sellers: [
      {
        type: '지역 농협',
        name: '금산인삼농업협동조합 (금홍)',
        phone: '041-754-3311',
        url: 'https://www.geumsaninsam.co.kr',
        note: '농협 수매 검사 통과 수삼·홍삼 판매'
      },
      {
        type: '지자체 공식몰',
        name: '농사랑 (충남 공식몰) · 금산수삼센터',
        phone: '041-754-2300',
        url: 'https://www.nongsarang.co.kr',
        note: '전국 최대 수삼 직거래 시장 연계'
      },
      {
        type: '지자체 문의',
        name: '금산군청 인삼약초과',
        phone: '041-750-2621',
        url: 'https://www.geumsan.go.kr',
        note: '금산세계인삼축제 및 캐기 체험 안내'
      }
    ],
    storageTip: '수삼은 흙이 묻은 채로 이끼나 젖은 신문지에 싸서 지퍼백에 넣고 0~4℃ 냉장 보관하면 2~3주 신선합니다.'
  },
  {
    id: 'yeonggwang-gulbi',
    name: '영광 법성포 굴비',
    regionId: 'jeonnam',
    regionName: '전남·광주',
    origin: '전라남도 영광군 법성면 법성포 일대',
    category: '수산물',
    seasons: ['winter', 'spring', 'autumn'],
    peakMonths: '사계절 (겨울·명절 인기)',
    isCurrentPeak: true,
    image: 'assets/images/gulbi.jpg',
    tagline: '칠산바다 참조기와 천일염, 하늬바람이 빚은 밥도둑 명품 굴비',
    description:
      '영광 칠산바다에서 잡은 참조기를 간수가 빠진 국내산 천일염으로 섶간한 뒤 법성포 특유의 해풍에 자연 건조하여 짭조름하고 감칠맛이 깊습니다.',
    certification: '지리적 표시 제21호 (영광굴비)',
    priceMin: 55000,
    priceSummary: '1두름(20미) 55,000 ~ 110,000원',
    prices: [
      { label: '영광굴비 가정용 20미 (1.3~1.4kg)', price: '55,000 ~ 78,000원' },
      { label: '법성포 명품 굴비 20미 (1.8kg 선물용)', price: '115,000 ~ 165,000원' },
      { label: '부세 보리굴비 10미 (특대)', price: '68,000 ~ 98,000원' }
    ],
    sellers: [
      {
        type: '지역 수협',
        name: '영광군수산업협동조합 직매장',
        phone: '061-356-2401',
        url: 'https://ygsuhyup.co.kr',
        note: '수협 수매 정품 참조기 굴비 보증'
      },
      {
        type: '지자체 공식몰',
        name: '영광몰 · 남도장터',
        phone: '061-350-5411',
        url: 'https://jnmall.kr',
        note: '영광군 인증 굴비 특품관'
      },
      {
        type: '지자체 문의',
        name: '영광군청 해양수산과',
        phone: '061-350-5411',
        url: 'https://www.yeonggwang.go.kr',
        note: '법성포 단오제 및 굴비거리 안내'
      }
    ],
    storageTip: '수령 즉시 먹을 분량씩 소분해 랩으로 감싼 뒤 지퍼백에 넣어 냉동 보관하면 비린내 없이 오래 유지됩니다.'
  },
  {
    id: 'chungju-peach',
    name: '충주 하늘작 복숭아',
    regionId: 'chungbuk',
    regionName: '충북',
    origin: '충청북도 충주시 앙성면 · 소태면 · 감곡 일대',
    category: '과일·채소',
    seasons: ['summer', 'autumn'],
    peakMonths: '7월 ~ 9월',
    isCurrentPeak: false,
    image: 'assets/images/peach.svg',
    tagline: '남한강 청정 수계와 햇살을 머금은 향긋하고 부드러운 백도·황도',
    description:
      '충주호와 남한강의 깨끗한 수자원, 풍부한 일조량 속에서 재배되어 향이 진하고 과즙이 풍부합니다. 아삭한 딱딱이 복숭아부터 말랑한 백도까지 다양하게 즐길 수 있습니다.',
    certification: '충주시 통합브랜드 하늘작 · GAP 인증',
    priceMin: 26000,
    priceSummary: '4kg 박스 26,000 ~ 42,000원',
    prices: [
      { label: '하늘작 천중도 백도 4kg (11~14과)', price: '28,000 ~ 39,000원' },
      { label: '경봉 딱딱이 복숭아 4kg', price: '26,000 ~ 36,000원' },
      { label: '햇사레 황도 특품 4kg (선물용)', price: '34,000 ~ 45,000원' }
    ],
    sellers: [
      {
        type: '지역 농협',
        name: '충북원예농협 · 충주농협 APC',
        phone: '043-848-2111',
        url: 'https://www.chungjucshop.com',
        note: '당일 수확 복숭아 완충포장 산지직송'
      },
      {
        type: '지자체 공식몰',
        name: '충주씨샵 (충주시 공식 온라인몰)',
        phone: '043-850-5711',
        url: 'https://www.chungjucshop.com',
        note: '충주시 공식 인증 농산물 직거래'
      },
      {
        type: '지자체 문의',
        name: '충주시청 농정과',
        phone: '043-850-5711',
        url: 'https://www.chungju.go.kr',
        note: '충주 복숭아 축제 및 직판장 안내'
      }
    ],
    storageTip: '복숭아는 너무 차가우면 단맛이 줄어듭니다. 8~10℃ 서늘한 곳에 보관하다가 먹기 1시간 전 냉장실에 넣으면 가장 달콤합니다.'
  },
  {
    id: 'gochang-bokbunja',
    name: '고창 복분자 · 수박',
    regionId: 'jeonbuk',
    regionName: '전북',
    origin: '전북특별자치도 고창군 아산면 · 부안면 · 심원면 일대',
    category: '과일·채소',
    seasons: ['summer', 'spring'],
    peakMonths: '6월 ~ 7월 (수확철 · 원액 사계절)',
    isCurrentPeak: false,
    image: 'assets/images/gochang-bokbunja.svg',
    tagline: '유네스코 생물권보전지역 황토와 서해 해풍이 길러낸 명품 복분자',
    description:
      '미네랄이 풍부한 고창 황토와 서해의 맑은 해풍을 맞고 자라 안토시아닌과 폴리페놀이 풍부하며 당도가 높습니다. 생과 수확기(6월)에는 급랭 생과와 원액, 고창 황토수박을 함께 만날 수 있습니다.',
    certification: '지리적 표시 제35호 (고창복분자) · 유네스코 생물권보전지역',
    priceMin: 28000,
    priceSummary: '생복분자 1kg 28,000 ~ 36,000원',
    prices: [
      { label: '고창 급랭 생복분자 1kg (무농약·친환경)', price: '28,000 ~ 36,000원' },
      { label: '고창 복분자 100% 착즙 원액 (750ml×2병)', price: '42,000 ~ 58,000원' },
      { label: '고창 황토 명품 수박 (7~8kg 1통 / 여름)', price: '24,000 ~ 33,000원' }
    ],
    sellers: [
      {
        type: '지자체 공식몰',
        name: '고창마켓 (고창군 공식 온라인 쇼핑몰)',
        phone: '063-560-2645',
        url: 'https://www.gochang-market.kr',
        note: '고창군 인증 높을고창 브랜드 농특산물 직송'
      },
      {
        type: '지역 농협',
        name: '고창농협 · 선운산농협 하나로마트',
        phone: '063-564-2001',
        url: 'https://www.freshjb.com',
        note: '농협 수매 친환경 복분자·수박 공동출하'
      },
      {
        type: '지자체 문의',
        name: '고창군청 농촌활력과 (유통마케팅팀)',
        phone: '063-560-2641',
        url: 'https://www.gochang.go.kr',
        note: '고창 복분자와 수박축제 및 직판장 안내'
      }
    ],
    storageTip: '생복분자는 물에 오래 씻으면 영양소가 빠지므로 살짝 헹군 뒤 소분해 냉동 보관하고, 요거트나 우유에 갈아 드시면 좋습니다.'
  },
  {
    id: 'sunchang-gochujang',
    name: '순창 전통 고추장 · 장류',
    regionId: 'jeonbuk',
    regionName: '전북',
    origin: '전북특별자치도 순창군 순창읍 백산리 (전통고추장민속마을)',
    category: '가공·전통식품',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    peakMonths: '사계절 (겨울~봄 장 담그기 적기)',
    isCurrentPeak: true,
    image: 'assets/images/sunchang-gochujang.svg',
    tagline: '맑은 섬진강 물과 옹기 자연숙성으로 빚은 대한민국 대표 전통 장류',
    description:
      '순창의 적당한 습도와 일교차, 맑은 지하수, 국내산 태양초 고춧가루와 메줏가루로 옹기에서 자연 발효시켜 깊고 감칠맛 나는 매운맛을 냅니다. 명인·기능인이 빚은 전통 고추장과 된장·청국장이 유명합니다.',
    certification: '지리적 표시 제8호 (순창전통고추장) · 국가무형유산 장 담그기',
    priceMin: 18000,
    priceSummary: '전통 고추장 1kg 18,000 ~ 28,000원',
    prices: [
      { label: '순창 찹쌀 전통 고추장 (1kg 항아리·용기)', price: '18,000 ~ 28,000원' },
      { label: '순창 재래식 된장 · 청국장 세트 (2kg)', price: '26,000 ~ 38,000원' },
      { label: '장류 명인 프리미엄 선물세트 (고추장+된장+간장)', price: '55,000 ~ 89,000원' }
    ],
    sellers: [
      {
        type: '지자체 공식몰',
        name: '순창장류사업소 · 전북생생장터',
        phone: '063-650-5432',
        url: 'https://www.freshjb.com',
        note: '순창군 인증 전통고추장민속마을 장류 직송'
      },
      {
        type: '지역 농협',
        name: '순창농협 장류가공사업소 · 하나로마트',
        phone: '063-653-2101',
        url: 'https://www.nonghyupmall.com',
        note: '100% 국내산 원료 농협 전통 장류 판매'
      },
      {
        type: '지자체 문의',
        name: '순창군청 장류산업사업소',
        phone: '063-650-5411',
        url: 'https://www.sunchang.go.kr',
        note: '순창장류축제 및 민속마을 직매장 안내'
      }
    ],
    storageTip: '개봉 후에는 표면을 고르게 펴고 랩이나 김을 덮어 냉장(0~5℃) 보관하면 갈변과 곰팡이를 막아 깊은 맛을 오래 유지할 수 있습니다.'
  }
];

export const EXPERIENCES = [
  {
    id: 'exp-nonsan-strawberry',
    name: '논산 딸기향 농촌테마공원 · 수확 체험농장',
    regionId: 'chungnam',
    regionName: '충남 논산',
    address: '충청남도 논산시 부적면 충곡로 311-54 일대',
    seasons: ['winter', 'spring'],
    seasonLabel: '12월 ~ 5월',
    image: 'assets/images/strawberry.jpg',
    fee: '1인 13,000 ~ 18,000원 (딸기 500g 포장 포함)',
    phone: '041-746-8381',
    target: '가족 · 어린이 · 커플',
    programs: ['설향·킹스베리 딸기 따기', '수제 딸기잼·딸기모찌 만들기', '딸기 하우스 생태 해설'],
    summary: '따뜻한 스마트팜 하우스에서 겨울에도 갓 익은 논산 딸기를 직접 수확하고 딸기잼을 만들어보는 인기 체험장입니다.'
  },
  {
    id: 'exp-jeju-citrus',
    name: '서귀포 효돈 감귤 따기 · 청귤청 체험농장',
    regionId: 'jeju',
    regionName: '제주 서귀포',
    address: '제주특별자치도 서귀포시 효돈순환로 일대',
    seasons: ['autumn', 'winter'],
    seasonLabel: '10월 ~ 2월 (청귤 8~9월)',
    image: 'assets/images/hallabong.jpg',
    fee: '1인 8,000 ~ 15,000원 (현장 시식 + 1~2kg 수확)',
    phone: '064-760-2691',
    target: '가족 · 연인 · 여행객',
    programs: ['노지감귤·한라봉 수확 체험', '감귤 피자·감귤청 만들기', '돌담길 감귤밭 포토존 산책'],
    summary: '돌담과 푸른 제주 바다를 배경으로 주황빛 감귤을 직접 따서 맛보고 바구니 가득 담아갈 수 있는 대표 힐링 체험입니다.'
  },
  {
    id: 'exp-boseong-tea',
    name: '보성 대한다원 · 한국차박물관 찻잎 따기 체험',
    regionId: 'jeonnam',
    regionName: '전남 보성',
    address: '전라남도 보성군 보성읍 녹차로 763-67',
    seasons: ['spring', 'summer', 'autumn'],
    seasonLabel: '4월 ~ 10월 (햇차 따기 5~6월)',
    image: 'assets/images/greentea.jpg',
    fee: '1인 12,000 ~ 20,000원 (다도 시음 포함)',
    phone: '061-852-0918',
    target: '가족 · 힐링 여행 · 외국인',
    programs: ['어린 녹차 찻잎 따기', '가마솥 수제 녹차 덖기 체험', '전통 다도 예절 및 햇차 시음'],
    summary: '초록빛 계단식 차밭을 걸으며 직접 어린 찻잎을 따고 덖어 나만의 보성 녹차를 완성해보는 오감만족 체험장입니다.'
  },
  {
    id: 'exp-wando-fishing',
    name: '완도 명사십리 · 전복 어촌체험휴양마을',
    regionId: 'jeonnam',
    regionName: '전남 완도',
    address: '전라남도 완도군 신지면 명사십리길 일대',
    seasons: ['spring', 'summer', 'autumn'],
    seasonLabel: '4월 ~ 10월',
    image: 'assets/images/abalone.jpg',
    fee: '1인 15,000 ~ 25,000원 (프로그램별 상이)',
    phone: '061-550-5571',
    target: '가족 · 초등학생 · 단체',
    programs: ['전복 가두리 양식장 견학 및 먹이주기', '갯벌 바지락·소라 캐기', '어촌계 직영 전복구이 시식'],
    summary: '청정 다도해 바다에서 전복이 다시마를 먹고 자라는 양식 현장을 직접 보고 갯벌 체험까지 함께 즐기는 어촌 체험마을입니다.'
  },
  {
    id: 'exp-cheongsong-apple',
    name: '청송 주왕산 사과 따기 · 사과파이 체험농원',
    regionId: 'gyeongbuk',
    regionName: '경북 청송',
    address: '경상북도 청송군 주왕산면 상의리 일대',
    seasons: ['autumn'],
    seasonLabel: '9월 하순 ~ 11월 중순',
    image: 'assets/images/apple.jpg',
    fee: '1인 15,000원 (사과 2kg 수확 포함)',
    phone: '054-870-6281',
    target: '가족 · 가을 단풍 여행객',
    programs: ['빨간 꿀사과 직접 따기', '청송 사과파이·사과즙 만들기', '주왕산 단풍 트레킹 연계'],
    summary: '가을 주왕산 단풍과 함께 탐스럽게 익은 청송 꿀사과를 나무에서 직접 따보고 따뜻한 사과파이도 구워보는 계절 특화 체험입니다.'
  },
  {
    id: 'exp-geumsan-ginseng',
    name: '금산 인삼 캐기 · 홍삼 족욕 힐링 체험마을',
    regionId: 'chungnam',
    regionName: '충남 금산',
    address: '충청남도 금산군 남이면 건천리 일대',
    seasons: ['autumn', 'spring'],
    seasonLabel: '4~5월 / 9~11월 (축제기 상시)',
    image: 'assets/images/ginseng.jpg',
    fee: '1인 18,000 ~ 25,000원 (수삼 2~3뿌리 증정)',
    phone: '041-750-2621',
    target: '효도 여행 · 가족 · 중장년',
    programs: ['인삼밭 직접 캐기 체험', '인삼 튀김·인삼주 담그기', '따뜻한 홍삼 족욕 힐링'],
    summary: '세계중요농업유산인 금산 인삼밭에서 뿌리가 다치지 않게 직접 수삼을 캐보고, 인삼 튀김과 홍삼 족욕으로 피로를 푸는 웰니스 체험입니다.'
  },
  {
    id: 'exp-icheon-rice',
    name: '이천 부래미 · 임금님표 쌀밥·인절미 체험마을',
    regionId: 'gyeonggi',
    regionName: '경기 이천',
    address: '경기도 이천시 율면 고당리 부래미길 일대',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    seasonLabel: '사계절 상시 운영 (사전 예약)',
    image: 'assets/images/rice.jpg',
    fee: '1인 14,000 ~ 22,000원 (식사·체험 패키지)',
    phone: '031-643-0817',
    target: '가족 · 유치원·초등 체험학습',
    programs: ['가마솥 이천쌀밥 짓기', '전통 떡메치기 인절미 만들기', '가을 벼베기 및 탈곡 체험'],
    summary: '수도권에서 가까운 이천 농촌마을에서 가마솥에 윤기 흐르는 이천쌀밥을 짓고 떡메치기 인절미를 맛보는 정겨운 농촌 체험입니다.'
  },
  {
    id: 'exp-hoengseong-hanwoo',
    name: '횡성 한우체험관 · 대관령 목장 치즈 체험',
    regionId: 'gangwon',
    regionName: '강원 횡성·평창',
    address: '강원특별자치도 횡성군 횡성읍 문정로 일대',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    seasonLabel: '사계절 상시 운영',
    image: 'assets/images/hanwoo.jpg',
    fee: '체험별 10,000 ~ 18,000원',
    phone: '033-340-2300',
    target: '가족 · 미식 여행객',
    programs: ['한우 가죽 공예·소시지 만들기', '친환경 목장 건초 먹이주기', '횡성축협 한우프라자 미식 투어'],
    summary: '횡성 한우의 역사와 사육 과정을 쉽고 재미있게 체험하고, 수제 소시지 만들기와 청정 목장 투어를 즐길 수 있습니다.'
  },
  {
    id: 'exp-gochang-farm',
    name: '고창 복분자 수확 · 상하농원 농촌체험마을',
    regionId: 'jeonbuk',
    regionName: '전북 고창',
    address: '전북특별자치도 고창군 상하면 상하농원길 · 아산면 일대',
    seasons: ['spring', 'summer', 'autumn'],
    seasonLabel: '4월 ~ 11월 (복분자 수확 6월)',
    image: 'assets/images/gochang-bokbunja.svg',
    fee: '1인 12,000 ~ 22,000원 (프로그램별 상이)',
    phone: '063-560-2641',
    target: '가족 · 어린이 · 웰니스 여행객',
    programs: ['친환경 복분자·블루베리 수확', '수제 복분자 청·소시지 만들기', '유네스코 고창 갯벌·목장 투어'],
    summary: '유네스코 생물권보전지역 고창의 황토밭과 목장에서 복분자 수확, 농산물 가공 체험, 동물 먹이주기까지 하루 종일 즐기는 대표 농촌 체험장입니다.'
  },
  {
    id: 'exp-sunchang-jang',
    name: '순창 전통고추장 민속마을 · 발효테마파크 장 담그기',
    regionId: 'jeonbuk',
    regionName: '전북 순창',
    address: '전북특별자치도 순창군 순창읍 민속마을길 6-3 일대',
    seasons: ['spring', 'summer', 'autumn', 'winter'],
    seasonLabel: '사계절 상시 운영 (사전 예약)',
    image: 'assets/images/sunchang-gochujang.svg',
    fee: '1인 15,000 ~ 25,000원 (직접 만든 고추장 포장 증정)',
    phone: '063-650-5432',
    target: '가족 · 외국인 · 미식 체험객',
    programs: ['순창 전통 고추장 직접 담그기', '인절미·튀밥 떡볶이 만들기', '발효소스 토굴 및 장독대 투어'],
    summary: '수백 개의 장독대가 펼쳐진 순창 전통고추장 민속마을에서 명인의 비법으로 나만의 고추장을 직접 담가 가져갈 수 있는 K-발효 체험장입니다.'
  }
];

export const OFFICIAL_PORTALS = [
  { region: '경기', name: '마켓경기', phone: '031-250-2700', url: 'https://www.marketgg.co.kr' },
  { region: '강원', name: '강원더몰', phone: '033-749-3360', url: 'https://gwdmall.kr' },
  { region: '충북', name: '청풍명월장터', phone: '043-220-3693', url: 'https://www.cheongpung.or.kr' },
  { region: '충남', name: '농사랑', phone: '041-635-1717', url: 'https://www.nongsarang.co.kr' },
  { region: '전북', name: '전북생생장터', phone: '063-290-6400', url: 'https://www.freshjb.com' },
  { region: '전남', name: '남도장터', phone: '061-285-8800', url: 'https://jnmall.kr' },
  { region: '경북', name: '사이소', phone: '054-850-5600', url: 'https://www.cyso.co.kr' },
  { region: '경남', name: 'e경남몰', phone: '055-249-8070', url: 'https://egnmall.kr' },
  { region: '제주', name: '탐나오 · 서귀포in정', phone: '064-733-3122', url: 'https://www.seogwipoinjeong.com' },
  { region: '전국 농협', name: '농협몰 (하나로마트)', phone: '1588-0028', url: 'https://www.nonghyupmall.com' }
];
