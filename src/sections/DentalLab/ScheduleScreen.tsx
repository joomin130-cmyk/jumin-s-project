import { useState } from 'react';
import { Menu } from '../../design-system/index';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type ScheduleOrderStatus = '요청됨' | '작업중' | '완료';

interface ScheduleOrder {
  id: string;
  workType: string;
  clinicName: string;
  status: ScheduleOrderStatus;
  dueDate: string;        // "2026.03.12"
  dueDateUrgent: boolean;
  assignee: string | null;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const SCHEDULE_ORDERS: ScheduleOrder[] = [
  // 3/11 - 2건 (긴급)
  { id: 's1', workType: '일반 보철', clinicName: '밝은 치과', status: '작업중', dueDate: '2026.03.11', dueDateUrgent: true, assignee: '김주민' },
  { id: 's2', workType: '임플란트', clinicName: '서울 치과', status: '요청됨', dueDate: '2026.03.11', dueDateUrgent: true, assignee: null },
  // 3/12 - 3건
  { id: 's3', workType: '크라운', clinicName: '미소 치과', status: '작업중', dueDate: '2026.03.12', dueDateUrgent: false, assignee: '이기공' },
  { id: 's4', workType: '교정 장치', clinicName: '웰빙 치과', status: '작업중', dueDate: '2026.03.12', dueDateUrgent: false, assignee: '박담당' },
  { id: 's5', workType: '일반 보철', clinicName: '연세 치과', status: '요청됨', dueDate: '2026.03.12', dueDateUrgent: false, assignee: null },
  // 3/17 - 1건
  { id: 's6', workType: '임플란트', clinicName: '한국 치과', status: '작업중', dueDate: '2026.03.17', dueDateUrgent: false, assignee: '최기공' },
  // 3/18 - 2건
  { id: 's7', workType: '크라운, 포스트', clinicName: '서울 치과', status: '요청됨', dueDate: '2026.03.18', dueDateUrgent: false, assignee: '김주민' },
  { id: 's8', workType: '일반 보철', clinicName: '하늘 치과', status: '작업중', dueDate: '2026.03.18', dueDateUrgent: false, assignee: '이기공' },
  // 3/24 - 1건 (긴급)
  { id: 's9', workType: '임플란트', clinicName: '명동 치과', status: '요청됨', dueDate: '2026.03.24', dueDateUrgent: true, assignee: null },
  // 3/25 - 1건
  { id: 's10', workType: '교정 장치', clinicName: '연세 치과', status: '작업중', dueDate: '2026.03.25', dueDateUrgent: false, assignee: '최기공' },
];

const ASSIGNEE_OPTIONS = ['김주민', '이기공', '박담당', '최기공'];

// ─── Status Style ─────────────────────────────────────────────────────────────

const STATUS_STYLE: Record<ScheduleOrderStatus, { color: string; bg: string }> = {
  요청됨: { color: 'var(--orange600)', bg: 'var(--color-warning-weak)' },
  작업중: { color: 'var(--color-success)', bg: 'var(--color-success-weak)' },
  완료: { color: 'var(--grey500)', bg: 'var(--greyOpacity200)' },
};

// ─── Calendar Utilities ────────────────────────────────────────────────────────

function parseDueDate(str: string): Date {
  const [y, m, d] = str.split('.').map(Number);
  return new Date(y, m - 1, d);
}

function getMonthWeeks(year: number, month: number): Date[][] {
  const firstDay = new Date(year, month - 1, 1);
  const lastDay = new Date(year, month, 0);
  const startDow = (firstDay.getDay() + 6) % 7; // 0=Mon … 6=Sun
  const start = new Date(firstDay);
  start.setDate(1 - startDow);

  const weeks: Date[][] = [];
  const cur = new Date(start);
  while (cur <= lastDay) {
    const week: Date[] = [];
    for (let i = 0; i < 7; i++) {
      week.push(new Date(cur));
      cur.setDate(cur.getDate() + 1);
    }
    weeks.push(week);
  }
  return weeks;
}

function getWeekDays(weekStart: Date): Date[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(weekStart);
    d.setDate(d.getDate() + i);
    return d;
  });
}

