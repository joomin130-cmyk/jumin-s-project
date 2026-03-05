import { useState } from 'react';
import {
  Button,
  TextField,
  SegmentedControl,
  Badge,
  TextButton,
} from '../design-system/index';

// ── 아이콘 ────────────────────────────────────────────────────────────────────

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

// ── 피처 카드 내부 미니 UI 목업 ───────────────────────────────────────────────

function ChatMockup() {
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6, height: '100%' }}>
      {/* 상대 메시지 */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
        <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#c9e2ff', flexShrink: 0 }} />
        <div style={{ background: '#fff', borderRadius: '10px 10px 10px 2px', padding: '6px 10px', maxWidth: 120 }}>
          <div style={{ height: 7, background: '#d1d6db', borderRadius: 4, marginBottom: 3, width: 80 }} />
          <div style={{ height: 7, background: '#d1d6db', borderRadius: 4, width: 55 }} />
        </div>
      </div>
      {/* 내 메시지 */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ background: '#3182f6', borderRadius: '10px 10px 2px 10px', padding: '6px 10px', maxWidth: 100 }}>
          <div style={{ height: 7, background: 'rgba(255,255,255,0.7)', borderRadius: 4, width: 70 }} />
        </div>
      </div>
      {/* 상대 메시지 */}
      <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
        <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#aeefd5', flexShrink: 0 }} />
        <div style={{ background: '#fff', borderRadius: '10px 10px 10px 2px', padding: '6px 10px', maxWidth: 120 }}>
          <div style={{ height: 7, background: '#d1d6db', borderRadius: 4, width: 90 }} />
        </div>
      </div>
      {/* 입력창 */}
      <div style={{ marginTop: 'auto', background: '#fff', borderRadius: 20, padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 6, border: '1px solid #e5e8eb' }}>
        <div style={{ flex: 1, height: 7, background: '#e5e8eb', borderRadius: 4 }} />
        <div style={{ width: 18, height: 18, borderRadius: '50%', background: '#3182f6' }} />
      </div>
    </div>
  );
}

