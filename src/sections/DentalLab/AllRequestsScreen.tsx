import { useState } from 'react';
import { ScheduleScreen } from './ScheduleScreen';
import {
  Checkbox,
  Menu,
  SearchField,
  SegmentedControl,
} from '../../design-system/index';
import {
  Menu as MenuIcon,
  Plus,
  ClipboardList,
  Calendar,
  ChevronDown,
  Printer,
  Clock,
  CalendarClock,
} from 'lucide-react';
import awningIcon from './icons/awning.svg';
import emailIcon from './icons/email.svg';
import lockIcon from './icons/lock.svg';
import lock1Icon from './icons/lock-1.svg';
import usersIcon from './icons/users.svg';

// ─── Types ───────────────────────────────────────────────────────────────────

type OrderStatus = '요청됨' | '작업중' | '완료';
type ActivePage = '전체의뢰서' | '내작업함' | '일정관리';

interface Order {
  id: string;
  technicianName: string;
  clinicName: string;
  workType: string;
  workDetail: string;
  status: OrderStatus;
  dueDate: string;
  dueDateUrgent: boolean;
  assignee: string | null;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const ORDERS: Order[] = [
  {
    id: '1',
    technicianName: '김기공',
    clinicName: '치과명',
    workType: '일반 보철',
    workDetail: 'Zirconia / SCRP / Non-Vital',
    status: '작업중',
    dueDate: '2025.03.12까지',
    dueDateUrgent: true,
    assignee: '김주민',
  },
  {
    id: '2',
    technicianName: '김기공',
    clinicName: '치과명',
    workType: '일반 보철',
    workDetail: 'Zirconia / SCRP / Non-Vital',
    status: '작업중',
    dueDate: '2025.03.12까지',
    dueDateUrgent: true,
    assignee: '김주민',
  },
  {
    id: '3',
    technicianName: '김기공',
    clinicName: '치과명',
    workType: '임플란트',
    workDetail: '커스텀 어버트먼트 / IBS / Hex',
    status: '요청됨',
    dueDate: '2025.03.12까지',
    dueDateUrgent: true,
    assignee: null,
  },
  {
    id: '4',
    technicianName: '김기공',
    clinicName: '치과명',
    workType: '크라운, 포스트',
    workDetail: 'PFM / 교합면 메탈 / SCRP / Non-Vital',
    status: '요청됨',
    dueDate: '2025.03.20까지',
    dueDateUrgent: false,
    assignee: null,
  },
  {
    id: '5',
    technicianName: '이기공',
    clinicName: '서울치과',
    workType: '교정 장치',
    workDetail: '알리냐 / 상악 / 하악',
    status: '작업중',
    dueDate: '2025.03.15까지',
    dueDateUrgent: false,
    assignee: '박담당',
  },
  {
    id: '6',
    technicianName: '박기공',
    clinicName: '미소치과',
    workType: '임플란트',
    workDetail: 'Zirconia / 풀 아치 / Hex',
    status: '완료',
    dueDate: '2025.03.08까지',
    dueDateUrgent: false,
    assignee: '김주민',
  },
];

// 나에게 할당된 작업 (assignee === '김주민')
const MY_WORK_ORDERS = ORDERS.filter((o) => o.assignee === '김주민');

// ─── Mock Assignees ───────────────────────────────────────────────────────────

const ASSIGNEE_OPTIONS: Array<{ name: string; role: string }> = [
  { name: '김주민', role: '수석 기공사' },
  { name: '박담당', role: '기공사' },
  { name: '이기공', role: '기공사' },
  { name: '최기공', role: '인턴 기공사' },
];

// ─── Status Chip ──────────────────────────────────────────────────────────────

const STATUS_STYLE: Record<OrderStatus, { color: string; bg: string }> = {
  요청됨: { color: 'var(--orange600)', bg: 'var(--color-warning-weak)' },
  작업중: { color: 'var(--color-success)', bg: 'var(--color-success-weak)' },
  완료: { color: 'var(--grey500)', bg: 'var(--greyOpacity200)' },
};

// ─── Root Component ────────────────────────────────────────────────────────────

export function AllRequestsScreen() {
  const [activePage, setActivePage] = useState<ActivePage>('전체의뢰서');

  return (
    <div style={{
      display: 'flex',
      width: '100%',
      minHeight: '100%',
      background: 'linear-gradient(180deg, #eaf3fc 0%, #f9faff 100%)',
      fontFamily: 'var(--font-family)',
      minWidth: 960,
    }}>
      {/* ── Left Sidebar ── */}
      <aside style={{
        width: 280,
        flexShrink: 0,
        padding: 'var(--sp-20) var(--sp-16)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--sp-20)',
      }}>
        {/* Hamburger icon button */}
        <button style={{
          width: 48,
          height: 48,
          borderRadius: 'var(--radius-input)',
          border: 'none',
          background: 'var(--greyOpacity100)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-text-secondary)',
          flexShrink: 0,
        }}>
          <MenuIcon size={22} />
        </button>

        {/* Active menu item: 스페이스 톡 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--sp-10)',
          height: 48,
          padding: '0 var(--sp-8)',
          borderRadius: 'var(--radius-lg)',
        }}>
          <img src={awningIcon} width={36} height={36} alt="스페이스 톡" style={{ flexShrink: 0 }} />
          <span style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 'var(--t6-weight)' as React.CSSProperties['fontWeight'],
            lineHeight: 'var(--t6-line-height)',
            color: 'var(--color-text)',
          }}>
            스페이스 톡
          </span>
        </div>

        {/* 새 의뢰서 button */}
        <button style={{
          height: 48,
          width: '100%',
          borderRadius: 'var(--radius-input)',
          border: 'none',
          background: 'var(--color-primary-weak)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'var(--sp-8)',
          color: 'var(--color-primary)',
          fontSize: 'var(--t6-size)',
          fontWeight: 600,
          fontFamily: 'inherit',
        }}>
          <Plus size={20} />
          새 의뢰서
        </button>

        {/* Nav sections */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>
          {/* Section 1 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)', marginTop: 'var(--sp-4)' }}>
            <SidebarLabel>공간</SidebarLabel>
            <SidebarItem
              icon={<img src={lockIcon} width={18} height={18} alt="" />}
              label="내 작업함"
              active={activePage === '내작업함'}
              onClick={() => setActivePage('내작업함')}
            />
          </div>

          {/* Section 2 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)', marginTop: 'var(--sp-12)' }}>
            <SidebarLabel>공간</SidebarLabel>
            <SidebarItem icon={<ClipboardList size={16} />} label="요약" active={false} />
            <SidebarItem
              icon={<img src={lock1Icon} width={18} height={18} alt="" />}
              label="전체 의뢰서"
              active={activePage === '전체의뢰서'}
              onClick={() => setActivePage('전체의뢰서')}
            />
          </div>

          {/* Section 3 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-2)', marginTop: 'var(--sp-12)' }}>
            <SidebarLabel>공간</SidebarLabel>
            <SidebarItem
              icon={<Calendar size={16} />}
              label="일정 관리"
              active={activePage === '일정관리'}
              onClick={() => setActivePage('일정관리')}
            />
            <SidebarItem icon={<img src={usersIcon} width={18} height={18} alt="" />} label="기공사 관리" active={false} />
          </div>
        </nav>

        {/* Spacer + User profile */}
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-10)', padding: '0 var(--sp-8)' }}>
          <div style={{
            width: 36,
            height: 36,
            borderRadius: 'var(--radius-full)',
            background: 'var(--orange600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: 'var(--color-text-inverse)',
            fontSize: 'var(--t7-size)',
            fontWeight: 'var(--t7-weight)' as React.CSSProperties['fontWeight'],
          }}>
            ST
          </div>
          <span style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 'var(--t6-weight)' as React.CSSProperties['fontWeight'],
            color: 'var(--color-text)',
          }}>
            김주민
          </span>
        </div>
      </aside>