function getOrdersForDate(orders: ScheduleOrder[], date: Date): ScheduleOrder[] {
  return orders.filter((o) => {
    const d = parseDueDate(o.dueDate);
    return (
      d.getFullYear() === date.getFullYear() &&
      d.getMonth() === date.getMonth() &&
      d.getDate() === date.getDate()
    );
  });
}

function getWeekStart(date: Date): Date {
  const d = new Date(date);
  const dow = (d.getDay() + 6) % 7; // 0=Mon
  d.setDate(d.getDate() - dow);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatWeekRange(weekStart: Date): string {
  const end = new Date(weekStart);
  end.setDate(end.getDate() + 6);
  const m1 = weekStart.getMonth() + 1;
  const d1 = weekStart.getDate();
  const m2 = end.getMonth() + 1;
  const d2 = end.getDate();
  return m1 === m2
    ? `${m1}월 ${d1}일 ~ ${d2}일`
    : `${m1}월 ${d1}일 ~ ${m2}월 ${d2}일`;
}

function isToday(date: Date): boolean {
  const t = new Date(2026, 2, 11); // mock today: 2026-03-11
  return (
    date.getFullYear() === t.getFullYear() &&
    date.getMonth() === t.getMonth() &&
    date.getDate() === t.getDate()
  );
}

function isSameMonth(date: Date, year: number, month: number): boolean {
  return date.getFullYear() === year && date.getMonth() === month - 1;
}

const DAY_NAMES = ['월', '화', '수', '목', '금', '토', '일'];

// ─── Small UI Components ──────────────────────────────────────────────────────

function NavIconBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 28, height: 28,
        borderRadius: 'var(--radius-md)',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--color-text-secondary)',
        transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--color-state-hover)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; }}
    >
      {children}
    </button>
  );
}

function StatCard({
  label, value, color,
}: {
  label: string;
  value: string;
  color?: string;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>
      <span style={{
        fontSize: 'var(--st11-size)',
        fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
        color: 'var(--color-text-secondary)',
      }}>
        {label}
      </span>
      <span style={{
        fontSize: 'var(--t4-size)',
        fontWeight: 'var(--t4-weight)' as React.CSSProperties['fontWeight'],
        lineHeight: 'var(--t4-line-height)',
        color: color ?? 'var(--color-text)',
      }}>
        {value}
      </span>
    </div>
  );
}

function StatDivider() {
  return (
    <div style={{
      width: 1, height: 36,
      background: 'var(--color-border-weak)',
      flexShrink: 0,
    }} />
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-6)' }}>
      <span style={{
        width: 8, height: 8,
        borderRadius: 'var(--radius-full)',
        background: color,
        flexShrink: 0,
        display: 'inline-block',
      }} />
      <span style={{
        fontSize: 'var(--st11-size)',
        fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
        color: 'var(--color-text-secondary)',
      }}>
        {label}
      </span>
    </div>
  );
}

// ─── ScheduleScreen ───────────────────────────────────────────────────────────

