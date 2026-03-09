import { useState } from 'react'
import './index.css'

// maxFine: 만원 단위, maxPrison: 년 단위 (불법 문제만 설정)
const QUESTIONS = [
  {
    id: 1,
    emoji: '📶',
    title: '열려있으면 써도 되잖아?',
    situation: '이웃집 와이파이가 비밀번호 없이 열려있다.\n데이터가 아까워서 연결해서 잠깐 사용했다.',
    answer: '불법',
    lawName: '정보통신망 이용촉진 및 정보보호 등에 관한 법률 위반',
    punishment: '3년 이하 징역 또는 3천만원 이하 벌금',
    maxFine: 3000, maxPrison: 3,
    explanation: '비밀번호가 없어도 허가 없이 타인의 네트워크에 접속하는 것은 정보통신망법상 불법 침입이에요.',
    shock: '열려있으면 공짜? 그건 범죄예요 😱',
  },
  {
    id: 2,
    emoji: '🩸',
    title: '헌혈증도 중고거래 된다?',
    situation: '헌혈을 자주 해서 헌혈증이 많이 쌓였다.\n필요 없어서 당근마켓에 장당 5,000원에 팔았다.',
    answer: '불법',
    lawName: '혈액관리법 위반',
    punishment: '5년 이하 징역 또는 5천만원 이하 벌금',
    maxFine: 5000, maxPrison: 5,
    explanation: '헌혈증서는 양도·매매가 법으로 금지되어 있어요. 기증은 가능하지만 돈을 받고 파는 것은 엄연한 범죄예요.',
    shock: '선한 마음이었는데... 그게 중범죄였어요 😰',
  },
  {
    id: 3,
    emoji: '🎙️',
    title: '갑질 통화, 몰래 녹음해도 될까?',
    situation: '상사에게 매일 폭언을 들어서\n증거를 남기려고 통화 중에 몰래 녹음했다.',
    answer: '합법',
    lawName: '통신비밀보호법 (1자 동의 원칙)',
    punishment: '처벌 없음',
    explanation: '통화 당사자 본인이 직접 녹음하는 것은 합법이에요. 대화 참여자 중 1명(본인)이 동의하면 되는 "1자 동의 원칙"이 적용됩니다.',
    shock: '이건 합법! 갑질 증거 꼭 남기세요 💪',
  },
  {
    id: 4,
    emoji: '🚗',
    title: '먼저 끼어들었잖아, 내가 피해자인데',
    situation: '고속도로에서 옆 차가 갑자기 끼어들었다.\n너무 화가 나서 앞에 가서 급브레이크를 밟았다.',
    answer: '불법',
    lawName: '특수협박죄 (보복운전)',
    punishment: '1년 이상 10년 이하 징역',
    maxFine: 0, maxPrison: 10,
    explanation: '보복운전은 "자동차를 위험한 물건으로 사용한 협박"으로 특수협박죄가 적용돼요. 상대가 먼저 잘못했어도 면죄부가 되지 않아요.',
    shock: '내가 피해자인데 내가 더 큰 범죄자가 됐어요 😤',
  },
  {
    id: 5,
    emoji: '📦',
    title: '내 이름으로 온 택배인데 뜯으면 되잖아?',
    situation: '내 이름과 주소로 택배가 왔다.\n주문한 게 없어서 이상하지만 일단 뜯어봤다.',
    answer: '불법',
    lawName: '비밀침해죄',
    punishment: '3년 이하 징역 또는 500만원 이하 벌금',
    maxFine: 500, maxPrison: 3,
    explanation: '비록 자신의 이름이 적혀있어도 본인이 주문하지 않은 우편물을 개봉하면 비밀침해죄가 될 수 있어요. 반송하거나 배송사에 신고해야 해요.',
    shock: '내 이름이 있어도 열면 범죄예요 📬',
  },
  {
    id: 6,
    emoji: '💸',
    title: '친구한테 이자 받는 건 괜찮잖아?',
    situation: '친구에게 100만원을 빌려주면서\n한 달에 3만원씩 이자를 받기로 했다.',
    answer: '불법',
    lawName: '이자제한법 위반',
    punishment: '초과 이자 무효 + 2천만원 이하 벌금',
    maxFine: 2000, maxPrison: 0,
    explanation: '월 3만원은 연 이자율 36%예요. 이자제한법상 최고 이자율은 연 20%로, 이를 초과하면 위법이에요. 친구 사이도 예외 없어요.',
    shock: '친구 도와주다가 연 36% 고리대금... 위법이었어요 💰',
  },
  {
    id: 7,
    emoji: '🍺',
    title: '한강에서 맥주 마시면 불법?',
    situation: '날씨가 좋아서 친구들과\n한강공원에서 치킨에 맥주를 마셨다.',
    answer: '합법',
    lawName: '서울시 한강공원 조례',
    punishment: '처벌 없음',
    explanation: '서울시 한강공원은 조례에 따라 음주가 허용된 공간이에요. 단, 지자체마다 다를 수 있으니 다른 공원에서는 확인이 필요해요.',
    shock: '한강 치맥은 합법! 서울의 문화예요 🎉',
  },
  {
    id: 8,
    emoji: '🐕',
    title: '얌전한 강아지는 목줄 안 해도 되잖아?',
    situation: '우리 강아지는 사람을 좋아하고 얌전하다.\n목줄 없이 공원에서 자유롭게 뛰어놀게 해줬다.',
    answer: '불법',
    lawName: '동물보호법 위반',
    punishment: '과태료 최대 50만원',
    maxFine: 50, maxPrison: 0,
    explanation: '반려동물은 공공장소에서 반드시 2m 이하 목줄을 착용해야 해요. 아무리 얌전해도 예외는 없어요. 맹견은 입마개까지 필수예요.',
    shock: '얌전해도 목줄은 필수! 과태료 50만원이에요 🦮',
  },
  {
    id: 9,
    emoji: '⭐',
    title: '맛없는 음식에 별점 1점 주면 불법?',
    situation: '배달음식이 너무 짜서\n"음식이 너무 짜고 냄새가 났어요"라고 솔직하게 리뷰를 남겼다.',
    answer: '합법',
    lawName: '사실적시 — 정당한 소비자 권리',
    punishment: '처벌 없음',
    explanation: '실제 경험을 바탕으로 한 사실적 리뷰는 소비자의 정당한 권리예요. 단, 허위 사실이나 욕설을 포함하면 명예훼손·모욕죄가 될 수 있어요.',
    shock: '사실 기반 리뷰는 당연한 소비자 권리예요 ✍️',
  },
  {
    id: 10,
    emoji: '🎬',
    title: '영화관에서 10초만 찍는 건데?',
    situation: '재미있는 장면이 나와서 기억하고 싶어서\n스마트폰으로 영화 화면을 10초 촬영했다.',
    answer: '불법',
    lawName: '저작권법 + 영화비디오물진흥에관한법률 위반',
    punishment: '5년 이하 징역 또는 5천만원 이하 벌금',
    maxFine: 5000, maxPrison: 5,
    explanation: '영화관 내 촬영은 시간에 상관없이 모두 불법이에요. 10초도, 1초도 예외 없어요. 실제 단속 사례도 있으니 절대 하면 안 돼요.',
    shock: '10초도 5년 이하 징역... 영화관 촬영은 절대 안 돼요 🎦',
  },
  {
    id: 11,
    emoji: '💰',
    title: '길에서 주운 돈, 내 거 해도 되지 않나?',
    situation: '길에서 5만원 지폐를 주웠다.\n근처에 아무도 없어서 그냥 주머니에 넣었다.',
    answer: '불법',
    lawName: '점유이탈물횡령죄',
    punishment: '1년 이하 징역 또는 300만원 이하 벌금',
    maxFine: 300, maxPrison: 1,
    explanation: '길에서 주운 돈은 경찰서나 지자체에 신고해야 해요. 7일 내에 신고 안 하면 점유이탈물횡령죄가 성립돼요. 주인이 6개월 안에 안 나타나면 그때 내 것이 될 수 있어요.',
    shock: '주운 돈도 신고해야 해요! 그냥 가지면 범죄예요 💵',
  },
  {
    id: 12,
    emoji: '🍽️',
    title: '뷔페에서 남은 음식 포장해서 나오면?',
    situation: '뷔페에서 음식이 너무 맛있어서\n몰래 지퍼백에 담아 가방에 넣고 나왔다.',
    answer: '불법',
    lawName: '절도죄',
    punishment: '6년 이하 징역 또는 1천만원 이하 벌금',
    maxFine: 1000, maxPrison: 6,
    explanation: '뷔페 입장료는 "식당 안에서 먹을 권리"를 구매한 것이에요. 음식을 몰래 포장해서 나오는 것은 뷔페 재산을 훔치는 절도죄가 성립해요. 실제로 처벌된 판례가 있어요.',
    shock: '뷔페 포장은 절도죄... 실제 처벌 사례 있어요 🥡',
  },
  {
    id: 13,
    emoji: '🍻',
    title: '술 취한 친구한테 한 잔 더 권하면?',
    situation: '친구가 이미 많이 취했는데\n"야, 한 잔만 더 해!" 하면서 억지로 잔을 채워줬다.',
    answer: '불법',
    lawName: '경범죄처벌법 위반 (명정자 주류 제공)',
    punishment: '10만원 이하 벌금',
    maxFine: 10, maxPrison: 0,
    explanation: '이미 만취한 사람에게 술을 더 제공하는 것은 경범죄처벌법상 금지 행위예요. 실제로 단속되는 경우는 드물지만 엄연히 법으로 금지되어 있어요.',
    shock: '친구에게 "한 잔 더"가 범죄였어요 🍶',
  },
  {
    id: 14,
    emoji: '🚶',
    title: '차 없으면 빨간불도 건너도 되잖아?',
    situation: '새벽에 횡단보도 앞에 섰는데\n차가 한 대도 없어서 빨간불에 건넜다.',
    answer: '불법',
    lawName: '도로교통법 위반',
    punishment: '범칙금 3만원',
    maxFine: 3, maxPrison: 0,
    explanation: '보행자도 신호를 지켜야 해요. 차가 없어도 빨간불 횡단은 도로교통법 위반으로 범칙금 3만원이에요. 단속 카메라가 없어도 현장 단속되면 부과돼요.',
    shock: '차가 없어도 빨간불은 위반! 범칙금 3만원이에요 🚦',
  },
  {
    id: 15,
    emoji: '🌿',
    title: '산에서 나물 캐오면 안 되나?',
    situation: '등산하다 맛있어 보이는 고사리가 가득해서\n비닐봉지 한 가득 캐서 집에 가져왔다.',
    answer: '불법',
    lawName: '산림보호법 위반',
    punishment: '5년 이하 징역 또는 5천만원 이하 벌금',
    maxFine: 5000, maxPrison: 5,
    explanation: '국유림이나 공유림에서 산나물, 버섯 등을 무단으로 채취하는 것은 산림보호법 위반이에요. 사유지라면 더더욱 불법이에요. 소량이라도 단속 시 처벌받을 수 있어요.',
    shock: '나물 캐기도 최대 5년 징역... 산에선 눈으로만 봐요 🌲',
  },
]

