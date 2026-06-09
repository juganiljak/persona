const questions = [
    // Axis 1: Light (A > 0) vs Shadow (A <= 0)
    {
        q: "SCENE 01. LIGHTING\n주말 아침, 당신의 방. 카메라는 어떤 빛을 담아낼까요?",
        a: [
            { text: "그림자 한 점 없이 투명하게 쏟아지는 눈부신 자연광", axis: 'A', val: 2 },
            { text: "방 안의 공기를 부드럽게 감싸안는 따스한 앰비언트 라이트", axis: 'A', val: 1 },
            { text: "반쯤 닫힌 커튼 틈으로 쏟아지는 한 줄기 빛과 깊은 대비", axis: 'A', val: -1 },
            { text: "오직 나에게만 핀조명이 떨어지는, 고요하고 깊은 어둠", axis: 'A', val: -2 }
        ]
    },
    {
        q: "SCENE 02. CONFLICT\n예고 없이 찾아온 우울함. 당신은 이 감정을 어떻게 연출하나요?",
        a: [
            { text: "경쾌한 음악과 사람들의 백색소음 속으로 뛰어들어 템포를 끌어올린다", axis: 'A', val: 2 },
            { text: "가장 편안한 조연 한두 명을 불러 소박한 미장센 안에서 위로를 나눈다", axis: 'A', val: 1 },
            { text: "방문을 닫고 차분한 정적 속에서 나만의 몽타주를 정리한다", axis: 'A', val: -1 },
            { text: "외부의 빛을 차단하고, 아무도 닿을 수 없는 깊은 심연의 동굴로 들어간다", axis: 'A', val: -2 }
        ]
    },
    {
        q: "SCENE 03. CHARACTER\n당신의 얼굴을 가장 잘 표현하는 조명 패턴은 무엇일까요?",
        a: [
            { text: "얼굴 전체를 환하고 투명하게 밝히는 뷰티 조명 (High-key)", axis: 'A', val: 2 },
            { text: "부드러운 입체감만을 남겨주는 자연스러운 조명 (Loop)", axis: 'A', val: 1 },
            { text: "뺨 한 쪽에 짙은 역삼각형 그림자를 남기는 고독한 조명 (Rembrandt)", axis: 'A', val: -1 },
            { text: "얼굴의 절반을 깊은 어둠 속에 숨겨 미스터리함을 남기는 조명 (Split)", axis: 'A', val: -2 }
        ]
    },

    // Axis 2: Wide (B > 0) vs Close (B <= 0)
    {
        q: "SCENE 04. ANGLE\n처음 당도한 낯선 세트장. 당신의 시선이 머무는 곳은?",
        a: [
            { text: "이곳의 스케일과 동선이 한눈에 들어오는 거대한 파노라마 뷰", axis: 'B', val: 2 },
            { text: "공간이 뿜어내는 전체적인 공기와 사람들의 조화로운 배치", axis: 'B', val: 1 },
            { text: "구석에 놓인 낡은 소품이나 스쳐 지나가는 빛의 디테일", axis: 'B', val: -1 },
            { text: "내 앞에 서 있는 사람의 눈동자, 그리고 미세한 표정의 떨림", axis: 'B', val: -2 }
        ]
    },
    {
        q: "SCENE 05. MEMORY\n여행의 순간을 스크린에 영원히 박제한다면, 어떤 구도를 잡겠습니까?",
        a: [
            { text: "장엄한 대자연과 건축물이 압도적으로 펼쳐지는 익스트림 와이드 샷", axis: 'B', val: 2 },
            { text: "인물과 아름다운 배경이 완벽한 균형을 이루는 풀 샷", axis: 'B', val: 1 },
            { text: "함께 웃고 있는 사람들의 얼굴과 다정한 온도가 담긴 바스트 샷", axis: 'B', val: -1 },
            { text: "비 내리는 창밖, 혹은 커피잔의 온기처럼 질감이 느껴지는 감성 인서트", axis: 'B', val: -2 }
        ]
    },
    {
        q: "SCENE 06. CRISIS\n극적인 위기가 닥쳤다. 이 장면에서 당신의 시점은?",
        a: [
            { text: "거대한 위기 속, 전지적 시점에서 상황 전체를 멀리서 관망한다", axis: 'B', val: 2 },
            { text: "일단 한 걸음 물러서서 큰 흐름의 원인을 객관적으로 파악한다", axis: 'B', val: 1 },
            { text: "시야를 좁혀 당장 내 눈앞에 닥친 가장 시급한 문제 하나만을 응시한다", axis: 'B', val: -1 },
            { text: "상황보다, 요동치는 나의 내면과 심장 박동에 카메라를 밀착시킨다", axis: 'B', val: -2 }
        ]
    },

    // Axis 3: Warm (C > 0) vs Cool (C <= 0)
    {
        q: "SCENE 07. DIALOGUE\n'나 요즘 너무 지쳐.' 당신의 조연이 건넨 대사에 어떻게 답할까요?",
        a: [
            { text: "(눈을 맞추며) \"무슨 일이야? 네 이야기 끝까지 다 들어줄게.\"", axis: 'C', val: 2 },
            { text: "(어깨를 토닥이며) \"많이 힘들었겠다. 우리 맛있는 거나 먹으러 갈까?\"", axis: 'C', val: 1 },
            { text: "(차분한 목소리로) \"어떤 점이 널 가장 지치게 만드는지 정리해 볼까?\"", axis: 'C', val: -1 },
            { text: "(객관적인 톤으로) \"스트레스의 근본 원인을 찾아서 해결해야지.\"", axis: 'C', val: -2 }
        ]
    },
    {
        q: "SCENE 08. COLOR GRADING\n당신의 인생을 상영관에 걸 때, 화면을 가득 채울 색채는?",
        a: [
            { text: "가슴이 먹먹해질 만큼 짙고 따뜻한 노을빛 (Teal & Orange)", axis: 'C', val: 2 },
            { text: "생동감과 생기가 넘쳐흐르는 다채로운 파스텔톤", axis: 'C', val: 1 },
            { text: "단정하고 세련된 무채색과 모던한 톤 (Monochrome)", axis: 'C', val: -1 },
            { text: "채도가 싹 빠진 서늘하고 감각적인 새벽빛 (Cool & Desaturated)", axis: 'C', val: -2 }
        ]
    },
    {
        q: "SCENE 09. CLIMAX\n영화의 결말을 결정지을 중요한 선택의 순간, 당신을 움직이는 것은?",
        a: [
            { text: "가슴 깊은 곳에서 끓어오르는 직관과 뜨거운 감정", axis: 'C', val: 2 },
            { text: "나와 함께하는 사람들과의 연대, 그리고 따뜻한 조화", axis: 'C', val: 1 },
            { text: "흔들림 없는 데이터와 객관적인 상황 분석", axis: 'C', val: -1 },
            { text: "한 치의 오차도 허용하지 않는 서늘하고 완벽한 이성", axis: 'C', val: -2 }
        ]
    },

    // Axis 4: Long Take (D > 0) vs Cut (D <= 0)
    {
        q: "SCENE 10. EDITING\n예측 불가능한 해프닝, 이 장면의 편집 리듬은?",
        a: [
            { text: "상황이 흘러가는 그대로 묵묵히 지켜보는 숨 막히는 롱테이크", axis: 'D', val: 2 },
            { text: "긴 호흡으로 인물의 표정 변화와 흔들림을 지긋이 담아내는 테이크", axis: 'D', val: 1 },
            { text: "군더더기를 가차 없이 잘라내고 핵심만 남기는 속도감 있는 몽타주", axis: 'D', val: -1 },
            { text: "단 1초도 낭비하지 않는 날카롭고 스피디한 스매시 컷", axis: 'D', val: -2 }
        ]
    },
    {
        q: "SCENE 11. ROUTINE\n지루할 수 있는 일상의 씬, 당신은 어떻게 채워나가나요?",
        a: [
            { text: "시간이 멈춘 듯 여유롭게, 과정의 모든 질감을 끝까지 음미한다", axis: 'D', val: 2 },
            { text: "정해진 대본 없이 그날의 자연스러운 흐름에 몸을 맡긴다", axis: 'D', val: 1 },
            { text: "머릿속으로 효율적인 콘티를 짜두고, 순서대로 군더더기 없이 실행한다", axis: 'D', val: -1 },
            { text: "여러 일들을 동시에 완벽하게 통제하며 경쾌하게 멀티태스킹을 해낸다", axis: 'D', val: -2 }
        ]
    },
    {
        q: "SCENE 12. BEAUTY\n길을 걷다 마주친 우연한 아름다움. 당신의 카메라 워크는?",
        a: [
            { text: "가만히 발걸음을 멈추고 그 찰나의 장면을 눈과 마음에 길게 각인한다", axis: 'D', val: 2 },
            { text: "멈추지 않고 그 여유로운 분위기 속에 스며들어 함께 걷는다", axis: 'D', val: 1 },
            { text: "기억의 책갈피로 남기기 위해 재빨리 카메라를 꺼내 한 컷을 기록한다", axis: 'D', val: -1 },
            { text: "가장 완벽한 앵글을 찾아 즉각적이고 빠르게 여러 장을 셔터에 담는다", axis: 'D', val: -2 }
        ]
    }
];

