// ===== DATA =====
const TEMPLATES = [
  { id: 'email',      icon: '📧', name: '이메일 작성',    role: '비즈니스 커뮤니케이션 전문가',  task: '전문적이고 정중한 이메일을 작성해줘',  format: '제목 + 본문 형식, 200자 이내' },
  { id: 'translate',  icon: '🌍', name: '번역/교정',       role: '10년 경력 한영 전문 번역가',       task: '아래 텍스트를 자연스럽게 번역/교정해줘', format: '원문과 번역문 대조 형식' },
  { id: 'summary',    icon: '📝', name: '요약/정리',       role: '정보 큐레이션 전문가',              task: '핵심 내용만 간결하게 요약해줘',         format: '• 불릿 포인트 5개 이내' },
  { id: 'code',       icon: '💻', name: '코딩 도움',       role: '시니어 소프트웨어 엔지니어',        task: '아래 요구사항에 맞는 코드를 작성해줘',  format: '코드 블록 + 주석 포함 + 설명' },
  { id: 'marketing',  icon: '📣', name: '마케팅 카피',     role: '10년 경력 카피라이터',              task: '매력적인 마케팅 문구를 만들어줘',        format: '3가지 버전 제시 (짧게/보통/길게)' },
  { id: 'plan',       icon: '📋', name: '기획서/보고서',   role: '전략 컨설턴트',                     task: '체계적인 기획안/보고서를 작성해줘',      format: '목차 포함, 섹션별 구분' },
  { id: 'lesson',     icon: '📚', name: '수업/강의 자료',  role: '15년 경력 교육 전문가',             task: '효과적인 수업 자료/활동을 만들어줘',     format: '단계별 설명 + 예시 포함' },
  { id: 'sns',        icon: '📱', name: 'SNS 콘텐츠',      role: '소셜미디어 전략가',                 task: '바이럴될 SNS 게시물을 작성해줘',         format: '해시태그 포함, 이모지 활용' },
  { id: 'idea',       icon: '💡', name: '아이디어 발산',   role: '크리에이티브 디렉터',               task: '창의적인 아이디어를 최대한 많이 제안해줘', format: '번호 목록, 각 아이디어 1-2줄' },
  { id: 'debug',      icon: '🔍', name: '오류 해결',       role: '전문 트러블슈터',                   task: '이 문제/오류의 원인을 분석하고 해결책을 제시해줘', format: '원인 분석 → 해결 방법 → 예방책 순서' },
  { id: 'resume',     icon: '📄', name: '이력서/자소서',   role: '채용 전문가 (HR 헤드헌터)',          task: '인상적인 이력서/자기소개서 내용을 작성해줘', format: 'STAR 기법 활용, 구체적 수치 포함' },
  { id: 'study',      icon: '🎓', name: '공부/학습',       role: '과외 선생님 (해당 분야 전문가)',     task: '이 개념을 쉽고 명확하게 설명해줘',      format: '개념 설명 → 예시 → 핵심 정리 순서' },
  { id: 'meeting',    icon: '🤝', name: '회의록/정리',     role: '프로젝트 매니저',                   task: '회의 내용을 체계적으로 정리해줘',        format: '결정사항/액션아이템/담당자 분리' },
  { id: 'analysis',   icon: '📊', name: '데이터 분석',     role: '데이터 분석가',                     task: '아래 데이터/정보를 분석하고 인사이트를 도출해줘', format: '주요 발견사항 + 시각화 제안 + 권고사항' },
  { id: 'creative',   icon: '✍️', name: '창작/글쓰기',    role: '베스트셀러 작가',                   task: '매력적인 글/이야기를 써줘',             format: '분위기와 톤 일관성 유지, 생생한 묘사' },
  { id: 'feedback',   icon: '💬', name: '피드백/평가',     role: '시니어 멘토',                       task: '아래 내용에 대해 건설적인 피드백을 해줘', format: '잘한 점 → 개선점 → 구체적 제안 순서' },
  { id: 'travel',     icon: '✈️', name: '여행 계획',       role: '여행 전문가 (현지 가이드)',          task: '완벽한 여행 일정을 짜줘',               format: '날짜별 일정표 형식, 예산 포함' },
  { id: 'recipe',     icon: '🍳', name: '요리/레시피',     role: '전문 셰프',                         task: '맛있는 레시피를 알려줘',                format: '재료 목록 → 단계별 조리법 → 팁' },
  { id: 'health',     icon: '💪', name: '건강/운동',       role: '공인 트레이너 + 영양사',             task: '나에게 맞는 건강/운동 계획을 만들어줘',  format: '주간 일정표, 주의사항 포함' },
  { id: 'investment', icon: '💰', name: '투자/재테크',     role: '파이낸셜 어드바이저',               task: '이 투자 상품/전략에 대해 분석해줘',      format: '장단점 비교, 리스크 분석, 개인 의견' }
];