export function ScheduleScreen() {
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(3);
  const [weekStartDate, setWeekStartDate] = useState<Date | null>(null);
  const [selectedAssignee, setSelectedAssignee] = useState<string | null>(null);

  const filteredOrders = selectedAssignee
    ? SCHEDULE_ORDERS.filter((o) => o.assignee === selectedAssignee)
    : SCHEDULE_ORDERS;

  // ── Monthly stats ────────────────────────────────────────────────────────
  const monthOrders = filteredOrders.filter((o) => {
    const d = parseDueDate(o.dueDate);
    return d.getFullYear() === year && d.getMonth() === month - 1;
  });
  const monthUrgentCount = monthOrders.filter((o) => o.dueDateUrgent).length;
  const monthUnassignedCount = monthOrders.filter((o) => !o.assignee).length;
  const monthDoneCount = monthOrders.filter((o) => o.status === '완료').length;

  // ── Handlers ──────────────────────────────────────────────────────────────
  const handleDateClick = (date: Date) => {
    const has = getOrdersForDate(filteredOrders, date).length > 0;
    if (!has && !isToday(date)) return;
    setWeekStartDate(getWeekStart(date));
    setViewMode('week');
  };

  const handlePrevMonth = () => {
    if (month === 1) { setMonth(12); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };

  const handleNextMonth = () => {
    if (month === 12) { setMonth(1); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  const handleToday = () => {
    setYear(2026); setMonth(3); setViewMode('month'); setWeekStartDate(null);
  };
  const handleBackToMonth = () => { setViewMode('month'); setWeekStartDate(null); };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <main style={{
      flex: 1,
      padding: 'var(--sp-24) var(--sp-28)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--sp-16)',
      minWidth: 0,
      overflow: 'auto',
    }}>

      {/* ── Page Header ────────────────────────────────────────────────── */}
      <div>
        {/* Title row */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 'var(--sp-20)',
        }}>
          {viewMode === 'month' ? (
            /* Month navigation */
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-8)' }}>
              <h1 style={{
                margin: 0,
                fontSize: 'var(--t2-size)',
                fontWeight: 'var(--t2-weight)' as React.CSSProperties['fontWeight'],
                lineHeight: 'var(--t2-line-height)',
                color: 'var(--color-text)',
                letterSpacing: '-0.5px',
              }}>
                {year}년 {month}월
              </h1>
              <NavIconBtn onClick={handlePrevMonth}><ChevronLeft size={16} /></NavIconBtn>
              <NavIconBtn onClick={handleNextMonth}><ChevronRight size={16} /></NavIconBtn>
              <button
                onClick={handleToday}
                style={{
                  height: 30, padding: '0 var(--sp-12)',
                  borderRadius: 'var(--radius-lg)',
                  border: `1.5px solid var(--color-primary)`,
                  background: 'transparent',
                  cursor: 'pointer',
                  color: 'var(--color-primary)',
                  fontSize: 'var(--st6-size)',
                  fontWeight: 'var(--st5-weight)' as React.CSSProperties['fontWeight'],
                  fontFamily: 'inherit',
                  transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
                }}
              >
                오늘
              </button>
            </div>
          ) : (
            /* Week navigation */
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-16)' }}>
              <button
                onClick={handleBackToMonth}
                style={{
                  display: 'flex', alignItems: 'center', gap: 'var(--sp-4)',
                  height: 32, padding: '0 var(--sp-12)',
                  borderRadius: 'var(--radius-lg)', border: 'none',
                  background: 'var(--greyOpacity100)', cursor: 'pointer',
                  color: 'var(--color-text-secondary)',
                  fontSize: 'var(--st6-size)',
                  fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
                  fontFamily: 'inherit',
                  transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
                }}
              >
                <ChevronLeft size={14} />
                {month}월로 돌아가기
              </button>
              <h1 style={{
                margin: 0,
                fontSize: 'var(--t3-size)',
                fontWeight: 'var(--t3-weight)' as React.CSSProperties['fontWeight'],
                color: 'var(--color-text)',
              }}>
                {weekStartDate ? formatWeekRange(weekStartDate) : ''}
              </h1>
            </div>
          )}

          {/* Right: Assignee filter */}
          <Menu
            placement="bottom-end"
            trigger={
              <div style={{
                height: 34, padding: '0 var(--sp-12)',
                borderRadius: 'var(--radius-lg)',
                border: `1px solid var(--color-border)`,
                background: 'var(--color-surface-elevated)',
                display: 'flex', alignItems: 'center', gap: 'var(--sp-6)',
                color: selectedAssignee ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                fontSize: 'var(--st6-size)',
                fontWeight: 'var(--st6-weight)' as React.CSSProperties['fontWeight'],
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                userSelect: 'none',
              }}>
                {selectedAssignee ?? '담당자: 전체'}
                <ChevronDown size={14} />
              </div>
            }
          >
            <Menu.Item selected={selectedAssignee === null} onClick={() => setSelectedAssignee(null)}>
              전체
            </Menu.Item>
            <Menu.Divider />
            {ASSIGNEE_OPTIONS.map((name) => (
              <Menu.Item
                key={name}
                selected={selectedAssignee === name}
                onClick={() => setSelectedAssignee(name)}
              >
                {name}
              </Menu.Item>
            ))}
          </Menu>
        </div>

        {/* ── Stats bar (month view only) ───────────────────────────── */}
        {viewMode === 'month' && (
          <>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--sp-28)',
              padding: 'var(--sp-16) var(--sp-24)',
              background: 'var(--color-surface-elevated)',
              borderRadius: 'var(--radius-xl)',
              marginBottom: 'var(--sp-12)',
              width: 'fit-content',
            }}>
              <StatCard label="이번 달 납기" value={`${monthOrders.length}건`} />
              <StatDivider />
              <StatCard
                label="긴급"
                value={`${monthUrgentCount}건`}
                color={monthUrgentCount > 0 ? 'var(--color-danger)' : 'var(--color-text)'}
              />
              <StatDivider />
              <StatCard
                label="미배정"
                value={`${monthUnassignedCount}건`}
                color={monthUnassignedCount > 0 ? 'var(--orange600)' : 'var(--color-text)'}
              />
              <StatDivider />
              <StatCard
                label="완료"
                value={`${monthDoneCount}건`}
                color={monthDoneCount > 0 ? 'var(--color-success)' : 'var(--color-text-tertiary)'}
              />
            </div>

            {/* Legend */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 'var(--sp-16)',
              paddingLeft: 'var(--sp-4)',
            }}>
              <LegendDot color="var(--color-primary)" label="일반 납기" />
              <LegendDot color="var(--color-danger)" label="긴급 납기" />
            </div>
          </>
        )}
      </div>

      {/* ── Calendar ────────────────────────────────────────────────── */}
      {viewMode === 'month' ? (
        <MonthView
          year={year}
          month={month}
          orders={filteredOrders}
          onDateClick={handleDateClick}
        />
      ) : (
        <WeekView
          weekStart={weekStartDate ?? getWeekStart(new Date(2026, 2, 11))}
          orders={filteredOrders}
        />
      )}
    </main>
  );
}

