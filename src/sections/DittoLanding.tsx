import { useState } from 'react';
import {
  Button,
  TextField,
  Badge,
  TextButton,
} from '../design-system/index';

// ─── 아이콘 ──────────────────────────────────────────────────────────────────

function ChevronDownIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)', flexShrink: 0 }}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="#3182f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// ─── 미니 UI 목업 ────────────────────────────────────────────────────────────

/** Q&R 이슈 확인 목업 */
function QrMockup() {
  return (
    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* 이슈 카드들 */}
      {[
        { color: '#f04452', label: '긴급', text: '상악 6번 크라운 색상 재확인 필요' },
        { color: '#fe9800', label: '진행중', text: '하악 전치부 브릿지 작업 중' },
        { color: '#3182f6', label: '완료', text: '임시치아 제작 완료' },
      ].map((item, i) => (
        <div key={i} style={{
          background: '#fff', borderRadius: 8, padding: '8px 10px',
          display: 'flex', alignItems: 'center', gap: 8,
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <span style={{
            fontSize: 10, fontWeight: 700, color: item.color,
            background: `${item.color}18`, padding: '2px 6px', borderRadius: 4,
            whiteSpace: 'nowrap',
          }}>{item.label}</span>
          <div style={{ height: 6, background: '#e5e8eb', borderRadius: 3, flex: 1 }} />
        </div>
      ))}
    </div>
  );
}

/** 한눈에 보는 현황 목업 */
function DashboardMockup() {
  return (
    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* 상단 숫자 요약 */}
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { label: '진행중', value: '12', color: '#3182f6' },
          { label: '완료', value: '34', color: '#03b26c' },
          { label: '대기', value: '5', color: '#fe9800' },
        ].map(item => (
          <div key={item.label} style={{
            flex: 1, background: '#fff', borderRadius: 8, padding: '8px 6px', textAlign: 'center',
            boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          }}>
            <div style={{ fontSize: 16, fontWeight: 800, color: item.color }}>{item.value}</div>
            <div style={{ fontSize: 9, color: '#8b95a1', marginTop: 2 }}>{item.label}</div>
          </div>
        ))}
      </div>
      {/* 진행 바 */}
      <div style={{ background: '#fff', borderRadius: 8, padding: '8px 10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
          <div style={{ height: 5, background: '#e5e8eb', borderRadius: 3, width: '45%' }} />
          <div style={{ height: 5, background: '#c9e2ff', borderRadius: 3, width: '25%' }} />
        </div>
        <div style={{ height: 6, background: '#e5e8eb', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: '68%', background: '#3182f6', borderRadius: 3 }} />
        </div>
      </div>
    </div>
  );
}

/** 사진으로 의뢰 공유 목업 */
function PhotoShareMockup() {
  return (
    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* 채팅형 UI */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,255,255,0.4)', flexShrink: 0 }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '2px 10px 10px 10px', padding: '6px 10px', display: 'inline-flex', gap: 4 }}>
            {[1, 2].map(n => (
              <div key={n} style={{ width: 36, height: 36, borderRadius: 6, background: '#e8f3ff' }} />
            ))}
          </div>
          <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '2px 10px 10px 10px', padding: '6px 10px' }}>
            <div style={{ height: 5, background: '#b0b8c1', borderRadius: 3, width: 100 }} />
          </div>
        </div>
      </div>
      {/* 내 응답 */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <div style={{ background: 'rgba(255,255,255,0.25)', borderRadius: '10px 2px 10px 10px', padding: '6px 10px' }}>
          <div style={{ height: 5, background: 'rgba(255,255,255,0.7)', borderRadius: 3, width: 70 }} />
        </div>
      </div>
    </div>
  );
}