const RESULTS = [
  {
    range: [13, 15],
    emoji: '🕊️',
    title: '법 없이 살 사람',
    subtitle: '법 감각이 완벽에 가까워요!',
    description: '일상 속 법률 상식이 정말 뛰어나네요. 이런 분이 주변에 있으면 든든할 것 같아요. 혹시 법조인이신가요?',
    color: '#4ecdc4',
  },
  {
    range: [10, 12],
    emoji: '😊',
    title: '모범 시민',
    subtitle: '꽤 좋은 법 감각을 갖고 있어요',
    description: '대부분의 상황에서 올바른 판단을 하셨어요. 몇 가지 의외의 법 조항만 조심하면 완벽해요.',
    color: '#45b7d1',
  },
  {
    range: [7, 9],
    emoji: '😅',
    title: '나도 모르게 범죄자',
    subtitle: '일상에 범죄가 숨어있었네요',
    description: '알고 보면 생각보다 많은 일상 행동이 범죄일 수 있어요. 오늘 알았으니 이제부터는 안전해요!',
    color: '#f9ca24',
  },
  {
    range: [4, 6],
    emoji: '😬',
    title: '잠재적 전과자',
    subtitle: '법적으로 위험한 상황이 많았어요',
    description: '모르는 것이 죄가 되는 세상이에요. 오늘 테스트로 법 감각을 업그레이드하세요!',
    color: '#f0932b',
  },
  {
    range: [0, 3],
    emoji: '🔒',
    title: '이미 전과자일지도?',
    subtitle: '법률 공부가 시급해요',
    description: '일상의 많은 행동이 사실은 범죄였어요. 하지만 지금 알았으니 다행이에요!',
    color: '#ff6b6b',
  },
]