const ROLE_EXAMPLES = ['시니어 마케터', '영어 선생님', '법률 전문가', 'UX 디자이너', '스타트업 창업자', '재무 분석가'];

const FORMAT_OPTIONS = [
  '번호 목록', '불릿 포인트', '표 형식', '단계별 설명',
  '500자 이내', '1000자 이내', '3가지 예시', '마크다운 형식'
];

// ===== STATE =====
let selectedFormat = '';
let generatedPrompt = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderTemplates();
  renderRoleExamples();
  renderFormatChips();
});

function renderTemplates() {
  const grid = document.getElementById('templateGrid');
  grid.innerHTML = TEMPLATES.map(t => `
    <button class="template-btn" onclick="selectTemplate('${t.id}')" id="tmpl-${t.id}">
      <span class="tmpl-icon">${t.icon}</span>
      <span class="tmpl-name">${t.name}</span>
    </button>
  `).join('');
}

function renderRoleExamples() {
  const el = document.getElementById('roleExamples');
  el.innerHTML = ROLE_EXAMPLES.map(r => `
    <span class="example-chip" onclick="setRole('${r}')">${r}</span>
  `).join('');
}

function renderFormatChips() {
  const el = document.getElementById('formatChips');
  el.innerHTML = FORMAT_OPTIONS.map(f => `
    <span class="format-chip" onclick="toggleFormat('${f}')" id="fmt-${encodeLabel(f)}">${f}</span>
  `).join('');
}

function encodeLabel(str) {
  return str.replace(/\s/g, '_').replace(/[^a-zA-Z0-9_가-힣]/g, '');
}