/** 체계적인 자원 합계 목업 */
function ResourceMockup() {
  return (
    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: '8px 10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
        <div style={{ height: 5, background: '#d1d6db', borderRadius: 3, width: '50%', marginBottom: 8 }} />
        {[85, 60, 40].map((w, i) => (
          <div key={i} style={{ marginBottom: 4 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
              <div style={{ height: 4, background: '#e5e8eb', borderRadius: 3, width: `${w * 0.6}px` }} />
              <div style={{ height: 4, background: '#c9e2ff', borderRadius: 3, width: 24 }} />
            </div>
            <div style={{ height: 4, background: '#f2f4f6', borderRadius: 2, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${w}%`, background: '#3182f6', borderRadius: 2, opacity: 0.6 + i * 0.1 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 피처 카드 ───────────────────────────────────────────────────────────────

type FCardProps = {
  title: string; desc: string;
  bg?: string; titleColor?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
};

function FeatureCard({ title, desc, bg = '#fff', titleColor = 'var(--color-text)', children, style = {} }: FCardProps) {
  return (
    <div style={{
      background: bg, borderRadius: 20, border: '1px solid var(--color-border)',
      overflow: 'hidden', display: 'flex', flexDirection: 'column', ...style,
    }}>
      {/* 목업 영역 */}
      <div style={{ flex: 1, minHeight: 130 }}>{children}</div>
      {/* 텍스트 */}
      <div style={{ padding: '16px 18px 20px' }}>
        <div style={{ fontSize: 'var(--st2-size)', fontWeight: 700, color: titleColor, marginBottom: 4 }}>
          {title}
        </div>
        <div style={{ fontSize: 'var(--st11-size)', color: bg === '#fff' ? 'var(--color-text-secondary)' : 'rgba(25,31,40,0.6)', lineHeight: 1.5 }}>
          {desc}
        </div>
      </div>
    </div>
  );
}

// ─── 대형 제품 스크린샷 목업 ─────────────────────────────────────────────────

function ProductScreenMockup() {
  return (
    <div style={{
      background: '#fff', borderRadius: 16,
      boxShadow: '0 4px 30px rgba(0,0,0,0.10)',
      overflow: 'hidden', width: '100%', maxWidth: 680,
      margin: '0 auto',
    }}>
      {/* 크롬 상단바 */}
      <div style={{ background: '#f2f4f6', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 6, borderBottom: '1px solid var(--color-border)' }}>
        {['#f04452', '#fe9800', '#03b26c'].map(c => (
          <div key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />
        ))}
        <div style={{ flex: 1, background: '#e5e8eb', borderRadius: 20, height: 20, marginLeft: 8 }} />
      </div>
      {/* 앱 콘텐츠 */}
      <div style={{ display: 'flex', height: 280 }}>
        {/* 사이드바 */}
        <div style={{ width: 160, background: '#f9fafb', borderRight: '1px solid var(--color-border)', padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          {['대시보드', '의뢰 관리', '작업 현황', '자재 현황', '통계'].map((item, i) => (
            <div key={item} style={{
              padding: '7px 10px', borderRadius: 8, fontSize: 11, fontWeight: i === 1 ? 700 : 500,
              background: i === 1 ? '#e8f3ff' : 'transparent',
              color: i === 1 ? '#3182f6' : '#6b7684',
            }}>
              {item}
            </div>
          ))}
        </div>
        {/* 메인 영역 */}
        <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* 헤더 */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ height: 10, background: '#333d4b', borderRadius: 5, width: 120 }} />
            <div style={{ background: '#3182f6', borderRadius: 8, padding: '5px 14px' }}>
              <div style={{ height: 7, background: 'rgba(255,255,255,0.8)', borderRadius: 3, width: 50 }} />
            </div>
          </div>
          {/* 카드 행 */}
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ c: '#e8f3ff', v: '24', l: '진행중' }, { c: '#f0faf6', v: '8', l: '오늘완료' }, { c: '#fff3e0', v: '3', l: '이슈' }].map(item => (
              <div key={item.l} style={{ flex: 1, background: item.c, borderRadius: 10, padding: '10px', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: '#333d4b', lineHeight: 1 }}>{item.v}</div>
                <div style={{ fontSize: 9, color: '#8b95a1', marginTop: 3 }}>{item.l}</div>
              </div>
            ))}
          </div>
          {/* 리스트 */}
          {[1, 2, 3].map(n => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: '#f9fafb', borderRadius: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: ['#3182f6', '#fe9800', '#03b26c'][n - 1] }} />
              <div style={{ flex: 1, height: 6, background: '#e5e8eb', borderRadius: 3 }} />
              <div style={{ height: 6, background: '#d1d6db', borderRadius: 3, width: 40 }} />
              <div style={{ height: 18, width: 40, background: '#e8f3ff', borderRadius: 4 }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 통계 카드 (섹션 4 오른쪽) ───────────────────────────────────────────────

function StatCard() {
  const rows = [
    { label: '상악 6번 크라운', stage: '색상 확인', amount: '2억원', icon: '🦷' },
    { label: '전치부 브릿지', stage: '제작 중', amount: '1,500만원', icon: '⚙️' },
    { label: '임시치아 세트', stage: '배송 준비', amount: '3,000만원', icon: '📦' },
    { label: '임플란트 어버트먼트', stage: '완료', amount: '500만원', icon: '✅' },
    { label: '하악 총의치', stage: '검수 중', amount: '1,500만원', icon: '🔍' },
    { label: '부분의치', stage: '완료', amount: '300원', icon: '✅' },
  ];
  return (
    <div style={{ background: '#fff', borderRadius: 20, border: '1px solid var(--color-border)', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
      {/* 헤더 */}
      <div style={{ background: '#f2f4f6', padding: '12px 18px', borderBottom: '1px solid var(--color-border)', display: 'flex', gap: 12 }}>
        {['의뢰 목록', '진행 단계', '금액'].map((h, i) => (
          <div key={h} style={{ fontSize: 11, fontWeight: 700, color: '#8b95a1', flex: i === 0 ? 2 : 1 }}>{h}</div>
        ))}
      </div>
      {rows.map((row, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '10px 18px',
          borderBottom: i < rows.length - 1 ? '1px solid var(--grey100)' : 'none',
        }}>
          <div style={{ flex: 2, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 14 }}>{row.icon}</span>
            <div style={{ fontSize: 'var(--st7-size)', fontWeight: 600, color: 'var(--color-text)' }}>{row.label}</div>
          </div>
          <div style={{ flex: 1 }}>
            <span style={{
              fontSize: 10, fontWeight: 600,
              color: row.stage === '완료' ? '#03b26c' : row.stage === '제작 중' ? '#fe9800' : '#3182f6',
              background: row.stage === '완료' ? '#f0faf6' : row.stage === '제작 중' ? '#fff3e0' : '#e8f3ff',
              padding: '2px 7px', borderRadius: 4,
            }}>{row.stage}</span>
          </div>
          <div style={{ flex: 1, fontSize: 'var(--st7-size)', fontWeight: 700, color: 'var(--color-text)', textAlign: 'right' }}>{row.amount}</div>
        </div>
      ))}
    </div>
  );
}

// ─── 폰 목업 ─────────────────────────────────────────────────────────────────

function PhoneMockup() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', height: 280 }}>
      {/* 배경 블롭 */}
      <div style={{
        position: 'absolute', width: 200, height: 200, borderRadius: '60% 40% 55% 45% / 50% 60% 40% 50%',
        background: 'linear-gradient(135deg, #a8d8ff 0%, #c8b8ff 50%, #ffb8d8 100%)',
        opacity: 0.55, filter: 'blur(4px)',
        top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
      }} />
      {/* 폰 본체 */}
      <div style={{
        position: 'relative', zIndex: 1,
        width: 120, height: 240, background: '#141422', borderRadius: 28,
        boxShadow: '0 16px 48px rgba(0,0,0,0.22)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 10, gap: 6,
      }}>
        {/* 노치 */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 36, height: 5, background: '#333', borderRadius: 3 }} />
        </div>
        {/* 헤더 */}
        <div style={{ background: '#3182f6', borderRadius: 10, padding: '6px 8px' }}>
          <div style={{ height: 5, background: 'rgba(255,255,255,0.6)', borderRadius: 3, width: '70%' }} />
        </div>
        {/* 채팅 */}
        {[{ own: false, w: 70 }, { own: true, w: 55 }, { own: false, w: 80 }, { own: true, w: 40 }].map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.own ? 'flex-end' : 'flex-start' }}>
            <div style={{
              height: 18, width: msg.w, borderRadius: msg.own ? '8px 2px 8px 8px' : '2px 8px 8px 8px',
              background: msg.own ? '#3182f6' : '#2a2a3a',
            }} />
          </div>
        ))}
        {/* 입력창 */}
        <div style={{ marginTop: 'auto', display: 'flex', gap: 4 }}>
          <div style={{ flex: 1, height: 22, background: '#2a2a3a', borderRadius: 11 }} />
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#3182f6' }} />
        </div>
      </div>
    </div>
  );
}

// ─── 로봇 캐릭터 일러스트 ────────────────────────────────────────────────────

function RobotIllustration() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 240, position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        {/* 물음표 말풍선 */}
        <div style={{
          position: 'absolute', top: -24, right: -20,
          width: 36, height: 36, borderRadius: '50%',
          background: '#3182f6', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, fontWeight: 900, color: '#fff', boxShadow: '0 4px 12px rgba(49,130,246,0.4)',
        }}>?</div>
        {/* 차량 아이콘 */}
        <div style={{ fontSize: 80 }}>🚗</div>
        {/* 기록 카드 */}
        <div style={{
          position: 'absolute', bottom: -16, right: -30,
          background: '#fff', borderRadius: 10, padding: '6px 10px',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)', minWidth: 90,
        }}>
          <div style={{ height: 5, background: '#3182f6', borderRadius: 3, width: '80%', marginBottom: 3 }} />
          <div style={{ height: 4, background: '#e5e8eb', borderRadius: 3, width: '60%' }} />
        </div>
      </div>
    </div>
  );
}

// ─── 앱 CTA 목업 ─────────────────────────────────────────────────────────────

function AppMockup() {
  return (
    <div style={{
      background: '#fff', borderRadius: 20, boxShadow: '0 8px 40px rgba(0,0,0,0.10)',
      overflow: 'hidden', width: 320, margin: '0 auto',
    }}>
      {/* 앱 헤더 */}
      <div style={{ background: '#3182f6', padding: '16px', textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginBottom: 4 }}>브러시 상담 신청하기</div>
        <div style={{ height: 5, background: 'rgba(255,255,255,0.4)', borderRadius: 3, width: '60%', margin: '0 auto' }} />
      </div>
      {/* 리스트 */}
      <div style={{ padding: '12px' }}>
        {['의뢰서 작성', '작업 진행 확인', '완성품 검수', '정산 처리'].map((item, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 8px', borderBottom: i < 3 ? '1px solid var(--grey100)' : 'none',
          }}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%',
              background: i < 2 ? '#3182f6' : '#f2f4f6',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              {i < 2 && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
              {i >= 2 && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#d1d6db' }} />}
            </div>
            <span style={{ fontSize: 'var(--st6-size)', color: i < 2 ? 'var(--color-text)' : 'var(--color-text-secondary)' }}>{item}</span>
          </div>
        ))}
        {/* CTA 버튼 */}
        <div style={{ marginTop: 12 }}>
          <Button color="primary" variant="fill" size="medium" display="full">지금 시작하기</Button>
        </div>
      </div>
    </div>
  );
}

// ─── FAQ 아이템 ──────────────────────────────────────────────────────────────

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid var(--color-border)' }}>
      <button onClick={() => setOpen(v => !v)} style={{
        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: 16,
      }}>
        <span style={{ fontSize: 'var(--st1-size)', fontWeight: 600, color: 'var(--color-text)', lineHeight: 1.5 }}>{q}</span>
        <ChevronDownIcon open={open} />
      </button>
      {open && (
        <div style={{ paddingBottom: 20, fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{a}</div>
      )}
    </div>
  );
}

// ─── 메인 ────────────────────────────────────────────────────────────────────

const FAQ_ITEMS = [
  { q: 'Ditto는 어떤 기공소에 적합한가요?', a: '소형부터 대형 기공소까지 규모에 상관없이 사용 가능합니다. 의뢰 관리, 작업 진행 추적, 자재 관리가 필요한 모든 기공소에 적합합니다.' },
  { q: '기존 시스템과 연동이 가능한가요?', a: 'Ditto는 REST API를 통해 기존 ERP, 회계 시스템과 연동할 수 있습니다. 전담 개발팀이 연동을 지원해 드립니다.' },
  { q: '데이터 보안은 어떻게 보장되나요?', a: 'AES-256 암호화와 국내 클라우드 서버를 사용합니다. 모든 데이터는 정기 백업되며, 의료 관련 규정을 준수합니다.' },
];

export function DittoLanding() {
  const [email, setEmail] = useState('');

  return (
    <div style={{ fontFamily: 'var(--font-family)', overflowX: 'hidden', background: '#fff' }}>

      {/* ── 1. Nav ──────────────────────────────────────────────────────────── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 40px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* 로고 */}
          <div style={{ fontSize: 20, fontWeight: 900, color: '#3182f6', letterSpacing: '-0.5px' }}>ditto</div>
          {/* 네비 */}
          <nav style={{ display: 'flex', gap: 28 }}>
            {['서비스 소개', '가격 정보', '파트너', '고객사례', '뉴스'].map(item => (
              <a key={item} href="#" style={{
                fontSize: 'var(--st3-size)', fontWeight: 500,
                color: 'var(--color-text-secondary)', textDecoration: 'none',
              }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text)'}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-text-secondary)'}
              >{item}</a>
            ))}
          </nav>
          <Button color="primary" variant="fill" size="small">무료로 시작하기</Button>
        </div>
      </header>

      {/* ── 2. Hero ─────────────────────────────────────────────────────────── */}
      <section style={{
        minHeight: 420, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '80px 40px',
        background: 'linear-gradient(180deg, #cfe8ff 0%, #e8f4ff 55%, #f4f9ff 100%)',
      }}>
        <h1 style={{
          fontSize: 44, fontWeight: 800, letterSpacing: '-1.2px',
          color: '#191f28', margin: '0 0 24px', lineHeight: 1.2,
        }}>
          복잡한 기공소 업무를<br />
          <span style={{ color: '#3182f6' }}>Ditto</span>로 심플하게
        </h1>
        <Button color="primary" variant="fill" size="large">기공소 솔루션 보기</Button>
      </section>

      {/* ── 3. Pain Point ───────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--grey50)', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 16px', lineHeight: 1.35, letterSpacing: '-0.5px',
          }}>
            작업이 막히는 순간,<br />기공소 전체가 흔들립니다.
          </h2>
          <p style={{ fontSize: 'var(--st2-size)', color: 'var(--color-text-secondary)', margin: '0 0 48px', lineHeight: 1.7 }}>
            전달이 끊기고, 작업이 겹치고, 어디서 막혔는지 모르는 날들.<br />
            Ditto는 이러한 답답함을 해결 주를 찾을 수 있도록 기공소 업무에 맞게 설계됩니다.
          </p>
          {/* 제품 스크린샷 */}
          <ProductScreenMockup />
        </div>
      </section>

      {/* ── 4. Feature Grid ─────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 10px', lineHeight: 1.35, letterSpacing: '-0.5px',
          }}>
            현장의 문제를 해결하는<br />가장 필요한 기능
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 44px' }}>
            딜딧이 기공소 업무의 모든 순간에 함께합니다.
          </p>

          {/* 1행: 3열 */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 14 }}>
            <FeatureCard bg="#daeeff" title="Q&R 이슈 확인" desc="현장에서 발생하는 이슈를 즉시 공유하고 해결해요">
              <QrMockup />
            </FeatureCard>
            <FeatureCard title="한눈에 보는 현황" desc="모든 작업의 진행 상태를 대시보드에서 확인해요">
              <DashboardMockup />
            </FeatureCard>
            <FeatureCard title="한눈에 보는 현황" desc="팀원별 작업량과 일정을 한 화면에 관리해요">
              <DashboardMockup />
            </FeatureCard>
          </div>

          {/* 2행: 2열 (2:1) */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
            <FeatureCard bg="#b8d8f8" title="사진으로 의뢰 공유" desc="사진을 찍어 바로 의뢰 정보와 함께 전달해요. 말로 설명하던 시간이 사라집니다." titleColor="#1a1f28">
              <div style={{ height: 140 }}>
                <PhotoShareMockup />
              </div>
            </FeatureCard>
            <FeatureCard title="체계적인 자원 합계" desc="자재, 작업 시간, 비용을 자동으로 집계해 정산을 간소화해요">
              <ResourceMockup />
            </FeatureCard>
          </div>
        </div>
      </section>

      {/* ── 5. Feature 상세 1: 의뢰 정보 ────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 40px', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <Badge variant="fill" color="blue" size="small" style={{ marginBottom: 16 }}>체크</Badge>
            <h2 style={{
              fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
              margin: '0 0 16px', lineHeight: 1.35, letterSpacing: '-0.5px',
            }}>
              의뢰 정보가 작업물과<br />함께 이동합니다
            </h2>
            <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 28px', lineHeight: 1.7 }}>
              누가 맡고, 어디까지 진행됐는지 직접 물어보지 않아도 돼요.<br />
              의뢰 정보가 작업 단계마다 자동으로 따라다닙니다.
            </p>
            <TextButton size="medium" style={{ color: 'var(--color-primary)', padding: 0 }}>
              기능 자세히 보기 →
            </TextButton>
          </div>
          <StatCard />
        </div>
      </section>

      {/* ── 6. Feature 상세 2: 소통 ─────────────────────────────────────────── */}
      <section style={{ background: 'var(--grey50)', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <PhoneMockup />
          <div>
            <Badge variant="fill" color="blue" size="small" style={{ marginBottom: 16 }}>체크</Badge>
            <h2 style={{
              fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
              margin: '0 0 16px', lineHeight: 1.35, letterSpacing: '-0.5px',
            }}>
              물어보고 기다리는<br />시간이 사라집니다
            </h2>
            <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.7 }}>
              "지금 어디까지 됐어요?" 더 이상 묻지 않아도 돼요.<br />
              작업 현황이 실시간으로 공유되어 불필요한 소통이 줄어들어요.
            </p>
          </div>
        </div>
      </section>

      {/* ── 7. Feature 상세 3: 기록 ─────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
          <div>
            <Badge variant="fill" color="blue" size="small" style={{ marginBottom: 16 }}>체크</Badge>
            <h2 style={{
              fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
              margin: '0 0 16px', lineHeight: 1.35, letterSpacing: '-0.5px',
            }}>
              모든 작업이 기록으로<br />남습니다
            </h2>
            <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: 0, lineHeight: 1.7 }}>
              말로만 전달되던 작업 지시가 이제 흔적으로 남아요.<br />
              분쟁, 재작업, 누락을 방지하고 책임 소재가 명확해집니다.
            </p>
          </div>
          <RobotIllustration />
        </div>
      </section>

      {/* ── 8. 비즈니스 가치 ─────────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 40px', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 12px', lineHeight: 1.35, letterSpacing: '-0.5px',
          }}>
            매출로 연결되는 업종 특화<br />비즈니스 도구
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 48px' }}>
            딜딧의 검증된 실제 데이터를 기반으로 솔루션이 제공됩니다.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {/* 왼쪽 카드: 스케쥴 */}
            <div style={{ background: '#e8f3ff', borderRadius: 20, padding: '32px', textAlign: 'left' }}>
              <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                결납 빨리고 사라져서 스케쥴 관리에<br />공유를 수 있습니다
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  '점검 시기 확보, 빠른 의뢰 처리 시작하기',
                  '빠른 일정 관리 빠른 일정 처리가 가능',
                  '토스 신속하고에서 연동 테이블로 확인',
                  '금주 변경된 빠른 속도로 업무 처리가',
                ].map((text, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#3182f620', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <CheckIcon />
                    </div>
                    <span style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text)', lineHeight: 1.5 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 오른쪽 카드: 작업 효율 */}
            <div style={{ background: 'var(--grey50)', borderRadius: 20, padding: '32px', textAlign: 'left', border: '1px solid var(--color-border)' }}>
              <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
                작업 효율 위해서 누락과 재작업이<br />구조적으로 줄어듭니다
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  '빠른 확보 빠른 의뢰 확인 시작하기',
                  '빠른 일정 관리 빠른 일정 처리가 가능',
                  '토스 신속하고에서 연동 테이블로 확인',
                  '금주 변경된 빠른 속도로 업무 처리가',
                ].map((text, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#3182f620', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <CheckIcon />
                    </div>
                    <span style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text)', lineHeight: 1.5 }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9. 앱 CTA ───────────────────────────────────────────────────────── */}
      <section style={{ background: 'var(--grey50)', padding: '80px 40px', textAlign: 'center' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 12px', lineHeight: 1.35, letterSpacing: '-0.5px',
          }}>
            Ditto 앱에서 바로 경험하세요
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 40px' }}>
            지금 바로 무료로 시작할 수 있어요.
          </p>
          <AppMockup />
        </div>
      </section>

      {/* ── 10. FAQ + 문의 CTA ──────────────────────────────────────────────── */}
      <section style={{ background: '#fff', padding: '80px 40px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{
            fontSize: 'var(--t2-size)', fontWeight: 700, color: 'var(--color-text)',
            margin: '0 0 8px', letterSpacing: '-0.5px',
          }}>
            Ditto에 대해 알고 싶은 건가요?
          </h2>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 40px' }}>
            궁금한 점을 아래에서 바로 확인해 보세요.
          </p>

          {/* FAQ */}
          <div style={{ borderTop: '1px solid var(--color-border)', marginBottom: 48 }}>
            {FAQ_ITEMS.map(item => <FaqItem key={item.q} q={item.q} a={item.a} />)}
          </div>

          {/* 버튼 2개 */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Button color="dark" variant="weak" size="large">영업 TV</Button>
            <Button color="primary" variant="fill" size="large">더 알아보기</Button>
          </div>
        </div>
      </section>

      {/* ── 11. 하단 이메일 수집 / 문의 ─────────────────────────────────────── */}
      <section style={{ background: 'var(--grey50)', padding: '60px 40px', borderTop: '1px solid var(--color-border)' }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ fontSize: 'var(--t4-size)', fontWeight: 700, color: 'var(--color-text)', margin: '0 0 8px' }}>
            소식을 가장 먼저 받아보세요
          </h3>
          <p style={{ fontSize: 'var(--st3-size)', color: 'var(--color-text-secondary)', margin: '0 0 20px' }}>
            Ditto의 새로운 기능과 업데이트를 이메일로 안내해 드려요.
          </p>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', maxWidth: 420, margin: '0 auto' }}>
            <div style={{ flex: 1 }}>
              <TextField
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="이메일 주소 입력"
                type="email"
              />
            </div>
            <Button color="primary" variant="fill" size="medium"
              onClick={() => { if (email.trim()) { alert(`${email}로 등록되었습니다!`); setEmail(''); } }}>
              구독하기
            </Button>
          </div>
        </div>
      </section>

      {/* ── 12. Footer ──────────────────────────────────────────────────────── */}
      <footer style={{ background: '#191f28', padding: '48px 40px 36px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
            <div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', marginBottom: 8, letterSpacing: '-0.5px' }}>ditto</div>
              <div style={{ fontSize: 'var(--st11-size)', color: 'var(--grey500)', lineHeight: 1.6 }}>
                기공소 업무를 심플하게<br />© 2026 Ditto Inc. All rights reserved.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {['𝕏', 'f', 'in', '▶'].map((icon, i) => (
                <button key={i} style={{
                  width: 34, height: 34, borderRadius: '50%',
                  background: 'var(--grey800)', border: 'none', color: 'var(--grey400)',
                  cursor: 'pointer', fontSize: 12, fontWeight: 600,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{icon}</button>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20, marginBottom: 32 }}>
            {[
              { title: '서비스', links: ['서비스 소개', '가격 정보', '업데이트 노트'] },
              { title: '파트너', links: ['파트너 신청', '대리점 문의'] },
              { title: '고객사례', links: ['사례 보기', '인터뷰'] },
              { title: '회사', links: ['소개', '채용', '뉴스룸'] },
              { title: '지원', links: ['FAQ', '1:1 문의', '공지사항'] },
            ].map(group => (
              <div key={group.title}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--grey400)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  {group.title}
                </div>
                {group.links.map(link => (
                  <div key={link}
                    style={{ fontSize: 'var(--st6-size)', color: 'var(--grey600)', marginBottom: 7, cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.color = 'var(--grey300)'}
                    onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.color = 'var(--grey600)'}
                  >{link}</div>
                ))}
              </div>
            ))}
          </div>

          <div style={{ borderTop: '1px solid var(--grey800)', paddingTop: 20, display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ fontSize: 'var(--st11-size)', color: 'var(--grey600)' }}>사업자등록번호 123-45-67890 | 대표 홍길동</div>
            <div style={{ display: 'flex', gap: 16 }}>
              {['이용약관', '개인정보처리방침'].map(t => (
                <a key={t} href="#" style={{ fontSize: 'var(--st11-size)', color: 'var(--grey600)', textDecoration: 'none' }}>{t}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
