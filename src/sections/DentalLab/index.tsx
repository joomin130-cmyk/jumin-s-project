import { useState, useMemo } from 'react';
import {
  Button,
  Badge,
  SearchField,
  SegmentedControl,
  ProgressBar,
  TextButton,
} from '../../design-system/index';
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  Users,
  Bell,
  ChevronRight,
  ChevronLeft,
  Printer,
  QrCode,
  CheckCircle2,
  MessageSquare,
  Play,
  Clock,
  MoreVertical,
  Briefcase,
  Plus,
  TrendingUp,
  AlertCircle,
  Paperclip,
  Star,
  Share2,
  ThumbsUp,
} from 'lucide-react';
import { INITIAL_TASKS, STATUS_BADGE_COLOR, STATUS_BG, STATUS_TEXT } from './constants';
import type { Task } from './types';

// ─── Chat Types & Initial Data ───────────────────────────────────────────────

type ChatMessage = { id: string; sender: 'lab' | 'clinic'; text: string; time: string };

const INITIAL_CHAT: Record<string, ChatMessage[]> = {
  'ORD-001': [
    { id: '1', sender: 'clinic', text: '안녕하세요. ORD-001 Zirconia Crown 의뢰 건 관련해서, 마진 부위 참고 사진을 추가로 업로드했습니다. 확인 부탁드립니다.', time: '09:30' },
  ],
  'ORD-002': [
    { id: '1', sender: 'clinic', text: 'Gold Inlay 작업 진행 중인 것으로 알고 있는데, 납기일(3/11) 맞출 수 있을까요?', time: '10:15' },
    { id: '2', sender: 'lab', text: '네, 현재 순조롭게 진행 중입니다. 내일 오전 중으로 완료 예정입니다.', time: '10:22' },
    { id: '3', sender: 'clinic', text: '감사합니다! 완료되면 꼭 연락 부탁드려요.', time: '10:25' },
  ],
  'ORD-003': [
    { id: '1', sender: 'clinic', text: '검수 중이라고 확인했습니다. 전치부 쉐이드가 A2로 잘 맞춰졌는지 특별히 확인해 주세요.', time: '14:00' },
    { id: '2', sender: 'lab', text: '네, 쉐이드 매칭 꼼꼼히 확인하겠습니다. 결과 곧 공유드리겠습니다.', time: '14:10' },
  ],
};

const CHAT_SUGGESTIONS = [
  '납기일 변경이 가능한지 확인 부탁드립니다.',
  '추가 스캔 자료 전달 부탁드립니다.',
  '수정 사항을 전달드립니다.',
  '검수 결과를 공유해드립니다.',
];

// ─── Sub-Components ───────────────────────────────────────────────────────────