const resultsData = {
    // 1~4: Light + Wide
    "LWWC": {
        title: "경쾌한 하이틴 로코 주인공",
        img: "assets/LWWC.png",
        tags: ["High-key", "Wide Shot", "Warm & Montage"],
        desc: "에너지가 넘치고 다방면에 호기심이 많은 인싸 재질입니다. 당신의 영화는 화사한 자연광 아래에서 펼쳐지는 청춘물처럼 밝고 역동적입니다. 다양한 사람들과 어울리는 넓은 시야(Wide)와 톡톡 튀는 감정선(Warm), 그리고 지루할 틈 없는 빠른 편집(Montage)이 당신의 인생을 가장 잘 설명하는 연출입니다."
    },
    "LWWL": {
        title: "자유로운 로드무비 주인공",
        img: "assets/LWWL.png",
        tags: ["Natural Light", "Extreme Wide", "Warm & Long Take"],
        desc: "얽매임 없이 세상을 넓게 바라보는 긍정적인 평화주의자입니다. 목적지보다 그곳으로 가는 과정 자체를 사랑하죠. 당신의 영화는 광활한 자연이 담긴 와이드 샷과, 따뜻한 노을빛 색감, 그리고 인위적인 컷 전환 없이 자연스럽게 흘러가는 롱테이크로 가득합니다."
    },
    "LWCC": {
        title: "유쾌한 케이퍼 무비 주인공",
        img: "assets/LWCC.png",
        tags: ["Bright Tone", "Dynamic Wide", "Cool & Cross-cut"],
        desc: "두뇌 회전이 빠르고, 전체 판을 유쾌하게 쥐고 흔드는 전략가입니다. 밝은 에너지를 잃지 않으면서도 철저히 이성적이고 효율적인(Cool & Cut) 판단을 내립니다. 통통 튀는 교차 편집(Cross-cut)과 거시적인 앵글로 사건을 유쾌하게 풀어나가는 오락 영화의 주인공입니다."
    },
    "LWCL": {
        title: "여유로운 휴먼 코미디 주인공",
        img: "assets/LWCL.png",
        tags: ["Soft Light", "Wide Shot", "Cool & Steady"],
        desc: "사람들과 어울리는 것을 좋아하지만, 감정에 지나치게 휩쓸리지 않고 특유의 여유와 유머를 유지하는 타입입니다. 당신의 삶은 과장된 컷 전환 없이 부드럽게 이어지는 관찰 카메라처럼 편안하며, 밝으면서도 담백한(Cool) 색감을 영위하고 있습니다."
    },

    // 5~8: Light + Close
    "LCWC": {
        title: "톡톡 튀는 숏폼 시트콤 주인공",
        img: "assets/LCWC.png",
        tags: ["Ring Light", "Close-up", "Vibrant & Smash Cut"],
        desc: "트렌드에 민감하고 눈치가 빠르며, 디테일(Close-up)에 강한 통통 튀는 성향입니다. 풍부한 리액션(Warm)과 효율적인 속도감(Cut)을 즐기며, 당신의 삶은 마치 지루할 틈 없이 이어지는 숏폼 콘텐츠나 시트콤의 찰진 스매시 컷(Smash Cut)을 닮아 있습니다."
    },
    "LCWL": {
        title: "따뜻한 힐링 멜로 주인공",
        img: "assets/LCWL.png",
        tags: ["Loop Lighting", "Shallow Focus", "Warm & Long Take"],
        desc: "사람의 감정에 깊이 공감하고 다정다감한 성향의 소유자입니다. 주변의 미세한 변화나 타인의 표정(Close-up)을 살피며 따뜻한 온기(Warm)를 나눕니다. 당신의 서사는 아웃포커싱 된 배경 속에서 인물의 호흡을 천천히 따라가는 낭만적인 롱테이크 연출과 가장 잘 어울립니다."
    },
    "LCCC": {
        title: "팩트폭격기 오피스물 주인공",
        img: "assets/LCCC.png",
        tags: ["High-key", "Medium Close", "Cool & Fast Paced"],
        desc: "현실적이고 똑부러지며, 디테일한 문제(Close-up)를 논리적(Cool)이고 빠르게(Cut) 해결해내는 능력자입니다. 밝고 긍정적인 사회성을 가졌지만, 일에 있어서는 냉철합니다. 세련된 오피스 배경 속에서 딱딱 떨어지는 찰진 편집 리듬을 보여주는 장르물에 제격입니다."
    },
    "LCCL": {
        title: "잔잔한 성장 다큐멘터리 주인공",
        img: "assets/LCCL.png",
        tags: ["Natural Light", "Close-up", "Cool & Long Take"],
        desc: "밝고 차분한 성향으로, 사소한 일상의 디테일(Close-up)을 있는 그대로 객관적(Cool)으로 관찰하는 사람입니다. 억지로 꾸며내거나 다급하게 행동하지 않는(Long Take) 진정성이 매력이며, 자극적인 조미료 없이도 깊은 여운을 남기는 웰메이드 다큐멘터리를 닮았습니다."
    },

    // 9~12: Shadow + Wide
    "SWWC": {
        title: "치열한 블록버스터 주인공",
        img: "assets/SWWC.png",
        tags: ["Low-key", "Epic Wide", "Warm & Action Cut"],
        desc: "어둡고 거대한 장벽 앞에서도 강렬한 열정(Warm)으로 부딪쳐 이겨내는 극적인 서사의 주인공입니다. 세상을 넓게 보는 거시적 시야(Wide)를 가졌으며, 폭발적인 에너지를 뿜어내는 빠른 템포의 편집(Cut)과 강렬한 명암 대비(Low-key)가 당신의 인생을 대변합니다."
    },
    "SWWL": {
        title: "장엄한 SF/판타지 서사시 주인공",
        img: "assets/SWWL.png",
        tags: ["Dramatic Shadow", "Extreme Wide", "Warm & Epic Take"],
        desc: "철학적이고 거시적인 관점(Wide)으로 세상을 관망하며, 그 안에 뜨거운 내면(Warm)을 품고 있는 사색가입니다. 가벼운 유행에 휩쓸리지 않는 진중함(Long Take, Shadow)을 지녔으며, 압도적인 스케일의 영상미와 묵직한 카메라 무빙이 당신의 인생 장르입니다."
    },
    "SWCC": {
        title: "완벽주의 케이퍼 무비 흑막",
        img: "assets/SWCC.png",
        tags: ["Split Lighting", "Wide Angle", "Cool & Montage"],
        desc: "판 전체를 읽어내는 넓은 시야(Wide)와, 한 치의 오차도 없는 차가운 이성(Cool)을 가진 전략가입니다. 그림자 속에 숨어 치밀하게 계획을 짜고 효율적으로 실행(Cut)합니다. 숨 막히는 긴장감과 세련된 몽타주 기법이 어우러진 범죄 스릴러의 마스터마인드입니다."
    },
    "SWCL": {
        title: "고뇌하는 디스토피아 주인공",
        img: "assets/SWCL.png",
        tags: ["Low-key", "Wide Shot", "Cool & Long Take"],
        desc: "세상의 이면과 어둠(Shadow)을 볼 줄 아는 예리하고 철학적인 사람입니다. 냉철한 시선(Cool)으로 거대한 세상(Wide) 속 개인의 의미를 천천히(Long Take) 고찰합니다. 채도가 낮고 정적인 롱테이크 연출 속에서 깊은 사유를 던지는 진지한 영화의 주인공입니다."
    },

    // 13~16: Shadow + Close
    "SCWC": {
        title: "격정적인 복수극 주인공",
        img: "assets/SCWC.png",
        tags: ["Rembrandt", "Extreme Close-up", "Warm & Smash Cut"],
        desc: "내면에 깊은 상처나 강렬한 열망(Shadow, Warm)을 품고 있는 불꽃 같은 사람입니다. 특정 대상이나 목표 하나에 고도로 집중(Close)하며, 타협 없이 빠르게 결단(Cut)을 내립니다. 극단적인 클로즈업과 거칠고 빠른 컷 전환이 어울리는 강렬한 장르의 주인공입니다."
    },
    "SCWL": {
        title: "고독한 인디 예술영화 주인공",
        img: "assets/SCWL.png",
        tags: ["Soft Shadow", "Shallow Focus", "Warm & Long Take"],
        desc: "겉보기엔 조용하고 어두워 보이지만, 속으로는 풍부한 감수성(Warm)과 예민한 디테일(Close)을 간직한 예술가입니다. 남들이 쉽게 지나치는 미세한 감정을 오래도록 응시(Long Take)하며, 깊은 그림자와 부드러운 아웃포커싱이 당신의 서정적인 내면을 아름답게 연출해 줍니다."
    },
    "SCCC": {
        title: "숨막히는 심리 스릴러 주인공",
        img: "assets/SCCC.png",
        tags: ["Split Lighting", "Close-up", "Cool & Fast Cut"],
        desc: "예리한 관찰력(Close)으로 남들이 놓치는 미세한 디테일을 잡아내며, 상황을 이성적(Cool)으로 빠르게 분석(Cut)하는 통찰가입니다. 불안한 핸드헬드와 긴장감 넘치는 인서트 샷, 차가운 톤의 조명이 어우러진 심리 스릴러 영화 속 명탐정이나 날카로운 주인공입니다."
    },
    "SCCL": {
        title: "고독한 하드보일드 느와르 주인공",
        img: "assets/SCCL.png",
        tags: ["Low-key", "Detail Focus", "Cool & Long Take"],
        desc: "감정에 휘둘리지 않고 묵묵히 현실의 세부적인 일들(Close)을 감당해내는 냉철한(Cool) 하드보일드 주인공입니다. 깊고 짙은 그림자(Shadow) 속에서 고요하고 긴 호흡(Long Take)으로 묵직하게 걸어 나가는, 세련되고 고독한 느와르 영화의 한 장면과 완벽히 겹쳐집니다."
    }
};