      {/* ── Main Content ── */}
      {activePage === '전체의뢰서' && <AllRequestsMain />}
      {activePage === '내작업함'   && <MyWorkMain />}
      {activePage === '일정관리'   && <ScheduleScreen />}
    </div>
  );
}

// ─── 전체 의뢰서 Main ─────────────────────────────────────────────────────────

function AllRequestsMain() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('전체');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(['2']));
  const [assignees, setAssignees] = useState<Record<string, string | null>>(
    Object.fromEntries(ORDERS.map((o) => [o.id, o.assignee]))
  );

  const handleAssign = (orderId: string, name: string | null) => {
    setAssignees((prev) => ({ ...prev, [orderId]: name }));
  };

  const filteredOrders = ORDERS.filter((order) => {
    const matchesSearch =
      searchQuery === '' ||
      order.technicianName.includes(searchQuery) ||
      order.workType.includes(searchQuery) ||
      order.workDetail.includes(searchQuery);

    const matchesFilter =
      filterStatus === '전체' ||
      (filterStatus === '요청됨' && order.status === '요청됨') ||
      (filterStatus === '작업중' && order.status === '작업중') ||
      (filterStatus === '완료' && order.status === '완료');

    return matchesSearch && matchesFilter;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const stats = {
    new: ORDERS.filter((o) => o.status === '요청됨').length,
    inProgress: ORDERS.filter((o) => o.status === '작업중').length,
    completed: ORDERS.filter((o) => o.status === '완료').length,
  };

  return (
    <main style={{ flex: 1, padding: 'var(--sp-20)', display: 'flex', flexDirection: 'column', gap: 'var(--sp-16)', minWidth: 0 }}>
      {/* Header */}
      <header style={{ paddingTop: 'var(--sp-12)', paddingBottom: 'var(--sp-32)' }}>
        <h1 style={{
          margin: 0,
          fontSize: 'var(--t3-size)',
          fontWeight: 'var(--t3-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t3-line-height)',
          color: 'var(--color-text)',
          letterSpacing: '-0.55px',
        }}>
          전체 의뢰서
        </h1>
        <p style={{
          margin: 'var(--sp-6) 0 0',
          fontSize: 'var(--st3-size)',
          fontWeight: 'var(--st3-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--st3-line-height)',
          color: 'var(--color-text-secondary)',
        }}>
          접수된 모든 의뢰를 관리하고 담당자를 배정해요
        </p>
      </header>

      {/* Stats cards */}
      <div style={{ display: 'flex', gap: 'var(--sp-12)' }}>
        <StatCard
          icon={<ClipboardList size={18} color="var(--color-primary)" />}
          iconBg="var(--color-primary-weak)"
          label="신규 요청"
          value={`${stats.new}개`}
          action={
            <button style={{
              height: 36, padding: '0 14px', borderRadius: 'var(--radius-lg)', border: 'none',
              background: 'var(--color-primary-weak)',
              color: 'var(--color-primary)',
              fontSize: 'var(--st6-size)',
              fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
              fontFamily: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
            }}>
              바로 출력
            </button>
          }
        />
        <StatCard
          icon={<Clock size={18} color="var(--color-success)" />}
          iconBg="var(--color-success-weak)"
          label="작업중"
          value={String(stats.inProgress)}
        />
        <StatCard
          icon={<img src={usersIcon} width={20} height={20} alt="" />}
          iconBg="var(--greyOpacity200)"
          label="완료됨"
          value={String(stats.completed)}
        />
      </div>

      {/* Table card */}
      <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-card)', padding: 'var(--sp-20) var(--sp-8)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--sp-16) var(--sp-16)' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--sp-4)' }}>
            <span style={{ fontSize: 'var(--t5-size)', fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'], color: 'var(--color-text)' }}>전체</span>
            <span style={{ fontSize: 'var(--t5-size)', fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'], color: 'var(--color-text-tertiary)' }}>{ORDERS.length}</span>
          </div>
          <SearchField
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="환자명, 보철물 검색"
          />
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--sp-16) var(--sp-12)' }}>
          <SegmentedControl
            options={[
              { label: '전체', value: '전체' },
              { label: '요청됨', value: '요청됨' },
              { label: '작업중', value: '작업중' },
              { label: '완료', value: '완료' },
            ]}
            value={filterStatus}
            onChange={(v) => { setFilterStatus(v); setSelectedIds(new Set()); }}
            aria-label="의뢰서 상태 필터"
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-8)' }}>
            {selectedIds.size > 0 && (
              <button style={{
                height: 36, padding: '0 14px', borderRadius: 'var(--radius-lg)', border: 'none',
                background: 'var(--color-primary)',
                color: 'var(--color-text-inverse)',
                fontSize: 'var(--st6-size)',
                fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
                fontFamily: 'inherit', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 'var(--sp-6)', whiteSpace: 'nowrap',
              }}>
                <Printer size={14} />
                선택한 의뢰서 출력하기 ({selectedIds.size})
              </button>
            )}
            <button style={{
              height: 36, padding: '0 14px', borderRadius: 'var(--radius-lg)', border: 'none',
              background: 'var(--greyOpacity100)',
              color: 'var(--color-text-secondary)',
              fontSize: 'var(--st6-size)',
              fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
              fontFamily: 'inherit', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: 'var(--sp-6)', whiteSpace: 'nowrap',
            }}>
              <Printer size={14} />
              {filterStatus === '전체' ? '전체 출력' : `${filterStatus} 전체 출력`}
            </button>
          </div>
        </div>

        {/* Rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)', padding: '0 var(--sp-8)' }}>
          {filteredOrders.length === 0 ? (
            <div style={{
              padding: 'var(--sp-40) 0', textAlign: 'center',
              color: 'var(--color-text-tertiary)',
              fontSize: 'var(--st3-size)',
            }}>
              검색 결과가 없습니다
            </div>
          ) : (
            filteredOrders.map((order) => (
              <OrderRow
                key={order.id}
                order={order}
                selected={selectedIds.has(order.id)}
                onToggle={() => toggleSelect(order.id)}
                assignee={assignees[order.id] ?? null}
                onAssign={(name) => handleAssign(order.id, name)}
              />
            ))
          )}
        </div>
      </div>
    </main>
  );
}

// ─── 내 작업 Main ──────────────────────────────────────────────────────────────

function MyWorkMain() {
  const [workTab, setWorkTab] = useState<'작업중' | '완료'>('작업중');

  const myInProgress = MY_WORK_ORDERS.filter((o) => o.status === '작업중');
  const myCompleted = MY_WORK_ORDERS.filter((o) => o.status === '완료');
  const displayOrders = workTab === '작업중' ? myInProgress : myCompleted;

  return (
    <main style={{ flex: 1, padding: 'var(--sp-20)', display: 'flex', flexDirection: 'column', gap: 0, minWidth: 0 }}>
      {/* Header */}
      <header style={{ paddingTop: 'var(--sp-12)', paddingBottom: 'var(--sp-24)' }}>
        <h1 style={{
          margin: 0,
          fontSize: 'var(--t3-size)',
          fontWeight: 'var(--t3-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t3-line-height)',
          color: 'var(--color-text)',
          letterSpacing: '-0.55px',
        }}>
          내 작업
        </h1>
        <p style={{
          margin: 'var(--sp-8) 0 0',
          fontSize: 'var(--st3-size)',
          fontWeight: 'var(--st3-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--st3-line-height)',
          color: 'var(--color-text-secondary)',
        }}>
          나에게 할당된 작업과 마감 기한을 확인하세요
        </p>
      </header>

      {/* Tab buttons */}
      <div style={{ display: 'flex', gap: 'var(--sp-8)', paddingBottom: 'var(--sp-16)' }}>
        <button
          onClick={() => setWorkTab('작업중')}
          style={{
            height: 52, padding: '0 var(--sp-20)', borderRadius: 'var(--radius-lg)', border: 'none', cursor: 'pointer',
            background: workTab === '작업중' ? 'var(--greyOpacity100)' : 'transparent',
            color: 'var(--color-text)',
            fontSize: 'var(--t5-size)',
            fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'],
            fontFamily: 'inherit',
          }}
        >
          작업 중 {myInProgress.length}
        </button>
        <button
          onClick={() => setWorkTab('완료')}
          style={{
            height: 52, padding: '0 var(--sp-20)', borderRadius: 'var(--radius-lg)', border: 'none', cursor: 'pointer',
            background: workTab === '완료' ? 'var(--greyOpacity100)' : 'transparent',
            color: 'var(--color-text)',
            fontSize: 'var(--t5-size)',
            fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'],
            fontFamily: 'inherit',
          }}
        >
          작업 완료
        </button>
      </div>

      {/* Two-column content */}
      <div style={{ display: 'flex', gap: 'var(--sp-16)', flex: 1, alignItems: 'flex-start' }}>
        {/* Left: work list */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--sp-8)', minWidth: 0 }}>
          {displayOrders.length === 0 ? (
            <div style={{
              background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-card)', padding: 'var(--sp-40) var(--sp-20)',
              textAlign: 'center',
              color: 'var(--color-text-tertiary)',
              fontSize: 'var(--st3-size)',
            }}>
              {workTab === '작업중' ? '진행 중인 작업이 없습니다' : '완료된 작업이 없습니다'}
            </div>
          ) : (
            displayOrders.map((order, idx) => (
              <MyWorkRow key={order.id} order={order} index={idx + 1} />
            ))
          )}
        </div>

        {/* Right: info cards */}
        <div style={{ width: 360, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 'var(--sp-8)' }}>
          {/* 주요 일정 card */}
          <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-card)', padding: 'var(--sp-20)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-10)', marginBottom: 'var(--sp-12)' }}>
              <div style={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CalendarClock size={22} color="var(--color-success)" />
              </div>
              <span style={{
                fontSize: 'var(--t5-size)',
                fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'],
                color: 'var(--color-text)',
              }}>주요 일정</span>
            </div>
            <ScheduleRow label="오늘 마감" value="0" />
            <ScheduleRow label="이번주 마감" value="4건" />
          </div>

          {/* 커뮤니케이션 card */}
          <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-card)', padding: 'var(--sp-20)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-10)' }}>
              <img src={emailIcon} width={28} height={28} alt="커뮤니케이션" style={{ flexShrink: 0 }} />
              <span style={{
                fontSize: 'var(--t5-size)',
                fontWeight: 'var(--t5-weight)' as React.CSSProperties['fontWeight'],
                color: 'var(--color-text)',
              }}>커뮤니케이션</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ─── Shared Sub-components ────────────────────────────────────────────────────

