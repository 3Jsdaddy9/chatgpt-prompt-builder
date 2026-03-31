# 💼 연봉협상 시뮬레이터

현재·제안·목표 연봉 **3개를 동시에 비교**하는 세후 실수령액 계산기.
2026년 4대보험 기준 · 소득세 간이세액표 내장 · 외부 API 없음.

## 주요 기능

| 기능 | 설명 |
|------|------|
| 3개 연봉 동시 비교 | 현재·제안·목표 연봉 나란히 |
| 공제 상세 내역 | 국민연금·건강보험·장기요양·고용보험·소득세·지방소득세 |
| 차액 하이라이트 | 제안·목표 vs 현재 월 실수령액 증감 색상 표시 |
| SNS 공유 카드 | 1080×1080 PNG 다운로드 (html2canvas) |
| URL 공유 | `?c=5000&o=5500&t=6000` 파라미터 직렬화 |
| 부양가족 선택 | 0~5명 기준 소득세 간이세액표 적용 |

## 2026년 보험료율

| 항목 | 요율 |
|------|------|
| 국민연금 | 4.5% (월 상한 553,500원) |
| 건강보험 | 3.545% |
| 장기요양보험 | 건강보험료 × 12.95% |
| 고용보험 | 0.9% |
| 소득세 | 간이세액표 (부양가족 0~5명) |
| 지방소득세 | 소득세 × 10% |

## 파일 구조

```
current_app/
├── index.html   # 메인 HTML (AdSense placeholder 포함)
├── style.css    # 스타일 (반응형, 다크 헤더, 3컬럼 그리드)
├── app.js       # 세금 계산 로직 + URL 공유
├── card.js      # html2canvas 공유 카드 생성
├── README.md    # 이 파일
└── DONE         # 완료 신호
```

## 배포 방법

### Vercel (권장)
```bash
# 1. Vercel CLI 설치
npm i -g vercel

# 2. 배포 (정적 파일 자동 감지)
cd current_app
vercel --prod
```

### GitHub Pages
```bash
# 1. 레포 생성 후 current_app 내용 푸시
git init
git add .
git commit -m "init: 연봉협상 시뮬레이터"
git remote add origin https://github.com/YOUR_ID/salary-sim.git
git push -u origin main

# 2. Settings → Pages → Source: main branch / root
```

### Netlify 드래그앤드롭
Netlify 대시보드에서 `current_app` 폴더를 드래그 앤 드롭.

## AdSense 적용 방법

### 1. `<head>` 내 스크립트 삽입
`index.html`에서 `<!-- ADSENSE_HEAD -->` 주석을 아래로 교체:
```html
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX" crossorigin="anonymous"></script>
```

### 2. 광고 슬롯 1 (비교 테이블 하단) 교체
`<!-- ADSENSE_SLOT_1 -->` 주석을 교체:
```html
<ins class="adsbygoogle"
     style="display:block"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="XXXXXXXXXX"
     data-ad-format="auto"
     data-full-width-responsive="true"></ins>
<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
```

### 3. 광고 슬롯 2 (페이지 하단) 교체
`<!-- ADSENSE_SLOT_2 -->` 주석을 동일한 방식으로 교체.

### 4. Google Search Console 등록
1. [search.google.com/search-console](https://search.google.com/search-console) 접속
2. 속성 추가 → 배포 URL 입력
3. HTML 메타태그 방식으로 소유권 확인
4. sitemap.xml 제출 (단순 1페이지라면 생략 가능)

## 예상 수익 키워드

- `연봉 실수령액 계산기` (월 검색량 약 15,000~25,000)
- `연봉협상 시뮬레이터` (신규 키워드, 경쟁 없음)
- `세후 월급 계산 2026` (이직 시즌 12~3월 급증)

## 주의사항

- 본 계산기는 **참고용**이며, 실제 원천징수액과 차이가 있을 수 있습니다.
- 소득세는 근로소득 간이세액표(2026) 근사값을 사용합니다.
- 정확한 세액은 국세청 홈택스 또는 급여 담당자에게 문의하세요.