let currentQ = 0;
let scores = { A: 0, B: 0, C: 0, D: 0 };

const pages = {
    intro: document.getElementById('introPage'),
    question: document.getElementById('questionPage'),
    loading: document.getElementById('loadingPage'),
    result: document.getElementById('resultPage')
};

function showPage(pageId) {
    Object.values(pages).forEach(p => p.classList.remove('active'));
    pages[pageId].classList.add('active');
}

document.getElementById('startBtn').addEventListener('click', () => {
    currentQ = 0;
    scores = { A: 0, B: 0, C: 0, D: 0 };
    renderQuestion();
    showPage('question');
});

function renderQuestion() {
    if (currentQ >= questions.length) {
        calculateResult();
        return;
    }

    const q = questions[currentQ];
    document.getElementById('qNumber').textContent = `Q${currentQ + 1}.`;
    
    const parts = q.q.split('\n');
    if (parts.length > 1) {
        document.getElementById('qScene').textContent = parts[0];
        document.getElementById('qText').textContent = parts[1];
        document.getElementById('qScene').style.display = 'inline-block';
    } else {
        document.getElementById('qText').textContent = q.q;
        document.getElementById('qScene').style.display = 'none';
    }

    document.getElementById('progressFill').style.width = `${((currentQ) / questions.length) * 100}%`;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    // Animate options fade in
    q.a.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt.text;
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.addEventListener('click', () => {
            scores[opt.axis] += opt.val;
            currentQ++;
            renderQuestion();
        });
        optionsContainer.appendChild(btn);
    });
}