function SidebarLabel({ children }: { children: React.ReactNode }) {
  return (
    <span style={{
      fontSize: 'var(--st11-size)',
      fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
      lineHeight: 'var(--st11-line-height)',
      color: 'var(--color-text-tertiary)',
      padding: '0 var(--sp-8)', letterSpacing: '0.3px', display: 'block', marginBottom: 'var(--sp-2)',
    }}>
      {children}
    </span>
  );
}

function SidebarItem({
  icon, label, active, onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick?: () => void;
}) {
  return (
    <button onClick={onClick} style={{
      height: 44, padding: '0 var(--sp-12)', borderRadius: 'var(--radius-md)', border: 'none',
      background: active ? 'var(--greyOpacity100)' : 'transparent',
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex', alignItems: 'center', gap: 'var(--sp-10)', textAlign: 'left',
      color: active ? 'var(--color-text)' : 'var(--color-text-secondary)',
      fontSize: 'var(--st3-size)',
      fontWeight: (active ? 'var(--st2-weight)' : 'var(--st3-weight)') as React.CSSProperties['fontWeight'],
      fontFamily: 'inherit',
      transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
      width: '100%',
    }}>
      <span style={{ color: active ? 'var(--color-primary)' : 'var(--color-text-tertiary)' }}>{icon}</span>
      {label}
    </button>
  );
}