function MailMockup() {
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {[
        { dot: '#3182f6', w1: 70, w2: 90, bold: true },
        { dot: '#8b95a1', w1: 55, w2: 80, bold: false },
        { dot: '#8b95a1', w1: 65, w2: 75, bold: false },
      ].map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 0', borderBottom: i < 2 ? '1px solid #f2f4f6' : 'none' }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.dot, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ height: 7, background: item.bold ? '#333d4b' : '#b0b8c1', borderRadius: 4, marginBottom: 3, width: item.w1 }} />
            <div style={{ height: 6, background: '#e5e8eb', borderRadius: 4, width: item.w2 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function WhiteboardMockup() {
  return (
    <div style={{ padding: '10px 12px', position: 'relative', height: '100%' }}>
      {/* 네모 */}
      <div style={{ position: 'absolute', top: 10, left: 12, width: 52, height: 36, border: '2px solid #3182f6', borderRadius: 6 }} />
      {/* 동그라미 */}
      <div style={{ position: 'absolute', top: 14, right: 20, width: 38, height: 38, border: '2px solid #fe9800', borderRadius: '50%' }} />
      {/* 화살표 선 */}
      <svg style={{ position: 'absolute', top: 30, left: 60 }} width="40" height="20" viewBox="0 0 40 20">
        <line x1="0" y1="10" x2="35" y2="10" stroke="#8b95a1" strokeWidth="1.5" />
        <polyline points="28,5 35,10 28,15" fill="none" stroke="#8b95a1" strokeWidth="1.5" />
      </svg>
      {/* 텍스트 줄 */}
      <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ height: 5, background: '#e5e8eb', borderRadius: 3, width: '70%' }} />
        <div style={{ height: 5, background: '#e5e8eb', borderRadius: 3, width: '50%' }} />
      </div>
    </div>
  );
}

function CalendarMockup() {
  const days = ['월', '화', '수', '목', '금'];
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* 달력 헤더 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
        {days.map(d => (
          <div key={d} style={{ fontSize: 9, color: '#8b95a1', fontWeight: 600, width: 20, textAlign: 'center' }}>{d}</div>
        ))}
      </div>
      {/* 날짜 */}
      {[
        [14, 15, 16, 17, 18],
        [21, 22, 23, 24, 25],
      ].map((row, ri) => (
        <div key={ri} style={{ display: 'flex', justifyContent: 'space-between' }}>
          {row.map((d, di) => (
            <div key={d} style={{
              width: 20, height: 20,
              borderRadius: '50%',
              background: ri === 0 && di === 2 ? '#3182f6' : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 9,
              color: ri === 0 && di === 2 ? '#fff' : '#333d4b',
              fontWeight: ri === 0 && di === 2 ? 700 : 400,
            }}>{d}</div>
          ))}
        </div>
      ))}
      {/* 일정 항목 */}
      <div style={{ background: '#e8f3ff', borderRadius: 4, padding: '3px 6px', display: 'flex', alignItems: 'center', gap: 4 }}>
        <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#3182f6' }} />
        <div style={{ height: 5, background: '#90c2ff', borderRadius: 3, width: 70 }} />
      </div>
    </div>
  );
}

function VideoCallMockup() {
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6, height: '100%' }}>
      {/* 비디오 그리드 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
        {[
          { bg: '#1a2a42', emoji: '😊' },
          { bg: '#1a3322', emoji: '😄' },
          { bg: '#2a1a42', emoji: '🙂' },
          { bg: '#2a2a1a', emoji: '😎' },
        ].map((cell, i) => (
          <div key={i} style={{
            background: cell.bg,
            borderRadius: 6,
            height: 38,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16,
          }}>
            {cell.emoji}
          </div>
        ))}
      </div>
      {/* 컨트롤 바 */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 2 }}>
        {['🎤', '📹', '📞'].map((icon, i) => (
          <div key={i} style={{
            width: 26, height: 26,
            borderRadius: '50%',
            background: i === 2 ? '#f04452' : '#e5e8eb',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11,
          }}>{icon}</div>
        ))}
      </div>
    </div>
  );
}