function calculateResult() {
    showPage('loading');
    
    // A: Light(>0) / Shadow(<=0)
    // B: Wide(>0) / Close(<=0)
    // C: Warm(>0) / Cool(<=0)
    // D: Long(>0) / Cut(<=0)
    
    let key = "";
    key += (scores.A > 0) ? "L" : "S";
    key += (scores.B > 0) ? "W" : "C";
    key += (scores.C > 0) ? "W" : "C";
    key += (scores.D > 0) ? "L" : "C";

    setTimeout(() => {
        const result = resultsData[key];
        document.getElementById('rTitle').textContent = result.title;
        document.getElementById('rImage').src = result.img;
        document.getElementById('rTag1').textContent = result.tags[0];
        document.getElementById('rTag2').textContent = result.tags[1];
        document.getElementById('rTag3').textContent = result.tags[2];
        document.getElementById('rDesc').textContent = result.desc;
        
        showPage('result');
    }, 2500); // 2.5s cinematic suspense loading
}

document.getElementById('saveBtn').addEventListener('click', () => {
    const captureArea = document.getElementById('captureArea');
    const btn = document.getElementById('saveBtn');
    const originalText = btn.innerText;
    
    btn.innerText = "🎬 포스터 저장 중...";
    btn.style.pointerEvents = "none";

    html2canvas(captureArea, { 
        scale: 2, 
        backgroundColor: '#111216', // match premium dark bg
        useCORS: true 
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `cinematic_persona.jpg`;
        link.href = canvas.toDataURL('image/jpeg', 0.9);
        link.click();
        
        btn.innerText = "✅ 갤러리에 저장 완료";
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.pointerEvents = "auto";
        }, 3000);
    });
});

document.getElementById('restartBtn').addEventListener('click', () => {
    showPage('intro');
});

// Viral Copy Link Button
document.getElementById('copyBtn').addEventListener('click', () => {
    const url = window.location.href;
    const btn = document.getElementById('copyBtn');
    
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            btn.innerText = "🔗 링크가 복사되었습니다!";
            setTimeout(() => { btn.innerText = "🔗 친구에게 테스트 공유하기"; }, 3000);
        }).catch(err => {
            alert("링크 복사에 실패했습니다.");
        });
    } else {
        // Fallback for older browsers
        alert("이 브라우저에서는 수동으로 주소를 복사해주세요.");
    }
});