function getResult(score) {
  return RESULTS.find(r => score >= r.range[0] && score <= r.range[1])
}

// 검사 멘트 — 케이스별
function getProsecutorLine(isCorrect, userChoice, correctAnswer) {
  if (isCorrect && correctAnswer === '불법') {
    return [
      '현명한 판단이오. 하지만 실제로 저질렀다면... 내가 직접 구형했을 텐데.',
      '정확하오. 피고인, 법을 알고 있군요. 경계하겠소.',
      '맞소. 이번엔 봐주겠소. 다음 문제도 그럴 수 있을지 두고 보겠소.',
    ]
  }
  if (isCorrect && correctAnswer === '합법') {
    return [
      '...합법이오. 이번엔 구형할 수 없소. 하지만 긴장을 풀지 마시오.',
      '옳소. 법을 잘 알고 있군요. 이번만 넘어가겠소.',
      '무죄요. 하지만 내 눈은 계속 피고인을 향해 있소.',
    ]
  }
  if (!isCorrect && correctAnswer === '불법') {
    return [
      '피고인! 이는 명백한 범죄요! 지금 당장 구형하겠소!',
      '몰랐다고요? 법 앞에 무지는 면죄부가 되지 않소!',
      '합법이라고 생각했소? 안타깝지만... 이것이 바로 범죄요!',
    ]
  }
  // wrong + was 합법
  return [
    '불법이라고 생각했소? 이건 합법이오. 하지만 의심하는 눈빛이 마음에 걸리는군요.',
    '피고인, 이번엔 무죄요. 하지만 범죄자처럼 생각하는 것 같아 걱정이오.',
    '무죄요. 그런데 왜 불법이라고 생각했소? 혹시 해본 적 있소?',
  ]
}