// ─── MonthView ─────────────────────────────────────────────────────────────────

function MonthView({
  year, month, orders, onDateClick,
}: {
  year: number;
  month: number;
  orders: ScheduleOrder[];
  onDateClick: (date: Date) => void;
}) {
  const weeks = getMonthWeeks(year, month);

  return (
    <div style={{
      background: 'var(--color-surface-elevated)',
      borderRadius: 'var(--radius-card)',
      overflow: 'hidden',
      flex: 1,
    }}>
      {/* Day-name header row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        background: 'var(--color-background)',
        borderBottom: `1px solid var(--color-border-weak)`,
      }}>
        {DAY_NAMES.map((name, i) => (
          <div key={name} style={{
            padding: 'var(--sp-20) var(--sp-20)',
            fontSize: 'var(--st9-size)',
            fontWeight: 'var(--st9-weight)' as React.CSSProperties['fontWeight'],
            color: i >= 5 ? 'var(--color-text-tertiary)' : 'var(--color-text-secondary)',
            borderRight: i < 6 ? `1px solid var(--color-border-weak)` : 'none',
          }}>
            {name}
          </div>
        ))}
      </div>

      {/* Weeks */}
      {weeks.map((week, wi) => (
        <div
          key={wi}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            borderBottom: wi < weeks.length - 1 ? `1px solid var(--color-border-weak)` : 'none',
          }}
        >
          {week.map((date, di) => {
            const dayOrders = getOrdersForDate(orders, date);
            const inMonth = isSameMonth(date, year, month);
            const today = isToday(date);
            const hasOrders = dayOrders.length > 0;

            return (
              <MonthDayCell
                key={di}
                date={date}
                inMonth={inMonth}
                today={today}
                dayOrders={dayOrders}
                hasOrders={hasOrders}
                isLast={di === 6}
                onClick={() => onDateClick(date)}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

// ─── MonthDayCell (extracted to use hover state) ──────────────────────────────

function MonthDayCell({
  date, inMonth, today, dayOrders, hasOrders, isLast, onClick,
}: {
  date: Date;
  inMonth: boolean;
  today: boolean;
  dayOrders: ScheduleOrder[];
  hasOrders: boolean;
  isLast: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const interactive = hasOrders || today;

  return (
    <div
      onClick={interactive ? onClick : undefined}
      onMouseEnter={() => interactive && setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        minHeight: 118,
        padding: 'var(--sp-10) var(--sp-12)',
        cursor: interactive ? 'pointer' : 'default',
        borderRight: !isLast ? `1px solid var(--color-border-weak)` : 'none',
        background: hovered
          ? 'var(--color-state-hover)'
          : today
            ? 'rgba(var(--color-primary-rgb, 59, 130, 246), 0.03)'
            : 'transparent',
        transition: `background var(--motion-duration-fast) var(--motion-ease-out)`,
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--sp-4)',
      }}
    >
      {/* ── Date row ── */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--sp-6)',
        marginBottom: 'var(--sp-2)',
      }}>
        <span style={{
          fontSize: 'var(--st5-size)',
          fontWeight: (today ? 'var(--st4-weight)' : 'var(--st6-weight)') as React.CSSProperties['fontWeight'],
          color: inMonth ? 'var(--color-text)' : 'var(--color-text-tertiary)',
          lineHeight: 1,
        }}>
          {date.getDate()}
        </span>
        {today && (
          <span style={{
            padding: '1px var(--sp-6)',
            borderRadius: 'var(--radius-full)',
            background: 'var(--color-primary)',
            color: 'var(--color-text-inverse)',
            fontSize: 'var(--st13-size)',
            fontWeight: 'var(--st9-weight)' as React.CSSProperties['fontWeight'],
            lineHeight: 1.6,
          }}>
            오늘
          </span>
        )}
      </div>

      {/* ── Order list ── */}
      {hasOrders && dayOrders.slice(0, 3).map((order) => (
        <div
          key={order.id}
          style={{
            display: 'flex', alignItems: 'center', gap: 'var(--sp-6)',
          }}
        >
          <span style={{
            width: 6, height: 6,
            borderRadius: 'var(--radius-full)',
            background: order.dueDateUrgent ? 'var(--color-danger)' : 'var(--color-primary)',
            flexShrink: 0,
          }} />
          <span style={{
            fontSize: 'var(--st11-size)',
            fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
            color: order.dueDateUrgent
              ? 'var(--color-danger)'
              : inMonth ? 'var(--color-text)' : 'var(--color-text-tertiary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            lineHeight: 1.3,
          }}>
            {order.workType}
          </span>
        </div>
      ))}

      {dayOrders.length > 3 && (
        <span style={{
          fontSize: 'var(--st13-size)',
          color: 'var(--color-text-tertiary)',
          paddingLeft: 12,
        }}>
          +{dayOrders.length - 3}건 더
        </span>
      )}
    </div>
  );
}

// ─── WeekView ─────────────────────────────────────────────────────────────────

function WeekView({ weekStart, orders }: { weekStart: Date; orders: ScheduleOrder[] }) {
  const days = getWeekDays(weekStart);

  return (
    <div style={{
      background: 'var(--color-surface-elevated)',
      borderRadius: 'var(--radius-card)',
      border: `1px solid var(--color-border-weak)`,
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
    }}>
      {/* Column headers */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        background: 'var(--color-background)',
        borderBottom: `1px solid var(--color-border-weak)`,
      }}>
        {days.map((date, i) => {
          const today = isToday(date);
          return (
            <div
              key={i}
              style={{
                padding: 'var(--sp-12) var(--sp-12)',
                borderRight: i < 6 ? `1px solid var(--color-border-weak)` : 'none',
                background: today ? 'var(--color-primary-weak)' : 'transparent',
              }}
            >
              <div style={{
                fontSize: 'var(--st11-size)',
                fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
                color: today ? 'var(--color-primary)' : i >= 5 ? 'var(--color-text-tertiary)' : 'var(--color-text-secondary)',
                marginBottom: 'var(--sp-6)',
              }}>
                {DAY_NAMES[i]}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--sp-6)' }}>
                <span style={{
                  fontSize: 'var(--st4-size)',
                  fontWeight: (today ? 'var(--st4-weight)' : 'var(--st6-weight)') as React.CSSProperties['fontWeight'],
                  color: today ? 'var(--color-primary)' : 'var(--color-text)',
                  lineHeight: 1,
                }}>
                  {date.getDate()}
                </span>
                {today && (
                  <span style={{
                    padding: '1px var(--sp-6)',
                    borderRadius: 'var(--radius-full)',
                    background: 'var(--color-primary)',
                    color: 'var(--color-text-inverse)',
                    fontSize: 'var(--st13-size)',
                    fontWeight: 'var(--st9-weight)' as React.CSSProperties['fontWeight'],
                    lineHeight: 1.6,
                  }}>
                    오늘
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Day columns */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',
        flex: 1,
        minHeight: 340,
        alignItems: 'start',
      }}>
        {days.map((date, i) => {
          const dayOrders = getOrdersForDate(orders, date);
          const today = isToday(date);

          return (
            <div
              key={i}
              style={{
                padding: 'var(--sp-10)',
                borderRight: i < 6 ? `1px solid var(--color-border-weak)` : 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--sp-6)',
                background: today ? 'rgba(var(--color-primary-rgb, 59, 130, 246), 0.03)' : 'transparent',
                minHeight: 280,
              }}
            >
              {dayOrders.length === 0 ? (
                <span style={{
                  fontSize: 'var(--st11-size)',
                  fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
                  color: 'var(--color-text-tertiary)',
                  textAlign: 'center',
                  display: 'block',
                  marginTop: 'var(--sp-24)',
                }}>
                  마감 없음
                </span>
              ) : (
                dayOrders.map((order) => <WeekOrderCard key={order.id} order={order} />)
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── WeekOrderCard ─────────────────────────────────────────────────────────────

function WeekOrderCard({ order }: { order: ScheduleOrder }) {
  const [hovered, setHovered] = useState(false);
  const s = STATUS_STYLE[order.status];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: 'var(--radius-md)',
        background: hovered ? 'var(--color-surface)' : 'var(--color-background)',
        border: `1px solid ${hovered ? 'var(--color-border)' : 'var(--color-border-weak)'}`,
        padding: 'var(--sp-8) var(--sp-10)',
        borderLeft: order.dueDateUrgent
          ? `3px solid var(--color-danger)`
          : `3px solid var(--color-primary)`,
        cursor: 'pointer',
        transition: `box-shadow var(--motion-duration-fast) var(--motion-ease-out), background var(--motion-duration-fast) var(--motion-ease-out)`,
        boxShadow: hovered ? 'var(--shadow-sm)' : 'none',
      }}
    >
      {/* Status chip */}
      <span style={{
        display: 'inline-flex', alignItems: 'center',
        height: 18, padding: '0 var(--sp-6)',
        borderRadius: 'var(--radius-xs)',
        background: s.bg,
        color: s.color,
        fontSize: 'var(--st13-size)',
        fontWeight: 'var(--st10-weight)' as React.CSSProperties['fontWeight'],
        marginBottom: 'var(--sp-4)',
        whiteSpace: 'nowrap',
      }}>
        {order.status}
      </span>

      {/* Work type */}
      <div style={{
        fontSize: 'var(--st6-size)',
        fontWeight: 'var(--st5-weight)' as React.CSSProperties['fontWeight'],
        color: order.dueDateUrgent ? 'var(--color-danger)' : 'var(--color-text)',
        lineHeight: 1.3,
        marginBottom: 'var(--sp-2)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {order.workType}
      </div>

      {/* Clinic · Assignee */}
      <div style={{
        fontSize: 'var(--st11-size)',
        fontWeight: 'var(--st11-weight)' as React.CSSProperties['fontWeight'],
        color: 'var(--color-text-secondary)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {order.clinicName}
        {order.assignee
          ? <span style={{ color: 'var(--color-text-tertiary)' }}> · {order.assignee}</span>
          : <span style={{ color: 'var(--color-text-tertiary)' }}> · 미배정</span>
        }
      </div>
    </div>
  );
}