// ===== TEMPLATE SELECT =====
function selectTemplate(id) {
  const tmpl = TEMPLATES.find(t => t.id === id);
  if (!tmpl) return;

  // Clear active
  document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(`tmpl-${id}`).classList.add('active');

  document.getElementById('roleInput').value = tmpl.role;
  document.getElementById('contextInput').value = '';
  document.getElementById('taskInput').value = tmpl.task;
  document.getElementById('formatInput').value = tmpl.format;

  // Clear format chips
  selectedFormat = '';
  document.querySelectorAll('.format-chip').forEach(c => c.classList.remove('selected'));

  // Scroll to builder
  document.querySelector('.builder-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setRole(role) {
  document.getElementById('roleInput').value = role;
}

function toggleFormat(label) {
  const id = `fmt-${encodeLabel(label)}`;
  const el = document.getElementById(id);
  const formatInput = document.getElementById('formatInput');

  if (selectedFormat === label) {
    selectedFormat = '';
    el.classList.remove('selected');
    if (formatInput.value === label) formatInput.value = '';
  } else {
    document.querySelectorAll('.format-chip').forEach(c => c.classList.remove('selected'));
    selectedFormat = label;
    el.classList.add('selected');
    formatInput.value = label;
  }
}

// ===== GENERATE =====
function generatePrompt() {
  const role    = document.getElementById('roleInput').value.trim();
  const context = document.getElementById('contextInput').value.trim();
  const task    = document.getElementById('taskInput').value.trim();
  const format  = document.getElementById('formatInput').value.trim();
  const addExample    = document.getElementById('addExampleToggle').checked;
  const addConstraint = document.getElementById('addConstraintToggle').checked;
  const koreanOnly    = document.getElementById('koreanOnlyToggle').checked;

  if (!task) {
    alert('📋 최소한 "요청 사항(Task)"은 입력해주세요!');
    return;
  }

  // Build prompt
  const lines = [];

  if (role) {
    lines.push(`## 역할\n당신은 ${role}입니다.`);
  }

  if (context) {
    lines.push(`## 배경/상황\n${context}`);
  }

  lines.push(`## 요청 사항\n${task}`);

  if (format) {
    lines.push(`## 출력 형식\n${format}`);
  }

  if (addExample) {
    lines.push(`## 참고\n답변을 시작하기 전에, 내 요청을 제대로 이해했는지 한 줄로 확인해줘. 그 다음 답변을 제공해줘.`);
  }

  if (addConstraint) {
    lines.push(`## 제약 조건\n- 불필요한 서론 없이 바로 본론부터 시작\n- 추측이 필요한 경우 명확히 표시\n- 확실하지 않은 정보는 포함하지 말 것`);
  }

  if (koreanOnly) {
    lines.push(`## 언어\n반드시 한국어로 답변해줘.`);
  }

  generatedPrompt = lines.join('\n\n');

  // Show output
  const outputBox = document.getElementById('outputBox');
  outputBox.textContent = generatedPrompt;

  const outputSection = document.getElementById('outputSection');
  outputSection.style.display = 'block';
  outputSection.scrollIntoView({ behavior: 'smooth' });

  // Score
  showScore(role, context, task, format, addExample, addConstraint);

  // Button feedback
  const btn = document.getElementById('generateBtn');
  btn.innerHTML = '<span>✅</span> 생성 완료!';
  btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
  setTimeout(() => {
    btn.innerHTML = '<span class="btn-icon">⚡</span> 프롬프트 생성하기';
    btn.style.background = '';
  }, 2000);
}

function showScore(role, context, task, format, example, constraint) {
  const scores = {
    '역할 설정': role ? 100 : 0,
    '배경 상황': context ? Math.min(100, context.length / 50 * 100) : 0,
    '요청 구체성': Math.min(100, task.length / 80 * 100),
    '형식 지정': format ? 100 : 30,
  };

  const overall = Math.round(Object.values(scores).reduce((a, b) => a + b, 0) / Object.keys(scores).length);

  const el = document.getElementById('promptScore');
  el.innerHTML = `
    <strong>프롬프트 품질 평가:</strong>
    ${Object.entries(scores).map(([name, val]) => `
      <span class="score-item">
        ${name}
        <span class="score-bar"><span class="score-fill" style="width:${val}%"></span></span>
      </span>
    `).join('')}
    <span style="margin-left:auto;font-weight:700;color:var(--accent)">종합 ${overall}점</span>
  `;
}

// ===== COPY =====
function copyPrompt() {
  if (!generatedPrompt) return;
  navigator.clipboard.writeText(generatedPrompt).then(() => {
    const icon = document.getElementById('copyIcon');
    icon.textContent = '✅';
    setTimeout(() => { icon.textContent = '📋'; }, 2000);
  });
}

// ===== SHARE =====
function shareCard() {
  if (!generatedPrompt) return;
  const preview = document.getElementById('shareCardPreview');
  const task = document.getElementById('taskInput').value.trim();

  preview.textContent = `⚡ PromptCraftKR — AI 프롬프트 공유\n\n${generatedPrompt.slice(0, 300)}${generatedPrompt.length > 300 ? '...' : ''}\n\n📌 promptcraftkr.github.io`;

  document.getElementById('shareModal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('shareModal').style.display = 'none';
}

function downloadCard() {
  const text = document.getElementById('shareCardPreview').textContent;
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'my-prompt.txt';
  a.click();
  URL.revokeObjectURL(url);
}

// ===== RESET =====
function resetAll() {
  document.getElementById('roleInput').value = '';
  document.getElementById('contextInput').value = '';
  document.getElementById('taskInput').value = '';
  document.getElementById('formatInput').value = '';
  document.getElementById('outputSection').style.display = 'none';
  document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.format-chip').forEach(c => c.classList.remove('selected'));
  selectedFormat = '';
  generatedPrompt = '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