function getRandomLine(lines, seed) {
  return lines[seed % lines.length]
}

function formatFine(man) {
  if (man === 0) return null
  if (man >= 10000) return `${man / 10000}억원`
  if (man >= 1000) return `${man / 1000}천만원`
  if (man >= 100) return `${man / 100}백만원`
  return `${man}만원`
}

export default function App() {
  const [screen, setScreen] = useState('intro')
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [accumFine, setAccumFine] = useState(0)   // 누적 최대 벌금 (만원)
  const [accumPrison, setAccumPrison] = useState(0) // 누적 최대 징역 (년)
  const [selected, setSelected] = useState(null)
  const [isCorrect, setIsCorrect] = useState(false)

  function handleStart() {
    setCurrentQ(0)
    setScore(0)
    setAccumFine(0)
    setAccumPrison(0)
    setSelected(null)
    setScreen('question')
  }

  function handleAnswer(choice) {
    const q = QUESTIONS[currentQ]
    const correct = choice === q.answer
    if (correct) setScore(s => s + 1)
    if (!correct && q.answer === '불법') {
      setAccumFine(f => f + (q.maxFine || 0))
      setAccumPrison(p => p + (q.maxPrison || 0))
    }
    setSelected(choice)
    setIsCorrect(correct)
    setScreen('reveal')
  }

  function handleNext() {
    const next = currentQ + 1
    if (next >= QUESTIONS.length) {
      setScreen('result')
    } else {
      setCurrentQ(next)
      setSelected(null)
      setScreen('question')
    }
  }

  const q = QUESTIONS[currentQ]
  const result = getResult(score)

  if (screen === 'intro') {
    return (
      <div className="app">
        <div className="intro">
          <div className="intro-emoji">⚖️</div>
          <p className="prosecutor-label">검사 심문 시작</p>
          <h1 className="intro-title">법 없이 살 사람<br />테스트</h1>
          <p className="intro-sub">피고인, 일상 속 당신의 행동이<br />범죄인지 아닌지 묻겠소.</p>
          <p className="intro-badge">총 15문제 · 실제 판례 기반</p>
          <button className="btn-primary" onClick={handleStart}>심문 시작하기</button>
        </div>
      </div>
    )
  }

  if (screen === 'question') {
    return (
      <div className="app">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${(currentQ / QUESTIONS.length) * 100}%` }} />
        </div>
        <div className="progress-row">
          <span className="progress-text">{currentQ + 1} / {QUESTIONS.length}</span>
          {(accumFine > 0 || accumPrison > 0) && (
            <span className="guilt-counter">
              {accumPrison > 0 ? `⛓ ${accumPrison}년` : ''}{accumPrison > 0 && accumFine > 0 ? ' · ' : ''}{accumFine > 0 ? `💰${formatFine(accumFine)}` : ''} 구형 중
            </span>
          )}
        </div>
        <div className="question-wrap">
          <p className="prosecutor-question-header">⚖️ 검사가 묻겠소.</p>
          <div className="question-emoji">{q.emoji}</div>
          <h2 className="question-title">{q.title}</h2>
          <div className="situation-card">
            <p className="situation-label">피고인의 행동</p>
            {q.situation.split('\n').map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
          <p className="question-prompt">이 행동은 합법이오, 불법이오?</p>
          <div className="choice-row">
            <button className="choice-btn legal" onClick={() => handleAnswer('합법')}>✅ 합법</button>
            <button className="choice-btn illegal" onClick={() => handleAnswer('불법')}>🚫 불법</button>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'reveal') {
    const isLegal = q.answer === '합법'
    const prosecutorLine = getRandomLine(
      getProsecutorLine(isCorrect, selected, q.answer),
      currentQ
    )
    return (
      <div className="app">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }} />
        </div>
        <div className="progress-row">
          <span className="progress-text">{currentQ + 1} / {QUESTIONS.length}</span>
          {(accumFine > 0 || accumPrison > 0) && (
            <span className="guilt-counter">
              {accumPrison > 0 ? `⛓ ${accumPrison}년` : ''}{accumPrison > 0 && accumFine > 0 ? ' · ' : ''}{accumFine > 0 ? `💰${formatFine(accumFine)}` : ''} 구형 중
            </span>
          )}
        </div>
        <div className="reveal-wrap">
          <div className={`result-badge ${isCorrect ? 'correct' : 'wrong'}`}>
            {isCorrect ? '✅ 정답!' : '❌ 오답!'}
          </div>
          <div className={`answer-tag ${isLegal ? 'is-legal' : 'is-illegal'}`}>
            {q.answer}
          </div>
          <div className={`prosecutor-speech ${!isCorrect && !isLegal ? 'charging' : ''}`}>
            <span className="prosecutor-icon">👨‍⚖️</span>
            <p>"{prosecutorLine}"</p>
          </div>
          <div className="law-card">
            <div className="law-name">📋 {q.lawName}</div>
            <div className="law-punishment">⚖️ {q.punishment}</div>
          </div>
          <p className="explanation">{q.explanation}</p>
          <button className="btn-primary" onClick={handleNext}>
            {currentQ + 1 >= QUESTIONS.length ? '최후 선고 받기 →' : '다음 심문 →'}
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'result') {
    function handleShare() {
      const sentenceParts = []
      if (accumPrison > 0) sentenceParts.push(`징역 ${accumPrison}년`)
      if (accumFine > 0) sentenceParts.push(`벌금 ${formatFine(accumFine)}`)
      const sentenceText = sentenceParts.length > 0 ? sentenceParts.join(' + ') + ' 구형됨' : '무죄 선고!'
      const text = `나는 "법 없이 살 사람 테스트"에서 ${score}점!\n${result.emoji} ${result.title}\n${sentenceText}\n\n나도 몰랐던 일상 속 법률 상식 테스트해봐 👇`
      if (navigator.share) {
        navigator.share({ title: '법 없이 살 사람 테스트', text })
      } else {
        navigator.clipboard?.writeText(text).then(() => alert('클립보드에 복사됐어요!'))
      }
    }

    const totalPrison = accumPrison
    const totalFine = accumFine
    let verdict
    if (totalPrison === 0 && totalFine === 0) {
      verdict = '피고인을 무죄로 선고합니다. 법 없이도 살 수 있는 사람이오.'
    } else if (totalPrison === 0) {
      verdict = `피고인에게 벌금 ${formatFine(totalFine)}을 선고합니다. 반성하시오.`
    } else if (totalPrison <= 3) {
      verdict = `피고인에게 징역 ${totalPrison}년, 벌금 ${formatFine(totalFine)}을 구형합니다. 집행유예를 검토하겠소.`
    } else if (totalPrison <= 10) {
      verdict = `피고인에게 징역 ${totalPrison}년을 구형합니다! 변호사를 선임하는 것이 좋을 것이오.`
    } else {
      verdict = `피고인에게 징역 ${totalPrison}년, 벌금 ${formatFine(totalFine)}을 구형합니다! 지금 당장 변호사를 선임하시오!!!`
    }

    return (
      <div className="app">
        <div className="result-wrap">
          <p className="prosecutor-label">검사의 최후 선고</p>
          <div className="verdict-card">
            <p className="verdict-text">"{verdict}"</p>
            <span className="verdict-icon">👨‍⚖️</span>
          </div>
          {(accumPrison > 0 || accumFine > 0) && (
            <div className="sentence-summary">
              {accumPrison > 0 && <span className="sentence-tag prison">⛓ 징역 {accumPrison}년</span>}
              {accumFine > 0 && <span className="sentence-tag fine">💰 벌금 {formatFine(accumFine)}</span>}
            </div>
          )}
          <p className="result-score">{score} <span>/ {QUESTIONS.length}</span></p>
          <div className="result-emoji-big">{result.emoji}</div>
          <h2 className="result-title" style={{ color: result.color }}>{result.title}</h2>
          <p className="result-subtitle">{result.subtitle}</p>
          <p className="result-desc">{result.description}</p>
          <div className="result-stat-row">
            <div className="stat-box">
              <span className="stat-num correct-text">{score}</span>
              <span className="stat-label">정답</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-box">
              <span className="stat-num wrong-text">{QUESTIONS.length - score}</span>
              <span className="stat-label">오답</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-box">
              <span className="stat-num guilt-text">{QUESTIONS.length - score}</span>
              <span className="stat-label">놓친 법률</span>
            </div>
          </div>
          <button className="btn-share" onClick={handleShare}>결과 공유하기 📤</button>
          <button className="btn-restart" onClick={handleStart}>다시 심문받기</button>
        </div>
      </div>
    )
  }
}