function StatCard({
  icon, iconBg, label, value, action,
}: {
  icon: React.ReactNode;
  iconBg: string;
  label: string;
  value: string;
  action?: React.ReactNode;
}) {
  return (
    <div style={{
      background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-2xl)', padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: 'var(--sp-12)', minWidth: 200,
    }}>
      <div style={{
        width: 44, height: 44, borderRadius: 'var(--radius-input)', background: iconBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>
        {icon}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 'var(--t7-size)',
          fontWeight: 'var(--t7-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t7-line-height)',
          color: 'var(--color-text-secondary)',
        }}>{label}</div>
        <div style={{
          fontSize: 'var(--t4-size)',
          fontWeight: 'var(--t4-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t4-line-height)',
          color: 'var(--color-text)',
        }}>{value}</div>
      </div>
      {action && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
}

function OrderRow({
  order, selected, onToggle, assignee, onAssign,
}: {
  order: Order;
  selected: boolean;
  onToggle: () => void;
  assignee: string | null;
  onAssign: (name: string | null) => void;
}) {
  const statusStyle = STATUS_STYLE[order.status];
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 'var(--sp-12)', padding: '14px var(--sp-16)', borderRadius: 'var(--radius-xl)',
      background: selected ? 'var(--color-primary-weak)' : 'transparent',
      transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
    }}>
      <div style={{ width: 32, flexShrink: 0 }}>
        <Checkbox.Circle checked={selected} onChange={onToggle} aria-label="행 선택" />
      </div>
      <div style={{ width: 110, flexShrink: 0 }}>
        <div style={{
          fontSize: 'var(--st2-size)',
          fontWeight: 'var(--st2-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--st2-line-height)',
          color: 'var(--color-text)',
        }}>{order.technicianName}</div>
        <div style={{
          fontSize: 'var(--t7-size)',
          fontWeight: 'var(--t7-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t7-line-height)',
          color: 'var(--color-text-secondary)', marginTop: 'var(--sp-2)',
        }}>{order.clinicName}</div>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          fontSize: 'var(--st2-size)',
          fontWeight: 'var(--st2-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--st2-line-height)',
          color: 'var(--color-text)',
        }}>{order.workType}</div>
        <div style={{
          fontSize: 'var(--t7-size)',
          fontWeight: 'var(--t7-weight)' as React.CSSProperties['fontWeight'],
          lineHeight: 'var(--t7-line-height)',
          color: 'var(--color-text-secondary)', marginTop: 'var(--sp-2)',
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{order.workDetail}</div>
      </div>
      <div style={{ flexShrink: 0 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', height: 28, padding: '0 var(--sp-10)',
          borderRadius: 'var(--radius-sm)', background: statusStyle.bg, color: statusStyle.color,
          fontSize: 'var(--st8-size)',
          fontWeight: 'var(--st8-weight)' as React.CSSProperties['fontWeight'],
          whiteSpace: 'nowrap',
        }}>
          {order.status}
        </span>
      </div>
      <div style={{
        width: 110, flexShrink: 0,
        fontSize: 'var(--st6-size)',
        fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
        color: order.dueDateUrgent ? 'var(--color-danger)' : 'var(--color-text-secondary)',
        whiteSpace: 'nowrap',
      }}>
        {order.dueDate}
      </div>

      {/* 담당자 배정 Menu */}
      <div style={{ flexShrink: 0 }}>
        <Menu
          placement="bottom-end"
          trigger={
            <div style={{
              height: 34, padding: '0 var(--sp-12)', borderRadius: 'var(--radius-md)',
              background: 'var(--greyOpacity100)',
              display: 'flex', alignItems: 'center', gap: 'var(--sp-4)',
              color: assignee ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontSize: 'var(--st6-size)',
              fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
              whiteSpace: 'nowrap',
            }}>
              {assignee ?? '미배정'}<ChevronDown size={14} />
            </div>
          }
        >
          {ASSIGNEE_OPTIONS.map((opt) => (
            <Menu.Item
              key={opt.name}
              selected={assignee === opt.name}
              onClick={() => onAssign(opt.name)}
            >
              {opt.name} · {opt.role}
            </Menu.Item>
          ))}
          <Menu.Divider />
          <Menu.Item
            selected={assignee === null}
            onClick={() => onAssign(null)}
          >
            미배정
          </Menu.Item>
        </Menu>
      </div>
      <div style={{ flexShrink: 0 }}>
        <button style={{
          height: 34, padding: '0 var(--sp-12)', borderRadius: 'var(--radius-md)', border: 'none',
          background: 'var(--greyOpacity100)', cursor: 'pointer',
          display: 'flex', alignItems: 'center', gap: 'var(--sp-6)',
          color: 'var(--color-primary)',
          fontSize: 'var(--st6-size)',
          fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
          fontFamily: 'inherit',
        }}>
          <Printer size={14} />출력하기
        </button>
      </div>
    </div>
  );
}