const StatCard = ({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) => (
  <div style={{ background: '#fff', padding: '28px', borderRadius: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
    <p style={{ fontSize: 12, fontWeight: 700, color: '#8b95a1', marginBottom: 4, textTransform: 'uppercase' }}>{label}</p>
    <div style={{ fontSize: 32, fontWeight: 700, color, marginBottom: 4, letterSpacing: '-0.04em' }}>{value}건</div>
    <p style={{ fontSize: 11, color: '#8b95a1', fontWeight: 600, fontStyle: 'italic' }}>{sub}</p>
  </div>
);

const TechnicianLoad = ({ name, count, total }: { name: string; count: number; total: number }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700 }}>
      <span style={{ color: '#4e5968' }}>{name}</span>
      <span style={{ color: '#3182f6' }}>{count}/{total}</span>
    </div>
    <ProgressBar value={(count / total) * 100} color="primary" size="small" />
  </div>
);

const InfoItem = ({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) => (
  <div>
    <dt style={{ fontSize: 11, fontWeight: 700, color: '#8b95a1', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 8 }}>{label}</dt>
    <dd style={{ fontSize: 17, fontWeight: 700, color: highlight ? '#dc2626' : '#191f28', letterSpacing: '-0.02em' }}>{value}</dd>
  </div>
);

const HistoryItem = ({ time, desc, active, disabled }: { time: string; desc: string; active?: boolean; disabled?: boolean }) => (
  <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start', position: 'relative', paddingBottom: 32 }}>
    <div style={{ width: 1.5, background: '#f0f0f0', position: 'absolute', top: 8, bottom: 0, left: 3, borderRadius: 4 }} />
    <div style={{
      width: 8, height: 8, borderRadius: '50%', position: 'relative', zIndex: 1, marginTop: 6,
      background: active ? '#3182f6' : disabled ? '#e5e7eb' : '#9ca3af',
      boxShadow: '0 0 0 4px #fff',
      flexShrink: 0,
    }} />
    <div>
      <span style={{ fontSize: 11, fontWeight: 700, display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '-0.02em', color: active ? '#3182f6' : '#9ca3af' }}>{time}</span>
      <span style={{ fontSize: 14, fontWeight: disabled ? 500 : 700, color: disabled ? '#d1d5db' : '#4e5968' }}>{desc}</span>
    </div>
  </div>
);

const StatusDot = ({ status }: { status: string }) => (
  <div style={{ width: 8, height: 8, borderRadius: '50%', background: STATUS_TEXT[status] ?? '#9ca3af', flexShrink: 0 }} />
);

const NavItem = ({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active?: boolean; onClick?: () => void }) => (
  <button
    onClick={onClick}
    style={{
      width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 12,
      border: 'none', cursor: 'pointer', background: active ? '#fff' : 'transparent',
      color: active ? '#3182f6' : '#4e5968', fontWeight: active ? 700 : 500,
      boxShadow: active ? '0 1px 4px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.15s',
      textAlign: 'left', fontSize: 15,
    }}
  >
    <span style={{ color: active ? '#3182f6' : '#8b95a1' }}>{icon}</span>
    {label}
  </button>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const DentalLabScreen = () => {
  const [role, setRole] = useState<'admin' | 'member'>('admin');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [tasks] = useState(INITIAL_TASKS);
  const [statusFilter, setStatusFilter] = useState('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [chartPeriod, setChartPeriod] = useState<'daily' | 'weekly'>('daily');

  // Chat state
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>(INITIAL_CHAT);
  const [chatInput, setChatInput] = useState('');

  const sendMessage = (taskId: string) => {
    if (!chatInput.trim()) return;
    const newMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'lab',
      text: chatInput.trim(),
      time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => ({ ...prev, [taskId]: [...(prev[taskId] ?? []), newMsg] }));
    setChatInput('');
  };

  const appendSuggestion = (text: string) => setChatInput(text);

  const currentUser = role === 'admin' ? '김토스' : '박기공';

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesStatus = statusFilter === '전체' || task.status === statusFilter;
      const matchesSearch =
        task.clinic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [tasks, statusFilter, searchQuery]);

  // ─── Sidebar ────────────────────────────────────────────────────────────────

  const Sidebar = () => (
    <div style={{
      width: 256, minWidth: 256, height: '100vh', background: '#f2f4f6', display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, alignSelf: 'flex-start', zIndex: 10, borderRight: '1px solid #e5e7eb', overflowY: 'auto',
    }}>
      <div style={{ padding: '24px 24px 8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, cursor: 'pointer' }} onClick={() => setActiveTab('dashboard')}>
          <div style={{ width: 32, height: 32, background: '#3182f6', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp color="#fff" size={18} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 20, letterSpacing: '-0.04em', color: '#191f28' }}>business</span>
        </div>

        <div style={{ marginBottom: 24 }}>
          <Button color="light" size="medium" display="full">의견 보내기</Button>
        </div>

        <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', padding: '0 16px', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.12em' }}>덴탈 매니지먼트</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavItem icon={<LayoutDashboard size={20} />} label="요약" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<ClipboardList size={20} />} label="전체 의뢰서" active={activeTab === 'all-tasks'} onClick={() => setActiveTab('all-tasks')} />
          <NavItem icon={<Briefcase size={20} />} label="내 작업함" active={activeTab === 'my-tasks'} onClick={() => setActiveTab('my-tasks')} />
        </nav>
      </div>

      <div style={{ padding: '16px 24px' }}>
        <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', padding: '0 16px', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.12em' }}>기타</p>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <NavItem icon={<Calendar size={20} />} label="일정 관리" active={activeTab === 'calendar'} onClick={() => setActiveTab('calendar')} />
          {role === 'admin' && <NavItem icon={<Users size={20} />} label="기공사 관리" />}
        </nav>
      </div>

      <div style={{ marginTop: 'auto', padding: 24, borderTop: '1px solid #e5e7eb', background: 'rgba(255,255,255,0.4)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af' }}>{role === 'admin' ? '관리자 모드' : '기공사 모드'}</span>
          <Button color="light" size="small" onClick={() => setRole(role === 'admin' ? 'member' : 'admin')}>전환</Button>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, background: '#191f28', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 10, fontWeight: 700 }}>
            {currentUser[0]}
          </div>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#191f28' }}>{currentUser}</span>
        </div>
      </div>
    </div>
  );

  // ─── Dashboard View ──────────────────────────────────────────────────────────

  const DashboardView = () => (
    <div style={{ padding: 40 }}>
      <header style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: '#191f28', letterSpacing: '-0.04em', margin: 0 }}>오늘의 기공소 요약</h1>
        <Button color="light" size="medium">
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Printer size={16} /> 바코드 일괄 출력</span>
        </Button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
        <StatCard label="신규 의뢰" value="15" sub="어제보다 3건 증가" color="#f97316" />
        <StatCard label="작업 진행 중" value="24" sub="전체 인원 가동 중" color="#3b82f6" />
        <StatCard label="검수 대기" value="6" sub="오늘 마감 포함" color="#8b5cf6" />
        <StatCard label="출고 예정" value="12" sub="안전 마감 8건" color="#22c55e" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 32 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ background: '#fff', borderRadius: '2rem', padding: 32, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32 }}>
              <div>
                <p style={{ fontSize: 13, fontWeight: 700, color: '#9ca3af', marginBottom: 4 }}>시간별 작업량</p>
                <h2 style={{ fontSize: 28, fontWeight: 700, color: '#191f28', margin: 0, letterSpacing: '-0.04em' }}>실시간 흐름</h2>
              </div>
              <SegmentedControl
                options={[{ label: '일별', value: 'daily' }, { label: '주별', value: 'weekly' }]}
                value={chartPeriod}
                onChange={v => setChartPeriod(v as 'daily' | 'weekly')}
                aria-label="기간 선택"
              />
            </div>
            <div style={{ height: 176, width: '100%', display: 'flex', alignItems: 'flex-end', gap: 12, borderBottom: '1px solid #f0f0f0', paddingBottom: 4 }}>
              {(chartPeriod === 'daily' ? [30, 45, 25, 60, 40, 55, 70] : [50, 65, 45, 80, 60, 75, 55]).map((h, i) => (
                <div key={i} style={{ flex: 1, position: 'relative', height: '100%', display: 'flex', alignItems: 'flex-end' }}>
                  <div style={{ width: '100%', background: `rgba(49,130,246,${h / 100})`, borderRadius: '6px 6px 0 0', height: `${h}%`, transition: 'all 0.4s ease' }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, fontSize: 11, fontWeight: 600, color: '#9ca3af' }}>
              {(chartPeriod === 'daily' ? ['03.04', '03.05', '03.06', '03.07', '03.08', '03.09', '03.10'] : ['2월 1주', '2월 2주', '2월 3주', '2월 4주', '3월 1주', '3월 2주', '3월 3주']).map(d => <span key={d}>{d}</span>)}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: '2rem', padding: 32, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontWeight: 700, fontSize: 18, color: '#191f28', margin: 0 }}>최근 작업 업데이트</h3>
              <TextButton size="small" onClick={() => setActiveTab('all-tasks')}>더보기</TextButton>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {tasks.slice(0, 3).map((task, idx) => (
                <div
                  key={task.id}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 8px', borderBottom: idx < 2 ? '1px solid #f9fafb' : 'none', cursor: 'pointer', borderRadius: 8, transition: 'background 0.1s' }}
                  onClick={() => setSelectedTask(task)}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                    <StatusDot status={task.status} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: '#191f28', margin: 0 }}>{task.clinic} - {task.patient}님</p>
                      <p style={{ fontSize: 11, color: '#9ca3af', fontWeight: 500, margin: 0 }}>{task.workType}</p>
                    </div>
                  </div>
                  <Badge color={STATUS_BADGE_COLOR[task.status] ?? 'elephant'} variant="weak" size="xsmall">{task.status}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ background: '#fff', borderRadius: '2rem', padding: 32, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
            <h3 style={{ fontWeight: 700, fontSize: 18, color: '#191f28', marginBottom: 24, letterSpacing: '-0.02em' }}>기공사별 할당량</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <TechnicianLoad name="김토스 (나)" count={2} total={5} />
              <TechnicianLoad name="박기공" count={4} total={5} />
              <TechnicianLoad name="최기공" count={3} total={5} />
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: '2rem', padding: 32, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <AlertCircle color="#3182f6" size={20} />
              <h4 style={{ fontSize: 15, fontWeight: 700, color: '#191f28', margin: 0 }}>주의사항</h4>
            </div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#8b95a1', lineHeight: 1.7, margin: 0 }}>
              마감일이 임박한 작업물은 반드시 상단 검수를 마친 후 출고 처리를 부탁드립니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  // ─── All Tasks View ──────────────────────────────────────────────────────────

  const AllTasksView = () => (
    <div style={{ padding: 40 }}>
      <header style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, color: '#191f28', letterSpacing: '-0.04em', margin: '0 0 4px' }}>전체 의뢰서 관리</h1>
          <p style={{ fontSize: 15, color: '#8b95a1', fontWeight: 500, margin: 0 }}>치과로부터 접수된 모든 의뢰 목록입니다.</p>
        </div>
        <Button color="primary" size="large">
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Plus size={20} /> 신규 의뢰 등록</span>
        </Button>
      </header>

      <div style={{ background: '#fff', borderRadius: '2.5rem', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', gap: 24, justifyContent: 'space-between', alignItems: 'center', background: '#fff', position: 'sticky', top: 0, zIndex: 10 }}>
          <SegmentedControl
            options={[{ label: '전체', value: '전체' }, { label: '요청됨', value: '요청됨' }, { label: '작업중', value: '작업중' }, { label: '완료', value: '완료' }]}
            value={statusFilter}
            onChange={setStatusFilter}
            aria-label="상태 필터"
          />
          <SearchField value={searchQuery} onChange={setSearchQuery} placeholder="치과, 환자 검색" />
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', textAlign: 'left', minWidth: 800, borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f9fafb', borderBottom: '1px solid #f0f0f0' }}>
              <tr>
                {['ID', '치과 / 환자명', '보철 종류', '담당자', '상태', '납기일'].map((h, i) => (
                  <th key={h} style={{ padding: i === 0 || i === 5 ? '20px 40px' : '20px 24px', fontSize: 11, fontWeight: 700, color: '#8b95a1', textTransform: 'uppercase', letterSpacing: '0.12em', textAlign: i === 5 ? 'right' : 'left' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTasks.length > 0 ? filteredTasks.map(task => (
                <tr
                  key={task.id}
                  style={{ borderBottom: '1px solid #fafafa', cursor: 'pointer', transition: 'background 0.1s' }}
                  onClick={() => setSelectedTask(task)}
                  onMouseEnter={e => (e.currentTarget.style.background = '#f9fafb')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '24px 40px', fontSize: 14, fontWeight: 700, color: '#3182f6' }}>{task.id}</td>
                  <td style={{ padding: '24px' }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: '#191f28' }}>{task.clinic}</div>
                    <div style={{ fontSize: 12, color: '#8b95a1', fontWeight: 600 }}>{task.patient}님</div>
                  </td>
                  <td style={{ padding: '24px', fontSize: 14, color: '#4e5968', fontWeight: 600 }}>{task.workType}</td>
                  <td style={{ padding: '24px', fontSize: 14 }}>
                    {task.technician ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{ width: 28, height: 28, background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#6b7280', border: '1px solid #e5e7eb' }}>
                          {task.technician[0]}
                        </div>
                        <span style={{ fontSize: 13, fontWeight: 600, color: task.technician === currentUser ? '#3182f6' : '#4e5968' }}>{task.technician}</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 12, color: '#d1d5db', fontWeight: 600, fontStyle: 'italic' }}>미배정</span>
                    )}
                  </td>
                  <td style={{ padding: '24px' }}>
                    <Badge color={STATUS_BADGE_COLOR[task.status] ?? 'elephant'} variant="weak" size="small">{task.status}</Badge>
                  </td>
                  <td style={{ padding: '24px 40px', fontSize: 14, textAlign: 'right', color: '#191f28', fontWeight: 700 }}>{task.dueDate}</td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} style={{ padding: '96px 40px', textAlign: 'center', color: '#9ca3af', fontWeight: 700, fontStyle: 'italic' }}>검색 결과가 없습니다.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // ─── My Tasks View ───────────────────────────────────────────────────────────

  const MyTasksView = () => {
    const myTasks = tasks.filter(t => t.technician === currentUser);
    return (
      <div style={{ padding: 40 }}>
        <header style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: '#191f28', letterSpacing: '-0.04em', margin: '0 0 4px' }}>{currentUser}님의 할당 작업</h1>
            <p style={{ fontSize: 15, color: '#8b95a1', fontWeight: 500, margin: 0 }}>내 공정 리스트와 마감 일정을 확인하세요.</p>
          </div>
          <Button color="primary" size="large">
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><QrCode size={18} /> 의뢰서 QR 스캔</span>
          </Button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: 32 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {myTasks.length > 0 ? myTasks.map(task => (
              <div
                key={task.id}
                style={{ background: '#fff', padding: 24, borderRadius: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'box-shadow 0.2s, transform 0.2s' }}
                onClick={() => setSelectedTask(task)}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.06)'; e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', background: STATUS_BG[task.status] }}>
                    {task.status === '요청됨' ? <QrCode size={26} color={STATUS_TEXT[task.status]} /> : <Play size={26} color={STATUS_TEXT[task.status]} />}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#3182f6', textTransform: 'uppercase' }}>{task.id}</span>
                      <Badge color={STATUS_BADGE_COLOR[task.status] ?? 'elephant'} variant="weak" size="xsmall">{task.status}</Badge>
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: 17, color: '#191f28', margin: '0 0 4px', letterSpacing: '-0.02em' }}>{task.workType}</h3>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#9ca3af', margin: 0 }}>{task.clinic} · {task.patient}님</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#9ca3af', marginBottom: 4, justifyContent: 'flex-end' }}>
                    <Clock size={12} />
                    <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>납기</span>
                  </div>
                  <p style={{ fontSize: 16, fontWeight: 700, color: '#191f28', margin: 0 }}>{task.dueDate}</p>
                </div>
              </div>
            )) : (
              <div style={{ background: '#fff', borderRadius: '2rem', padding: 96, textAlign: 'center', border: '1px solid rgba(0,0,0,0.04)' }}>
                <h3 style={{ color: '#191f28', fontWeight: 700, fontSize: 18, margin: '0 0 8px' }}>내 작업함이 비어있습니다.</h3>
                <p style={{ color: '#9ca3af', fontWeight: 500, margin: 0 }}>상단의 'QR 스캔' 버튼을 눌러 작업을 시작하세요.</p>
              </div>
            )}
          </div>

          <div>
            <div style={{ background: '#fff', padding: 28, borderRadius: '2rem', border: '1px solid rgba(0,0,0,0.04)', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <h3 style={{ fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8, color: '#191f28', fontSize: 18, margin: '0 0 24px' }}>
                <Calendar size={18} color="#3182f6" /> 주요 일정
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, background: '#fef2f2', border: '1px solid #fee2e2' }}>
                  <span style={{ fontSize: 12, color: '#ef4444', fontWeight: 700 }}>오늘 마감</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#dc2626' }}>1건</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 12, borderRadius: 12, background: '#f9fafb', border: '1px solid #f0f0f0' }}>
                  <span style={{ fontSize: 12, color: '#4e5968', fontWeight: 700 }}>내일 마감</span>
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#191f28' }}>3건</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ─── Calendar View ───────────────────────────────────────────────────────────

  const CalendarView = () => {
    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const startDay = 0;
    const getTasksByDay = (day: number) => {
      const dateString = `2026-03-${day.toString().padStart(2, '0')}`;
      return tasks.filter(task => task.dueDate === dateString);
    };

    return (
      <div style={{ padding: 40 }}>
        <header style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ fontSize: 26, fontWeight: 700, color: '#191f28', letterSpacing: '-0.04em', margin: '0 0 4px' }}>일정 관리</h1>
            <p style={{ fontSize: 15, color: '#8b95a1', fontWeight: 500, margin: 0 }}>보철물 제작 마감 기한을 달력에서 확인하세요.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', background: '#fff', border: '1px solid #e5e7eb', borderRadius: 12, padding: '8px 16px', gap: 24, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0 }}><ChevronLeft size={20} /></button>
            <span style={{ fontWeight: 700, color: '#191f28' }}>2026년 3월</span>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0 }}><ChevronRight size={20} /></button>
          </div>
        </header>

        <div style={{ background: '#fff', borderRadius: '2.5rem', border: '1px solid #f0f0f0', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', background: '#f9fafb', borderBottom: '1px solid #f0f0f0' }}>
            {['일', '월', '화', '수', '목', '금', '토'].map((d, i) => (
              <div key={d} style={{ padding: '16px 0', textAlign: 'center', fontSize: 12, fontWeight: 700, color: i === 0 ? '#ef4444' : i === 6 ? '#3b82f6' : '#8b95a1' }}>{d}</div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', minHeight: 600 }}>
            {Array.from({ length: startDay }).map((_, i) => (
              <div key={`empty-${i}`} style={{ borderRight: '1px solid #fafafa', borderBottom: '1px solid #fafafa', background: '#fafafa' }} />
            ))}
            {days.map(day => {
              const dayTasks = getTasksByDay(day);
              const isToday = day === 10;
              return (
                <div key={day} style={{ borderRight: '1px solid #fafafa', borderBottom: '1px solid #fafafa', padding: 16, position: 'relative' }}>
                  <span style={isToday ? { background: '#3182f6', color: '#fff', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: 14, fontWeight: 700 } : { fontSize: 14, fontWeight: 700, color: '#191f28' }}>
                    {day}
                  </span>
                  <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 4, maxHeight: 80, overflowY: 'auto' }}>
                    {dayTasks.map(t => (
                      <div
                        key={t.id}
                        onClick={() => setSelectedTask(t)}
                        style={{ fontSize: 10, padding: '2px 6px', borderRadius: 6, fontWeight: 700, cursor: 'pointer', background: STATUS_BG[t.status], color: STATUS_TEXT[t.status], whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                      >
                        {t.clinic.slice(0, 4)}.. ({t.patient})
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 32, display: 'flex', gap: 24, paddingLeft: 16 }}>
          {[{ label: '요청됨', bg: STATUS_BG['요청됨'] }, { label: '작업중', bg: STATUS_BG['작업중'] }, { label: '검수중', bg: STATUS_BG['검수중'] }, { label: '완료', bg: STATUS_BG['완료'] }].map(({ label, bg }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: bg, border: '1px solid rgba(0,0,0,0.08)' }} />
              <span style={{ fontSize: 12, fontWeight: 600, color: '#6b7280' }}>{label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // ─── Task Detail (Split Panel: Document Preview + Chat) ───────────────────────

  const TaskDetail = ({ task, onClose }: { task: Task; onClose: () => void }) => {
    const messages = chatMessages[task.id] ?? [];

    // 공정 단계 완료 여부
    const stepDone = (stepIdx: number) => {
      const thresholds: Record<string, number> = { '요청됨': 1, '작업중': 2, '검수중': 3, '완료': 4 };
      return stepIdx < (thresholds[task.status] ?? 1);
    };

    const PROCESS_STEPS = [
      { label: '의뢰 접수', sub: task.createdAt },
      { label: '스캔 연동', sub: stepDone(1) ? '완료' : '대기' },
      { label: '모델 디자인', sub: task.status === '검수중' || task.status === '완료' ? '완료' : task.status === '작업중' ? '진행중' : '대기' },
      { label: '검수 / 출고', sub: task.status === '완료' ? '완료' : '대기' },
    ];

    const iconBtnStyle: React.CSSProperties = {
      width: 32, height: 32, borderRadius: 8, border: '1px solid #f0f0f0', background: '#f9fafb',
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#9ca3af',
      transition: 'all 0.15s',
    };

    const quickActionStyle: React.CSSProperties = {
      flex: 1, padding: '8px 12px', borderRadius: 10, border: '1px solid #e5e7eb', background: '#f9fafb',
      fontSize: 12, fontWeight: 700, color: '#4e5968', cursor: 'pointer', textAlign: 'center',
      transition: 'all 0.15s',
    };

    const suggestionStyle: React.CSSProperties = {
      width: '100%', textAlign: 'left', padding: '10px 14px', borderRadius: 10,
      border: '1px solid #e5e7eb', background: '#f9fafb', fontSize: 12, fontWeight: 600,
      color: '#4e5968', cursor: 'pointer', transition: 'all 0.15s',
    };

    return (
      <div style={{ position: 'fixed', inset: 0, background: '#f2f4f6', zIndex: 60, display: 'flex', flexDirection: 'column' }}>

        {/* ── Top Header ───────────────────────────────────────────────────── */}
        <header style={{ height: 64, background: '#fff', borderBottom: '1px solid #e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', flexShrink: 0, zIndex: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button
              onClick={onClose}
              style={{ width: 36, height: 36, borderRadius: '50%', border: 'none', background: 'none', cursor: 'pointer', color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#f3f4f6')}
              onMouseLeave={e => (e.currentTarget.style.background = 'none')}
            >
              <ChevronRight style={{ transform: 'rotate(180deg)' }} size={22} />
            </button>
            <div style={{ width: 1, height: 24, background: '#e5e7eb' }} />
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#3182f6', textTransform: 'uppercase', letterSpacing: '0.2em' }}>{task.id}</span>
              <Badge color={STATUS_BADGE_COLOR[task.status] ?? 'elephant'} variant="weak" size="xsmall">{task.status}</Badge>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#191f28' }}>{task.clinic} — {task.patient}님</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Button color="light" size="medium">
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Printer size={15} /> 인쇄</span>
            </Button>
            <button style={{ width: 36, height: 36, borderRadius: 10, background: '#f2f4f6', border: 'none', cursor: 'pointer', color: '#6b7280', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <MoreVertical size={18} />
            </button>
          </div>
        </header>

        {/* ── Body (Split Panel) ────────────────────────────────────────────── */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

          {/* ── Left: Document Preview ─────────────────────────────────────── */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '32px 40px' }}>
            <div style={{ maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

              {/* Document Card */}
              <div style={{ background: '#fff', borderRadius: '2.5rem', padding: '48px 56px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', border: '1px solid rgba(0,0,0,0.04)' }}>

                {/* Doc Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, paddingBottom: 32, borderBottom: '1.5px solid #f0f0f0' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                      <div style={{ width: 26, height: 26, background: '#3182f6', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <TrendingUp color="#fff" size={13} />
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 14, color: '#191f28', letterSpacing: '-0.02em' }}>business</span>
                    </div>
                    <h2 style={{ fontSize: 24, fontWeight: 800, color: '#191f28', margin: 0, letterSpacing: '-0.04em' }}>치과기공 의뢰서</h2>
                    <p style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600, margin: '5px 0 0', letterSpacing: '0.04em' }}>Dental Laboratory Work Order</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ width: 80, height: 80, background: '#f9fafb', border: '1.5px dashed #d1d5db', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8, marginLeft: 'auto' }}>
                      <QrCode size={44} color="#d1d5db" />
                    </div>
                    <span style={{ fontSize: 10, fontWeight: 700, color: '#3182f6', letterSpacing: '0.16em', textTransform: 'uppercase' }}>{task.id}</span>
                  </div>
                </div>

                {/* Info Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', marginBottom: 36 }}>
                  {[
                    { label: '치과명', value: task.clinic },
                    { label: '환자 성함', value: `${task.patient}님` },
                    { label: '보철 종류', value: task.workType },
                    { label: '담당 기공사', value: task.technician ?? '배정 대기' },
                    { label: '접수 일자', value: task.createdAt },
                    { label: '납기 요청일', value: task.dueDate, highlight: true },
                  ].map(({ label, value, highlight }, i) => (
                    <div
                      key={label}
                      style={{
                        padding: '20px 0',
                        borderBottom: '1px solid #f4f5f7',
                        paddingRight: i % 2 === 0 ? 40 : 0,
                        paddingLeft: i % 2 === 1 ? 40 : 0,
                        borderLeft: i % 2 === 1 ? '1px solid #f0f0f0' : 'none',
                      }}
                    >
                      <dt style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 8 }}>{label}</dt>
                      <dd style={{ fontSize: 17, fontWeight: 700, color: highlight ? '#dc2626' : '#191f28', letterSpacing: '-0.02em', margin: 0 }}>{value}</dd>
                    </div>
                  ))}
                </div>

                {/* Clinic Message */}
                <div style={{ background: 'rgba(49,130,246,0.04)', border: '1px solid rgba(49,130,246,0.12)', borderRadius: '1.5rem', padding: '24px 28px', marginBottom: 36 }}>
                  <h3 style={{ fontWeight: 700, color: '#3182f6', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, margin: '0 0 10px' }}>
                    <MessageSquare size={14} /> 치과 특이사항
                  </h3>
                  <p style={{ fontSize: 14, fontWeight: 500, color: '#4e5968', lineHeight: 1.75, margin: 0 }}>
                    마진 부위를 명확하게 제작해주시고, 전치부 쉐이드 매칭에 특별히 신경 써주시기 바랍니다. 스캔 데이터상에서 3번 치아 부분의 언더컷이 있을 수 있으니 확인 부탁드립니다.
                  </p>
                </div>

                {/* Process Stepper */}
                <div style={{ marginBottom: 36 }}>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: '#191f28', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Clock size={14} color="#9ca3af" /> 공정 현황
                  </h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, position: 'relative' }}>
                    {/* Connecting line background */}
                    <div style={{ position: 'absolute', top: 11, left: '12.5%', right: '12.5%', height: 2, background: '#e5e7eb', zIndex: 0 }} />
                    {/* Connecting line filled portion */}
                    {[1, 2, 3].map(i => (
                      <div
                        key={i}
                        style={{
                          position: 'absolute', top: 11, height: 2, zIndex: 1,
                          left: `${12.5 + (i - 1) * 25}%`, width: '25%',
                          background: stepDone(i) ? '#3182f6' : '#e5e7eb',
                          transition: 'background 0.3s',
                        }}
                      />
                    ))}
                    {PROCESS_STEPS.map((step, i) => (
                      <div key={step.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 2, gap: 10 }}>
                        <div style={{
                          width: 24, height: 24, borderRadius: '50%',
                          background: stepDone(i) ? '#3182f6' : '#e5e7eb',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: stepDone(i) ? '0 0 0 4px rgba(49,130,246,0.15)' : 'none',
                          transition: 'all 0.3s',
                        }}>
                          {stepDone(i) && <CheckCircle2 size={14} color="#fff" />}
                        </div>
                        <div style={{ textAlign: 'center' }}>
                          <div style={{ fontSize: 12, fontWeight: 700, color: stepDone(i) ? '#191f28' : '#9ca3af', marginBottom: 2 }}>{step.label}</div>
                          <div style={{ fontSize: 10, fontWeight: 600, color: '#9ca3af' }}>{step.sub}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Work Guide */}
                <div style={{ background: '#191f28', borderRadius: '1.5rem', padding: '24px 28px', marginBottom: 36 }}>
                  <h4 style={{ fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#fff', margin: '0 0 12px' }}>
                    <AlertCircle size={14} color="#60a5fa" /> 작업 가이드
                  </h4>
                  <ul style={{ fontSize: 13, fontWeight: 500, color: '#9ca3af', lineHeight: 1.9, paddingLeft: 20, margin: 0 }}>
                    <li>상악 구치부 마진 확인 필수</li>
                    <li>Zirconia Multi-layer 쉐이드 적용</li>
                    <li>검수 시 교합 상태 0.1mm 오차 이내</li>
                  </ul>
                </div>

                {/* Attachments */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                    <h3 style={{ fontSize: 13, fontWeight: 700, color: '#191f28', margin: 0 }}>첨부 자료</h3>
                    <TextButton size="small">+ 파일 추가</TextButton>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    {['구강 스캔 원본 데이터', '쉐이드 매칭 가이드 사진'].map(label => (
                      <div key={label} style={{ aspectRatio: '16/9', background: '#f9fafb', borderRadius: '1.5rem', border: '2px dashed #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
                        <Plus color="#d1d5db" size={20} />
                        <span style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af' }}>{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Card */}
              <div style={{ background: '#fff', borderRadius: '2rem', padding: '20px 24px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.04)', display: 'flex', gap: 12 }}>
                {task.status === '요청됨' ? (
                  <Button color="primary" size="xlarge" display="full">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}><Play fill="white" size={20} /> 지금 작업 시작하기</span>
                  </Button>
                ) : task.status === '작업중' ? (
                  <>
                    <div style={{ flex: 2 }}>
                      <Button color="primary" size="xlarge" display="full">
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><CheckCircle2 size={22} /> 제작 완료 처리</span>
                      </Button>
                    </div>
                    <div style={{ flex: 1 }}>
                      <Button color="light" size="xlarge" display="full">작업 보류</Button>
                    </div>
                  </>
                ) : (
                  <Button color="dark" size="xlarge" display="full">
                    <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}><CheckCircle2 size={22} /> 최종 발송 승인</span>
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* ── Right: Chat Panel ──────────────────────────────────────────── */}
          <div style={{ width: 380, flexShrink: 0, background: '#fff', borderLeft: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column' }}>

            {/* Chat Header */}
            <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid #f0f0f0', flexShrink: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#eef5ff', border: '2px solid #3182f6', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <MessageSquare size={17} color="#3182f6" />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#191f28', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{task.clinic}</p>
                  <p style={{ fontSize: 11, color: '#9ca3af', fontWeight: 600, margin: 0 }}>{task.id} · 치과 소통 채널</p>
                </div>
              </div>
              {/* Icon Row */}
              <div style={{ display: 'flex', gap: 6 }}>
                {[
                  { icon: <Paperclip size={15} />, label: '파일 첨부' },
                  { icon: <Share2 size={15} />, label: '공유' },
                  { icon: <Star size={15} />, label: '즐겨찾기' },
                  { icon: <ThumbsUp size={15} />, label: '확인' },
                  { icon: <Calendar size={15} />, label: '납기 확인' },
                  { icon: <MoreVertical size={15} />, label: '더보기' },
                ].map(({ icon, label }) => (
                  <button
                    key={label}
                    title={label}
                    style={iconBtnStyle}
                    onMouseEnter={e => { e.currentTarget.style.background = '#f0f0f0'; e.currentTarget.style.color = '#191f28'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#f9fafb'; e.currentTarget.style.color = '#9ca3af'; }}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Suggestions */}
            <div style={{ padding: '16px 20px', borderBottom: '1px solid #f0f0f0', flexShrink: 0 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#9ca3af', margin: '0 0 10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>다음 메시지로 추천드려요</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                {CHAT_SUGGESTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => appendSuggestion(s)}
                    style={suggestionStyle}
                    onMouseEnter={e => { e.currentTarget.style.background = '#eef5ff'; e.currentTarget.style.borderColor = '#3182f6'; e.currentTarget.style.color = '#3182f6'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = '#f9fafb'; e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#4e5968'; }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {messages.length === 0 ? (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#f0f7ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageSquare size={22} color="#3182f6" />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: 14, fontWeight: 700, color: '#191f28', margin: '0 0 4px' }}>아직 메시지가 없습니다</p>
                    <p style={{ fontSize: 12, color: '#9ca3af', fontWeight: 500, margin: 0 }}>치과와 소통을 시작해보세요</p>
                  </div>
                </div>
              ) : (
                messages.map(msg => (
                  <div
                    key={msg.id}
                    style={{ display: 'flex', flexDirection: msg.sender === 'lab' ? 'row-reverse' : 'row', gap: 8, alignItems: 'flex-end' }}
                  >
                    {msg.sender === 'clinic' && (
                      <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#eef5ff', border: '1.5px solid #3182f6', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 800, color: '#3182f6', marginBottom: 20 }}>
                        치
                      </div>
                    )}
                    <div style={{ maxWidth: '78%' }}>
                      <p style={{ fontSize: 10, fontWeight: 600, color: '#9ca3af', margin: msg.sender === 'lab' ? '0 0 4px' : '0 0 4px', textAlign: msg.sender === 'lab' ? 'right' : 'left' }}>
                        {msg.sender === 'clinic' ? task.clinic : '기공소'} · {msg.time}
                      </p>
                      <div style={{
                        background: msg.sender === 'lab' ? '#3182f6' : '#f4f5f7',
                        color: msg.sender === 'lab' ? '#fff' : '#191f28',
                        borderRadius: msg.sender === 'lab' ? '1.2rem 1.2rem 0.3rem 1.2rem' : '1.2rem 1.2rem 1.2rem 0.3rem',
                        padding: '11px 15px',
                        fontSize: 13, fontWeight: 500, lineHeight: 1.6,
                      }}>
                        {msg.text}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Quick Actions */}
            <div style={{ padding: '12px 20px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 8, flexShrink: 0 }}>
              {[
                { label: '📎 파일 전송', msg: '관련 파일을 전송해 드리겠습니다.' },
                { label: '📅 납기 조정', msg: '납기 일정 조정이 필요합니다. 확인 부탁드립니다.' },
                { label: '📝 작업 메모', msg: '작업 관련 메모를 전달드립니다: ' },
              ].map(({ label, msg }) => (
                <button
                  key={label}
                  onClick={() => appendSuggestion(msg)}
                  style={quickActionStyle}
                  onMouseEnter={e => { e.currentTarget.style.background = '#eef5ff'; e.currentTarget.style.borderColor = '#3182f6'; e.currentTarget.style.color = '#3182f6'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f9fafb'; e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#4e5968'; }}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: '14px 20px', borderTop: '1px solid #f0f0f0', flexShrink: 0 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                <div style={{ flex: 1, position: 'relative' }}>
                  <textarea
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        sendMessage(task.id);
                      }
                    }}
                    placeholder="치과에 메시지 보내기..."
                    rows={1}
                    style={{
                      width: '100%', border: '1.5px solid #e5e7eb', borderRadius: 14, padding: '11px 14px',
                      fontSize: 13, outline: 'none', resize: 'none', fontFamily: 'inherit',
                      lineHeight: 1.5, background: '#f9fafb', color: '#191f28',
                      boxSizing: 'border-box', transition: 'border-color 0.15s',
                    }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#3182f6')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#e5e7eb')}
                  />
                </div>
                <Button color="primary" size="medium" onClick={() => sendMessage(task.id)}>전송</Button>
              </div>
              <p style={{ fontSize: 10, color: '#c9cdd3', fontWeight: 600, margin: '8px 0 0', textAlign: 'center' }}>Enter로 전송 · Shift+Enter로 줄바꿈</p>
            </div>
          </div>

        </div>
      </div>
    );
  };

  // ─── Render ──────────────────────────────────────────────────────────────────

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'all-tasks': return <AllTasksView />;
      case 'my-tasks': return <MyTasksView />;
      case 'calendar': return <CalendarView />;
      default: return <div style={{ padding: 40, color: '#9ca3af', fontWeight: 700, fontStyle: 'italic' }}>페이지 준비 중입니다.</div>;
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f9fafb', fontFamily: 'inherit', color: '#191f28', letterSpacing: '-0.02em' }}>
      <Sidebar />

      <main style={{ flex: 1, minWidth: 0, minHeight: '100vh' }}>
        {/* 상단 헤더 */}
        <header style={{ height: 80, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, fontWeight: 700, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
            <span>Studio</span>
            <ChevronRight size={12} color="#e5e7eb" />
            <span style={{ color: '#191f28' }}>
              {activeTab === 'dashboard' ? '요약' : activeTab === 'all-tasks' ? '전체 의뢰' : activeTab === 'calendar' ? '일정 관리' : '내 작업함'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <button style={{ background: '#fff', padding: 10, borderRadius: 12, border: '1px solid #e5e7eb', color: '#9ca3af', display: 'flex', cursor: 'pointer', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
              <QrCode size={20} />
            </button>
            <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0, display: 'flex' }}>
              <Bell size={22} />
              <span style={{ position: 'absolute', top: -2, right: -2, width: 16, height: 16, background: '#ef4444', borderRadius: '50%', border: '2px solid #fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, color: '#fff', fontWeight: 900 }}>2</span>
            </button>
          </div>
        </header>

        {renderContent()}

        {selectedTask && (
          <TaskDetail task={selectedTask} onClose={() => setSelectedTask(null)} />
        )}
      </main>

      {/* FAB */}
      <button
        style={{ position: 'fixed', bottom: 40, right: 40, width: 64, height: 64, background: '#3182f6', color: '#fff', borderRadius: '2rem', boxShadow: '0 8px 24px rgba(49,130,246,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer', zIndex: 50, transition: 'transform 0.15s' }}
        onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
        onMouseLeave={e => (e.currentTarget.style.transform = 'none')}
      >
        <QrCode size={28} />
      </button>
    </div>
  );
};