function SearchMockup() {
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {/* 검색창 */}
      <div style={{ background: '#f2f4f6', borderRadius: 20, padding: '5px 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8b95a1" strokeWidth="2.5">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <div style={{ height: 6, background: '#d1d6db', borderRadius: 3, width: 70 }} />
      </div>
      {/* 결과 항목 */}
      {[80, 60, 90].map((w, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 0', borderBottom: i < 2 ? '1px solid #f2f4f6' : 'none' }}>
          <div style={{ width: 20, height: 20, borderRadius: 4, background: ['#e8f3ff', '#f0faf6', '#fff3e0'][i], flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ height: 6, background: '#333d4b', borderRadius: 3, width: w, marginBottom: 3 }} />
            <div style={{ height: 5, background: '#e5e8eb', borderRadius: 3, width: w * 0.7 }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function TodoMockup() {
  const items = [
    { done: true, label: 85 },
    { done: true, label: 60 },
    { done: false, label: 75 },
    { done: false, label: 50 },
  ];
  return (
    <div style={{ padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 16, height: 16, borderRadius: 4, flexShrink: 0,
            background: item.done ? '#3182f6' : 'transparent',
            border: item.done ? 'none' : '1.5px solid #d1d6db',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {item.done && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
          </div>
          <div style={{
            height: 6, borderRadius: 3,
            background: item.done ? '#d1d6db' : '#333d4b',
            width: item.label,
            opacity: item.done ? 0.5 : 1,
          }} />
        </div>
      ))}
    </div>
  );
}

// ── 기능 카드 컴포넌트 ────────────────────────────────────────────────────────

type FeatureMockupProps = { bg: string; children: React.ReactNode; label: string; desc: string };

function FeatureCard({ bg, children, label, desc }: FeatureMockupProps) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 20,
      border: '1px solid var(--color-border)',
      overflow: 'hidden',
      transition: 'box-shadow 0.15s ease, transform 0.15s ease',
      cursor: 'pointer',
    }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = '0 6px 24px rgba(0,0,0,0.09)';
        el.style.transform = 'translateY(-3px)';
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement;
        el.style.boxShadow = 'none';
        el.style.transform = 'translateY(0)';
      }}
    >
      {/* 미니 UI 목업 영역 */}
      <div style={{
        background: bg,
        height: 140,
        overflow: 'hidden',
        position: 'relative',
      }}>
        {children}
      </div>
      {/* 라벨 영역 */}
      <div style={{ padding: '14px 16px' }}>
        <div style={{ fontSize: 'var(--st2-size)', fontWeight: 700, color: 'var(--color-text)', marginBottom: 3 }}>
          {label}
        </div>
        <div style={{ fontSize: 'var(--st11-size)', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
          {desc}
        </div>
      </div>
    </div>
  );
}

// ── FAQ 아이템 ───────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--color-border)' }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', padding: '20px 0',
          background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: 16,
        }}
      >
        <span style={{ fontSize: 'var(--st1-size)', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.5 }}>
          {q}
        </span>
        <span style={{ color: 'var(--color-text-secondary)' }}>
          <ChevronDownIcon open={open} />
        </span>
      </button>
      {open && (
        <div style={{ paddingBottom: 20, fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
          {a}
        </div>
      )}
    </div>
  );
}

// ── 섹션 공통 레이아웃 ────────────────────────────────────────────────────────

function SectionWrap({ bg = '#fff', children, style = {} }: {
  bg?: string; children: React.ReactNode; style?: React.CSSProperties
}) {
  return (
    <section style={{ background: bg, padding: '80px 0', ...style }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 40px' }}>
        {children}
      </div>
    </section>
  );
}

// ── 섹션 헤딩 ─────────────────────────────────────────────────────────────────

function SectionHeading({ badge, title, desc, align = 'left' }: {
  badge?: string; title: React.ReactNode; desc?: string; align?: 'left' | 'center'
}) {
  return (
    <div style={{ textAlign: align, marginBottom: 40 }}>
      {badge && (
        <Badge variant="fill" color="blue" size="small" style={{ marginBottom: 14 }}>
          {badge}
        </Badge>
      )}
      <h2 style={{
        fontSize: 'var(--t2-size)', fontWeight: 700,
        color: 'var(--color-text)', margin: badge ? '0 0 12px' : '0 0 12px',
        lineHeight: 1.35, letterSpacing: '-0.5px',
      }}>
        {title}
      </h2>
      {desc && (
        <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.7 }}>
          {desc}
        </p>
      )}
    </div>
  );
}

// ── 데이터 ────────────────────────────────────────────────────────────────────

const FEATURES_개인 = [
  { label: '채팅', desc: '팀원과 빠르게 소통', bg: '#f0f7ff', mockup: <ChatMockup /> },
  { label: '메일', desc: '업무 메일을 한 곳에', bg: '#fafafa', mockup: <MailMockup /> },
  { label: '화이트보드', desc: '아이디어를 자유롭게', bg: '#fffaf0', mockup: <WhiteboardMockup /> },
  { label: '알린터', desc: '일정 관리 한 번에', bg: '#f0fff6', mockup: <CalendarMockup /> },
  { label: '화상회의', desc: '어디서든 회의', bg: '#1a2040', mockup: <VideoCallMockup /> },
  { label: '통합검색', desc: '모든 내용 한 번에 검색', bg: '#f5f5f5', mockup: <SearchMockup /> },
  { label: '할 일 관리', desc: '할 일을 체계적으로', bg: '#f8f8ff', mockup: <TodoMockup /> },
];

const FEATURES_그룹 = [
  { label: '팀 채널', desc: '채널별 그룹 소통', bg: '#f0f7ff', mockup: <ChatMockup /> },
  { label: '공유 문서', desc: '팀 문서 공동 편집', bg: '#fafafa', mockup: <TodoMockup /> },
  { label: '협업 캘린더', desc: '팀 일정 공유', bg: '#f0fff6', mockup: <CalendarMockup /> },
  { label: '대시보드', desc: '팀 현황 한 눈에', bg: '#fffaf0', mockup: <WhiteboardMockup /> },
  { label: '화상회의', desc: '그룹 화상 회의', bg: '#1a2040', mockup: <VideoCallMockup /> },
  { label: '팀 검색', desc: '멤버·문서 통합 검색', bg: '#f5f5f5', mockup: <SearchMockup /> },
  { label: '보고서', desc: '팀 성과 리포트', bg: '#f8f8ff', mockup: <MailMockup /> },
];

const FAQ_ITEMS = [
  { q: '운전자보험은 자동차보험과 어떻게 다른가요?', a: '자동차보험은 차량 사고로 인한 상대방 피해와 차량 손해를 보장하는 반면, 운전자보험은 운전자 본인의 형사·민사 법적 비용과 신체 피해를 보장합니다.' },
  { q: '운전자보험이 없으면 어떻게 되나요?', a: '사고 발생 시 형사합의금, 변호사 선임 비용 등 수천만 원 이상의 비용이 개인 부담이 될 수 있습니다. 운전자보험은 이러한 리스크를 커버해 드립니다.' },
  { q: '운전자보험 가입 시 주의할 사항이 있나요?', a: '보장 범위, 보험료, 면책 조건 등을 꼼꼼히 확인하세요. 특히 형사합의금 한도와 변호사 선임 비용 한도를 확인하는 것이 중요합니다.' },
  { q: '사고 발생 시 어떻게 보험금을 신청하나요?', a: '카카오톡 채널 또는 앱에서 보험금 청구가 가능합니다. 필요 서류 안내부터 지급까지 빠르게 처리해 드립니다.' },
];

// ── 메인 컴포넌트 ─────────────────────────────────────────────────────────────

export function TossImpactLanding() {
  const [featureTab, setFeatureTab] = useState<'개인' | '그룹'>('개인');
  const [phone, setPhone] = useState('');

  const features = featureTab === '개인' ? FEATURES_개인 : FEATURES_그룹;

  return (
    <div style={{ fontFamily: 'var(--font-family)', overflowX: 'hidden' }}>

      {/* ── 1. Hero ─────────────────────────────────────────────────────────── */}
      <section style={{
        minHeight: 480,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        textAlign: 'center', padding: '100px 40px',
        background: `
          radial-gradient(ellipse at 10% 50%, rgba(160, 90, 255, 0.45) 0%, transparent 48%),
          radial-gradient(ellipse at 88% 25%, rgba(70, 190, 240, 0.4) 0%, transparent 45%),
          radial-gradient(ellipse at 55% 85%, rgba(90, 210, 140, 0.38) 0%, transparent 48%),
          radial-gradient(ellipse at 72% 72%, rgba(255, 215, 70, 0.38) 0%, transparent 44%),
          radial-gradient(ellipse at 30% 75%, rgba(110, 160, 255, 0.3) 0%, transparent 44%),
          #eef2ff
        `,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* 배경 장식 */}
        <div style={{ position: 'absolute', top: -80, left: -100, width: 340, height: 340, borderRadius: '50%', background: 'rgba(150, 70, 255, 0.12)', filter: 'blur(70px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -60, right: -80, width: 300, height: 300, borderRadius: '50%', background: 'rgba(70, 210, 120, 0.15)', filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h1 style={{ fontSize: 56, fontWeight: 900, letterSpacing: '-2px', color: '#191f28', margin: '0 0 18px', lineHeight: 1.05, whiteSpace: 'nowrap' }}>
            toss <span style={{ fontWeight: 900 }}>impact</span>
          </h1>
          <p style={{ fontSize: 'var(--t5-size)', fontWeight: 500, color: 'var(--color-text-secondary)', margin: 0, letterSpacing: '-0.2px' }}>
            토스가 바꾸는 세상의 기준들
          </p>
        </div>
      </section>

      {/* ── 2. 기능 소개 ──────────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 0', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 40px' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 8px', lineHeight: 1.35, letterSpacing: '-0.5px',
          }}>
            요즘 가장 필요한 기능<br />지금 바로 사용 할 수 있어요
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 32px' }}>
            업무에 필요한 모든 기능을 하나의 앱에서
          </p>

          {/* 탭 */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
            <SegmentedControl
              value={featureTab}
              onChange={v => setFeatureTab(v as '개인' | '그룹')}
              options={[{ value: '개인', label: '개인' }, { value: '그룹', label: '그룹' }]}
            />
          </div>

          {/* 카드 그리드 — 4 + 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {features.map(feat => (
              <FeatureCard key={feat.label} bg={feat.bg} label={feat.label} desc={feat.desc}>
                {feat.mockup}
              </FeatureCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. 키오스크 비교 ──────────────────────────────────────────────────── */}
      <SectionWrap bg="var(--grey50)">
        <SectionHeading
          badge="토스 포스"
          title={<>큰 키오스크 대비<br />더 쉬운 사용법, 저렴한 가격</>}
          desc="음식점에서 직접 주문을 받는 건 이제 그만. 토스 포스로 바꾸면 훨씬 간단하고 저렴하게 운영할 수 있어요."
        />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {/* 일반 키오스크 */}
          <div style={{
            background: '#fff', borderRadius: 20,
            border: '1.5px solid var(--color-border)', padding: '32px 28px',
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 16, background: 'var(--grey100)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 20,
            }}>🖥️</div>
            <div style={{ fontSize: 'var(--st6-size)', color: 'var(--color-text-secondary)', marginBottom: 6 }}>
              기기 설치·수거
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-text)', letterSpacing: '-0.8px' }}>
              100만원 이상
            </div>
          </div>
          {/* 토스 포스 */}
          <div style={{
            background: 'var(--color-primary)', borderRadius: 20,
            padding: '32px 28px', position: 'relative',
          }}>
            <div style={{ position: 'absolute', top: 16, right: 16 }}>
              <span style={{
                fontSize: 11, fontWeight: 700, color: '#fff',
                background: 'rgba(255,255,255,0.2)', padding: '3px 10px', borderRadius: 20,
              }}>토스 포스</span>
            </div>
            <div style={{
              width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, marginBottom: 20,
            }}>📱</div>
            <div style={{ fontSize: 'var(--st6-size)', color: 'rgba(255,255,255,0.75)', marginBottom: 6 }}>
              토스 포스 사용 시
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: '-0.8px' }}>
              1만원 이하
            </div>
          </div>
        </div>
      </SectionWrap>

      {/* ── 4. 월 비용 비교 ───────────────────────────────────────────────────── */}
      <SectionWrap>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <SectionHeading
              title={<>최대 대비해서<br />월 1만원이 안 넘어요</>}
              desc={`각종 수수료와 부대 비용을 합쳐도\n기존 키오스크 대비 훨씬 저렴해요.`}
            />
            <TextButton size="medium" style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: 4, padding: 0 }}>
              자세히 알아보기
            </TextButton>
          </div>

          <div style={{ background: 'var(--grey50)', borderRadius: 20, padding: '24px 28px', border: '1px solid var(--color-border)' }}>
            {[
              { label: '주문 수수료', old: '2,000원', new_: '0원' },
              { label: '정산 수수료', old: '1,500원', new_: '500원' },
              { label: '기기 렌탈', old: '3,000원', new_: '무료' },
              { label: '유지보수', old: '500원', new_: '무료' },
              { label: '고객지원', old: '1,500원', new_: '무료' },
            ].map((row, i, arr) => (
              <div key={row.label} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '12px 0',
                borderBottom: i < arr.length - 1 ? '1px solid var(--color-border)' : 'none',
              }}>
                <span style={{ fontSize: 'var(--st6-size)', color: 'var(--color-text-secondary)' }}>{row.label}</span>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <span style={{ fontSize: 'var(--st6-size)', color: 'var(--color-text-tertiary)', textDecoration: 'line-through' }}>{row.old}</span>
                  <span style={{ fontSize: 'var(--st5-size)', fontWeight: 700, color: 'var(--color-success)', minWidth: 38, textAlign: 'right' }}>{row.new_}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrap>

      {/* ── 5. 적립금 혜택 ────────────────────────────────────────────────────── */}
      <SectionWrap bg="var(--grey50)">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          {/* 일러스트 */}
          <div style={{
            background: 'linear-gradient(140deg, #ffd6a5 0%, #ffb347 100%)',
            borderRadius: 28, height: 260,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            position: 'relative', overflow: 'hidden',
          }}>
            {/* 장식 원 */}
            <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }} />
            <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.12)' }} />
            <div style={{ fontSize: 88, lineHeight: 1 }}>🐷</div>
          </div>

          <div>
            <SectionHeading
              badge="적립 혜택"
              title={<>매달 적립금 모아<br />카카오페이머니 받아요</>}
              desc="토스 포스로 결제받을 때마다 적립금이 쌓여요. 매달 카카오페이머니로 바로 지급해 드려요."
            />
            <Button color="primary" variant="fill" size="medium">적립 혜택 확인하기</Button>
          </div>
        </div>
      </SectionWrap>

      {/* ── 6. 운전자보험 필요성 ──────────────────────────────────────────────── */}
      <SectionWrap>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          <div>
            <SectionHeading
              badge="운전자보험"
              title={<>운전자보험 필요성,<br />자동차보험과 차이는?</>}
              desc="자동차보험은 법적으로 필수지만, 운전자보험은 선택이에요. 하지만 사고 발생 시 형사 합의금, 변호사 비용 등 수천만 원이 개인 부담이 될 수 있어요."
            />
            <TextButton size="medium" style={{ color: 'var(--color-primary)', padding: 0 }}>
              차이점 자세히 보기 →
            </TextButton>
          </div>
          {/* 일러스트 */}
          <div style={{
            background: 'linear-gradient(140deg, #e8f3ff 0%, #c9e2ff 100%)',
            borderRadius: 28, height: 260,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 72, gap: 8,
          }}>
            🚗<span style={{ fontSize: 48 }}>❓</span>
          </div>
        </div>
      </SectionWrap>

      {/* ── 7. 카카오톡 가입 ──────────────────────────────────────────────────── */}
      <SectionWrap bg="var(--grey50)">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'center' }}>
          {/* 폰 목업 */}
          <div style={{
            background: 'linear-gradient(160deg, #f1f3ff 0%, #e4e8ff 100%)',
            borderRadius: 28, height: 300,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 130, height: 240,
              background: '#141422', borderRadius: 28,
              boxShadow: '0 12px 40px rgba(0,0,0,0.18)',
              display: 'flex', flexDirection: 'column',
              overflow: 'hidden', padding: 10, gap: 8,
            }}>
              {/* 상단바 */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 2 }}>
                <div style={{ height: 5, background: '#444', borderRadius: 3, width: 30 }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#333' }} />
              </div>
              {/* 카카오 노란 배너 */}
              <div style={{ background: '#FEE500', borderRadius: 10, padding: '8px 10px', textAlign: 'center', fontSize: 16 }}>💬</div>
              {/* 채팅 리스트 */}
              {[1, 2].map(n => (
                <div key={n} style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: n === 1 ? '#FEE500' : '#444', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ height: 5, background: '#444', borderRadius: 3, marginBottom: 2, width: '70%' }} />
                    <div style={{ height: 4, background: '#333', borderRadius: 3, width: '50%' }} />
                  </div>
                </div>
              ))}
              {/* 가입 버튼 */}
              <div style={{ background: '#3182f6', borderRadius: 10, padding: '7px 0', textAlign: 'center', marginTop: 'auto' }}>
                <div style={{ height: 6, background: 'rgba(255,255,255,0.7)', borderRadius: 3, width: 60, margin: '0 auto' }} />
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              badge="간편 가입"
              title={<>카카오톡으로<br />가입부터 보험금 신청까지</>}
              desc="복잡한 서류 없이 카카오톡으로 간편하게 가입하세요. 보험금 청구도 채팅 한 번으로 끝낼 수 있어요."
            />
            <Button color="primary" variant="fill" size="medium">카카오톡으로 시작하기</Button>
          </div>
        </div>
      </SectionWrap>

      {/* ── 8. FAQ ────────────────────────────────────────────────────────────── */}
      <SectionWrap>
        <h2 style={{ fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 6px', letterSpacing: '-0.5px' }}>
          운전자보험
        </h2>
        <p style={{ fontSize: 'var(--t4-size)', fontWeight: 600, color: 'var(--color-text)', margin: '0 0 40px' }}>
          더 궁금한 내용을 알려드려요
        </p>
        <div style={{ borderTop: '1px solid var(--color-border)' }}>
          {FAQ_ITEMS.map(item => <FaqItem key={item.q} q={item.q} a={item.a} />)}
        </div>
      </SectionWrap>

      {/* ── 9. CTA ────────────────────────────────────────────────────────────── */}
      <section style={{
        background: 'var(--color-primary)',
        padding: '80px 40px', textAlign: 'center',
      }}>
        <div style={{ maxWidth: 520, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'var(--t2-size)', fontWeight: 700, color: '#fff', margin: '0 0 12px', lineHeight: 1.35, letterSpacing: '-0.5px' }}>
            휴대폰 번호를 알려주시면<br />1시간 안에 연락드릴게요
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'rgba(255,255,255,0.75)', margin: '0 0 32px', lineHeight: 1.6 }}>
            전문 상담사가 궁금한 점을 모두 해결해 드려요. 부담 없이 남겨주세요.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ flex: 1 }}>
              <TextField
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="010-0000-0000"
                type="tel"
              />
            </div>
            <Button
              color="dark"
              variant="fill"
              size="medium"
              onClick={() => { if (phone.trim()) { alert(`${phone}으로 연락드릴게요!`); setPhone(''); } }}
            >
              상담 신청
            </Button>
          </div>
          <p style={{ fontSize: 'var(--st11-size)', color: 'rgba(255,255,255,0.5)', margin: '14px 0 0' }}>
            입력하신 번호는 상담 목적으로만 사용되며, 이후 즉시 파기됩니다.
          </p>
        </div>
      </section>

      {/* ── 10. Footer ────────────────────────────────────────────────────────── */}
      <footer style={{ background: 'var(--grey900)', padding: '52px 40px 40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 36 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: '-0.5px', marginBottom: 6 }}>toss impact</div>
              <div style={{ fontSize: 'var(--st11-size)', color: 'var(--grey500)' }}>토스가 바꾸는 세상의 기준들</div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {['𝕏', 'f', 'in', '▶'].map((icon, i) => (
                <button key={i} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'var(--grey800)', border: 'none',
                  color: 'var(--grey400)', cursor: 'pointer',
                  fontSize: 13, fontWeight: 600,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{icon}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
            {[
              { title: '서비스', links: ['토스 포스', '운전자보험', '가맹점 관리', '통계'] },
              { title: '회사', links: ['토스 소개', '채용', '투자자 정보', '뉴스룸'] },
              { title: '고객지원', links: ['공지사항', 'FAQ', '1:1 문의', '전화상담'] },
              { title: '약관·정책', links: ['이용약관', '개인정보처리방침', '쿠키 정책'] },
            ].map(group => (
              <div key={group.title}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--grey400)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  {group.title}
                </div>
                {group.links.map(link => (
                  <div key={link}
                    style={{ fontSize: 'var(--st6-size)', color: 'var(--grey600)', marginBottom: 8, cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = 'var(--grey300)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.color = 'var(--grey600)'}
                  >{link}</div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--grey800)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 'var(--st11-size)', color: 'var(--grey600)' }}>© 2026 Viva Republica, Inc. All rights reserved.</div>
            <div style={{ fontSize: 'var(--st11-size)', color: 'var(--grey600)' }}>사업자등록번호 123-45-67890</div>
          </div>
        </div>
      </footer>

    </div>
  );
}