function MyWorkRow({ order, index }: { order: Order; index: number }) {
  return (
    <div style={{ background: 'var(--color-surface-elevated)', borderRadius: 'var(--radius-card)', padding: 'var(--sp-16) var(--sp-20)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {/* Order index */}
        <div style={{ width: 44, flexShrink: 0 }}>
          <span style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 'var(--t6-weight)' as React.CSSProperties['fontWeight'],
            color: 'var(--color-text)',
          }}>{index}</span>
        </div>
        {/* Technician / Clinic */}
        <div style={{ width: 100, flexShrink: 0 }}>
          <div style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 600,
            lineHeight: 'var(--t6-line-height)',
            color: 'var(--color-text)',
          }}>{order.technicianName}</div>
          <div style={{
            fontSize: 'var(--st6-size)',
            fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
            lineHeight: 'var(--st6-line-height)',
            color: 'var(--color-text-secondary)',
          }}>{order.clinicName}</div>
        </div>
        {/* Work type */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 600,
            lineHeight: 'var(--t6-line-height)',
            color: 'var(--color-text)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{order.workType}</div>
          <div style={{
            fontSize: 'var(--st6-size)',
            fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
            lineHeight: 'var(--st6-line-height)',
            color: 'var(--color-text-secondary)',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{order.workDetail}</div>
        </div>
        {/* Due date */}
        <div style={{ flexShrink: 0, textAlign: 'right' }}>
          <span style={{
            fontSize: 'var(--t6-size)',
            fontWeight: 'var(--t6-weight)' as React.CSSProperties['fontWeight'],
            color: order.dueDateUrgent ? 'var(--color-danger)' : 'var(--color-text)',
            whiteSpace: 'nowrap',
          }}>
            {order.dueDate}
          </span>
        </div>
      </div>
    </div>
  );
}

function ScheduleRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: 'var(--sp-10) 0', borderBottom: '1px solid var(--color-border-weak)',
    }}>
      <span style={{
        fontSize: 'var(--t6-size)',
        fontWeight: 600,
        color: 'var(--color-text-secondary)',
      }}>{label}</span>
      <span style={{
        fontSize: 'var(--t6-size)',
        fontWeight: 600,
        color: 'var(--color-text)',
      }}>{value}</span>
    </div>
  );
}
