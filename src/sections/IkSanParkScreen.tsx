import { useState } from 'react';
import {
  Top, Tab, Badge, Switch, Button, TextButton, IconButton,
  ListRow, ListHeader, ListFooter, List,
  ConfirmDialog, AlertDialog,
  useToast,
} from '../design-system/index';

// ── 타입 ─────────────────────────────────────────────────────────────────────

type ViewState =
  | { type: 'dashboard' }
  | { type: 'device-detail'; deviceId: string }
  | { type: 'routine-list' }
  | { type: 'routine-detail'; routineId: string };

type DeviceCategory = '조명' | '공조' | '기타';
type CategoryFilter = '전체' | DeviceCategory;

interface Device {
  id: string;
  name: string;
  category: DeviceCategory;
  status: 'on' | 'off';
  routineActive: boolean;
  location: string;
  isLocked: boolean;
}

interface Routine {
  id: string;
  name: string;
  type: '자동' | '수동';
  schedule: string;
  active: boolean;
  deviceCount: number;
  hasConflict: boolean;
}

interface LogEntry {
  id: string;
  time: string;
  actor: string;
  actorType: 'routine' | 'manual' | 'system';
  action: string;
  result: string;
  isManualOverride: boolean;
}

// ── 목 데이터 ─────────────────────────────────────────────────────────────────

const INITIAL_DEVICES: Device[] = [
  { id: 'd1', name: '로비 조명', category: '조명', status: 'on', routineActive: true, location: '1F 로비', isLocked: false },
  { id: 'd2', name: 'HVAC A동', category: '공조', status: 'on', routineActive: true, location: 'A동 전체', isLocked: false },
  { id: 'd3', name: '비상구 등', category: '조명', status: 'on', routineActive: false, location: '전층 비상구', isLocked: true },
  { id: 'd4', name: '주차장 환기', category: '공조', status: 'off', routineActive: false, location: 'B1 주차장', isLocked: false },
  { id: 'd5', name: '정문 게이트', category: '기타', status: 'on', routineActive: true, location: '정문', isLocked: false },
  { id: 'd6', name: '옥상 배기팬', category: '공조', status: 'off', routineActive: false, location: '옥상', isLocked: false },
];

const INITIAL_ROUTINES: Routine[] = [
  { id: 'r1', name: '오전 개장 루틴', type: '자동', schedule: '평일 08:00', active: true, deviceCount: 8, hasConflict: true },
  { id: 'r2', name: '야간 절전 모드', type: '자동', schedule: '매일 22:00', active: true, deviceCount: 5, hasConflict: false },
  { id: 'r3', name: '주말 단축 운영', type: '자동', schedule: '주말 09:00', active: false, deviceCount: 3, hasConflict: true },
  { id: 'r4', name: '비상 대피 시퀀스', type: '수동', schedule: '수동 트리거', active: false, deviceCount: 12, hasConflict: false },
];

const DEVICE_LOGS: LogEntry[] = [
  { id: 'l1', time: '09:23', actor: '오전 개장 루틴', actorType: 'routine', action: '전원 켜짐', result: '정상 완료', isManualOverride: false },
  { id: 'l2', time: '09:15', actor: '김관리자', actorType: 'manual', action: '밝기 조정', result: '80% 설정', isManualOverride: true },
  { id: 'l3', time: '08:00', actor: '오전 개장 루틴', actorType: 'routine', action: '스케줄 실행', result: '정상 완료', isManualOverride: false },
  { id: 'l4', time: '22:05', actor: '야간 절전 모드', actorType: 'routine', action: '전원 꺼짐', result: '정상 완료', isManualOverride: false },
  { id: 'l5', time: '21:50', actor: '시스템', actorType: 'system', action: '상태 점검', result: '이상 없음', isManualOverride: false },
];

// 특정 장비에 연결된 루틴 (d1 기준)
const DEVICE_CONNECTED_ROUTINES = ['r1', 'r2'];

// ── 아이콘 ────────────────────────────────────────────────────────────────────

function ClockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function LockIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function RoutineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

function ConflictIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function ZapIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

// ── 헬퍼 ─────────────────────────────────────────────────────────────────────

function categoryIcon(category: DeviceCategory) {
  if (category === '조명') return '💡';
  if (category === '공조') return '❄️';
  return '⚙️';
}

// ── 서브뷰: 대시보드 ──────────────────────────────────────────────────────────

function DashboardView({
  devices,
  routines,
  onDeviceClick,
  onRoutineListClick,
}: {
  devices: Device[];
  routines: Routine[];
  onDeviceClick: (id: string) => void;
  onRoutineListClick: () => void;
}) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('전체');

  const activeCount = devices.filter(d => d.status === 'on').length;
  const issueCount = devices.filter(d => d.isLocked).length;
  const conflictCount = routines.filter(r => r.hasConflict).length;

  const filtered = categoryFilter === '전체'
    ? devices
    : devices.filter(d => d.category === categoryFilter);

  return (
    <div style={{ minHeight: '100vh' }}>
      <Top
        title={<Top.TitleParagraph>IK-SAN PARK</Top.TitleParagraph>}
        subtitleBottom={<Top.SubtitleParagraph>시설 관리 통합 관제</Top.SubtitleParagraph>}
        right={
          <TextButton size="small" onClick={onRoutineListClick}>
            루틴 관리
          </TextButton>
        }
      />

      {/* 상태 요약 */}
      <div style={{ padding: '0 20px 20px', display: 'flex', gap: 10 }}>
        <SummaryCard
          label="가동 중"
          value={activeCount}
          total={devices.length}
          color="var(--color-primary)"
          bgColor="var(--color-primary-weak)"
        />
        <SummaryCard
          label="유지보수 잠금"
          value={issueCount}
          color="var(--color-warning-text)"
          bgColor="var(--color-warning-weak)"
        />
        <SummaryCard
          label="루틴 충돌"
          value={conflictCount}
          color="var(--color-danger)"
          bgColor="var(--color-danger-weak)"
          onClick={onRoutineListClick}
        />
      </div>

      {/* 카테고리 필터 */}
      <div style={{ padding: '0 20px 12px', display: 'flex', gap: 8 }}>
        {(['전체', '조명', '공조', '기타'] as CategoryFilter[]).map(cat => (
          <button
            key={cat}
            onClick={() => setCategoryFilter(cat)}
            style={{
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              border: `1.5px solid ${categoryFilter === cat ? 'var(--color-primary)' : 'var(--color-border)'}`,
              background: categoryFilter === cat ? 'var(--color-primary-weak)' : 'var(--color-background)',
              color: categoryFilter === cat ? 'var(--color-primary-text)' : 'var(--color-text-secondary)',
              fontSize: 'var(--t7-size)',
              fontWeight: categoryFilter === cat ? 600 : 400,
              cursor: 'pointer',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 장비 그리드 */}
      <div style={{ padding: '0 20px 24px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        {filtered.map(device => (
          <DeviceCard key={device.id} device={device} onClick={() => onDeviceClick(device.id)} />
        ))}
      </div>
    </div>
  );
}

function SummaryCard({
  label, value, total, color, bgColor, onClick,
}: {
  label: string; value: number; total?: number;
  color: string; bgColor: string; onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        flex: 1,
        background: bgColor,
        borderRadius: 'var(--radius-xl)',
        padding: '14px 14px',
        cursor: onClick ? 'pointer' : 'default',
      }}
    >
      <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', marginBottom: 4 }}>
        {label}
      </div>
      <div style={{ fontSize: 'var(--t3-size)', fontWeight: 700, color }}>
        {value}
        {total !== undefined && (
          <span style={{ fontSize: 'var(--t7-size)', fontWeight: 400, color: 'var(--color-text-secondary)', marginLeft: 2 }}>
            /{total}
          </span>
        )}
      </div>
    </div>
  );
}

function DeviceCard({ device, onClick }: { device: Device; onClick: () => void }) {
  const isOn = device.status === 'on';

  return (
    <div
      onClick={onClick}
      style={{
        background: isOn ? 'var(--color-background)' : 'var(--color-surface-dimmed)',
        borderRadius: 'var(--radius-2xl)',
        border: device.isLocked
          ? '1.5px solid var(--color-warning)'
          : `1.5px solid ${isOn ? 'var(--color-border)' : 'transparent'}`,
        padding: '16px',
        position: 'relative',
        cursor: 'pointer',
        opacity: isOn ? 1 : 0.7,
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      }}
    >
      {/* 루틴 인디케이터 */}
      {device.routineActive && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          color: 'var(--color-primary)',
          display: 'flex', alignItems: 'center',
        }}>
          <ClockIcon />
        </div>
      )}

      {/* 잠금 인디케이터 */}
      {device.isLocked && (
        <div style={{
          position: 'absolute', top: 12, right: device.routineActive ? 30 : 12,
          color: 'var(--color-warning-text)',
        }}>
          <LockIcon size={13} />
        </div>
      )}

      {/* 아이콘 */}
      <div style={{
        width: 44, height: 44,
        borderRadius: 'var(--radius-lg)',
        background: isOn ? 'var(--color-primary-weak)' : 'var(--greyOpacity100)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 22,
        marginBottom: 12,
      }}>
        {categoryIcon(device.category)}
      </div>

      <div style={{
        fontSize: 'var(--t6-size)',
        fontWeight: 600,
        color: isOn ? 'var(--color-text)' : 'var(--color-text-secondary)',
        marginBottom: 2,
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>
        {device.name}
      </div>
      <div style={{ fontSize: 'var(--st3-size, var(--t7-size))', color: 'var(--color-text-tertiary)', marginBottom: 10 }}>
        {device.location}
      </div>

      <Badge
        variant={isOn ? 'fill' : 'weak'}
        size="small"
        color={isOn ? 'blue' : 'elephant'}
      >
        {isOn ? '가동 중' : '꺼짐'}
      </Badge>
    </div>
  );
}

// ── 서브뷰: 장비 상세 ─────────────────────────────────────────────────────────

function DeviceDetailView({
  device,
  routines,
  onBack,
  onDeviceUpdate,
}: {
  device: Device;
  routines: Routine[];
  onBack: () => void;
  onDeviceUpdate: (patch: Partial<Device>) => void;
}) {
  const toast = useToast();
  const [localLocked, setLocalLocked] = useState(device.isLocked);
  const [lockWarningOpen, setLockWarningOpen] = useState(false);
  const [powerOffOpen, setPowerOffOpen] = useState(false);
  const [routineToggles, setRoutineToggles] = useState<Record<string, boolean>>(
    Object.fromEntries(routines.map(r => [r.id, r.active]))
  );

  const connectedRoutines = routines.filter(r => DEVICE_CONNECTED_ROUTINES.includes(r.id));

  const handleLockToggle = (checked: boolean) => {
    if (checked) {
      setLockWarningOpen(true);
    } else {
      setLocalLocked(false);
      onDeviceUpdate({ isLocked: false });
      toast.show('유지보수 잠금이 해제됐어요', { type: 'success', position: 'bottom-center' });
    }
  };

  const confirmLock = () => {
    setLocalLocked(true);
    onDeviceUpdate({ isLocked: true });
    setLockWarningOpen(false);
    toast.show('유지보수 잠금이 활성화됐어요', { type: 'default', position: 'bottom-center' });
  };

  const handlePowerOff = () => {
    onDeviceUpdate({ status: 'off' });
    setPowerOffOpen(false);
    toast.show(`${device.name} 전원을 차단했어요`, { type: 'default', position: 'bottom-center' });
    onBack();
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <Top
        onBack={onBack}
        title={<Top.TitleParagraph>{device.name}</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph>{device.category} · {device.location}</Top.SubtitleParagraph>
        }
        right={
          <Badge
            variant={device.status === 'on' ? 'fill' : 'weak'}
            color={device.status === 'on' ? 'blue' : 'elephant'}
            size="small"
          >
            {device.status === 'on' ? '가동 중' : '꺼짐'}
          </Badge>
        }
      />

      {/* 유지보수 잠금 배너 */}
      <div style={{ padding: '16px 20px 8px' }}>
        <div style={{
          borderRadius: 'var(--radius-xl)',
          border: `1.5px solid ${localLocked ? 'var(--color-warning)' : 'var(--color-border)'}`,
          background: localLocked ? 'var(--color-warning-weak)' : 'var(--color-background)',
          padding: '14px 16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'all 0.2s ease',
        }}>
          <div>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              fontWeight: 600,
              color: localLocked ? 'var(--color-warning-text)' : 'var(--color-text)',
              fontSize: 'var(--t6-size)',
              marginBottom: 2,
            }}>
              <LockIcon size={15} />
              유지보수 잠금
            </div>
            <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
              {localLocked ? '활성화됨 — 모든 제어 비활성화' : '비활성화 — 수동·자동 제어 허용'}
            </div>
          </div>
          <Switch checked={localLocked} onChange={handleLockToggle} size="small" />
        </div>
      </div>

      {/* 크리티컬 액션 */}
      <div style={{ padding: '8px 20px 4px' }}>
        <Button
          color="danger"
          variant="weak"
          display="full"
          size="medium"
          disabled={localLocked}
          onClick={() => setPowerOffOpen(true)}
        >
          전원 차단
        </Button>
      </div>

      {/* 연결된 루틴 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader
          title="연결된 루틴"
          description={`이 장비에 영향을 미치는 루틴 ${connectedRoutines.length}개`}
        />
        <List>
          {connectedRoutines.map(routine => (
            <ListRow
              key={routine.id}
              left={
                <ListRow.AssetIcon shape="squircle" size={40} color="var(--color-primary-weak)">
                  <span style={{ color: 'var(--color-primary)' }}><RoutineIcon /></span>
                </ListRow.AssetIcon>
              }
              contents={routine.name}
              subTitle={routine.schedule}
              right={
                <Switch
                  checked={routineToggles[routine.id]}
                  onChange={(v) => {
                    setRoutineToggles(prev => ({ ...prev, [routine.id]: v }));
                    toast.show(
                      `${routine.name} ${v ? '활성화' : '비활성화'}됐어요`,
                      { type: 'default', position: 'bottom-center' }
                    );
                  }}
                  size="small"
                  disabled={localLocked}
                />
              }
              nonInteractive
            />
          ))}
        </List>
        <ListFooter align="left">루틴에 의한 제어는 잠금 활성화 시 일시 중단됩니다.</ListFooter>
      </div>

      {/* 활동 로그 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader title="활동 로그" />
        <div style={{
          background: 'var(--color-background)',
          padding: '8px 20px 16px',
        }}>
          {DEVICE_LOGS.map((log, i) => (
            <div key={log.id} style={{ display: 'flex', gap: 14, paddingTop: i === 0 ? 8 : 0 }}>
              {/* 타임라인 선 */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', marginTop: 4,
                  background: log.isManualOverride
                    ? 'var(--color-danger)'
                    : log.actorType === 'routine'
                      ? 'var(--color-primary)'
                      : 'var(--color-border-active)',
                  flexShrink: 0,
                }} />
                {i < DEVICE_LOGS.length - 1 && (
                  <div style={{ width: 1, flex: 1, background: 'var(--color-border)', minHeight: 28, marginTop: 4 }} />
                )}
              </div>

              {/* 내용 */}
              <div style={{ paddingBottom: 20, flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                  <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-tertiary)' }}>
                    {log.time}
                  </span>
                  {log.isManualOverride && (
                    <Badge variant="fill" size="xsmall" color="red">Manual</Badge>
                  )}
                  {log.actorType === 'routine' && !log.isManualOverride && (
                    <Badge variant="weak" size="xsmall" color="blue">루틴</Badge>
                  )}
                </div>
                <div style={{ fontSize: 'var(--t6-size)', fontWeight: 500, color: 'var(--color-text)', marginBottom: 1 }}>
                  {log.actor}
                </div>
                <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
                  {log.action} · {log.result}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 유지보수 잠금 확인 다이얼로그 */}
      <ConfirmDialog
        open={lockWarningOpen}
        onClose={() => setLockWarningOpen(false)}
        actionsLayout="split"
        title={<ConfirmDialog.Title>유지보수 잠금을 활성화할까요?</ConfirmDialog.Title>}
        description={
          <ConfirmDialog.Description>
            활성화하면 루틴과 수동 제어가 모두 차단됩니다. 장비 점검 시에만 사용하세요.
          </ConfirmDialog.Description>
        }
        cancelButton={
          <ConfirmDialog.CancelButton onClick={() => { }}>취소</ConfirmDialog.CancelButton>
        }
        confirmButton={
          <ConfirmDialog.ConfirmButton color="danger" onClick={confirmLock}>잠금 활성화</ConfirmDialog.ConfirmButton>
        }
      />

      {/* 전원 차단 확인 다이얼로그 */}
      <ConfirmDialog
        open={powerOffOpen}
        onClose={() => setPowerOffOpen(false)}
        actionsLayout="split"
        title={<ConfirmDialog.Title>전원을 차단할까요?</ConfirmDialog.Title>}
        description={
          <ConfirmDialog.Description>
            {device.name}의 전원을 즉시 차단합니다. 연결된 루틴도 일시 중단됩니다.
          </ConfirmDialog.Description>
        }
        cancelButton={
          <ConfirmDialog.CancelButton onClick={() => { }}>취소</ConfirmDialog.CancelButton>
        }
        confirmButton={
          <ConfirmDialog.ConfirmButton color="danger" onClick={handlePowerOff}>차단</ConfirmDialog.ConfirmButton>
        }
      />
    </div>
  );
}

// ── 서브뷰: 루틴 목록 ─────────────────────────────────────────────────────────

function RoutineListView({
  routines,
  onBack,
  onRoutineClick,
  onRoutineToggle,
}: {
  routines: Routine[];
  onBack: () => void;
  onRoutineClick: (id: string) => void;
  onRoutineToggle: (id: string, value: boolean) => void;
}) {
  const conflictCount = routines.filter(r => r.hasConflict).length;

  return (
    <div style={{ background: 'var(--color-background-secondary, var(--grey100))', minHeight: '100vh' }}>
      <Top
        onBack={onBack}
        title={<Top.TitleParagraph>루틴 운영 설정</Top.TitleParagraph>}
        subtitleBottom={
          conflictCount > 0
            ? <Top.SubtitleParagraph>충돌 {conflictCount}건 감지됨</Top.SubtitleParagraph>
            : undefined
        }
      />

      {conflictCount > 0 && (
        <div style={{ padding: '0 20px 16px' }}>
          <div style={{
            background: 'var(--color-warning-weak)',
            border: '1.5px solid var(--color-warning)',
            borderRadius: 'var(--radius-xl)',
            padding: '12px 16px',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span style={{ color: 'var(--color-warning-text)' }}><ConflictIcon /></span>
            <div>
              <div style={{ fontSize: 'var(--t6-size)', fontWeight: 600, color: 'var(--color-warning-text)' }}>
                루틴 충돌이 감지됐어요
              </div>
              <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
                충돌 배지를 탭해 우선순위를 설정하세요
              </div>
            </div>
          </div>
        </div>
      )}

      <List>
        {routines.map(routine => (
          <ListRow
            key={routine.id}
            left={
              <ListRow.AssetIcon
                shape="squircle"
                size={44}
                color={routine.active ? 'var(--color-primary-weak)' : 'var(--greyOpacity100)'}
              >
                <span style={{ color: routine.active ? 'var(--color-primary)' : 'var(--color-text-tertiary)' }}>
                  {routine.type === '수동' ? <ZapIcon /> : <RoutineIcon />}
                </span>
              </ListRow.AssetIcon>
            }
            contents={
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{routine.name}</span>
                {routine.hasConflict && (
                  <span style={{ color: 'var(--color-warning-text)', display: 'flex' }}>
                    <ConflictIcon />
                  </span>
                )}
              </div>
            }
            subTitle={
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span>{routine.schedule}</span>
                <span style={{ color: 'var(--color-border-active)' }}>·</span>
                <span>장치 {routine.deviceCount}개</span>
                {routine.hasConflict && (
                  <Badge variant="fill" size="small" color="yellow">충돌</Badge>
                )}
              </span>
            }
            right={
              <Switch
                checked={routine.active}
                onChange={(v) => onRoutineToggle(routine.id, v)}
                size="small"
              />
            }
            nonInteractive
            onClick={() => onRoutineClick(routine.id)}
          />
        ))}
      </List>
      <ListFooter align="left">루틴을 탭하면 상세 설정 및 충돌 해결 화면으로 이동합니다.</ListFooter>
    </div>
  );
}

// ── 서브뷰: 루틴 상세 ─────────────────────────────────────────────────────────

function RoutineDetailView({
  routine,
  allRoutines,
  onBack,
}: {
  routine: Routine;
  allRoutines: Routine[];
  onBack: () => void;
}) {
  const toast = useToast();
  const [priorityOpen, setPriorityOpen] = useState(false);
  const [resolved, setResolved] = useState(false);

  const conflictingRoutine = routine.hasConflict
    ? allRoutines.find(r => r.hasConflict && r.id !== routine.id)
    : undefined;

  const handlePriorityConfirm = () => {
    setResolved(true);
    setPriorityOpen(false);
    toast.show('우선순위가 적용됐어요. 충돌 루틴이 일시 중단됩니다.', {
      type: 'success', position: 'bottom-center',
    });
  };

  // 포함된 장치 목적 체크리스트 (목 데이터)
  const includedDevices = INITIAL_DEVICES.slice(0, routine.deviceCount > INITIAL_DEVICES.length ? INITIAL_DEVICES.length : Math.min(routine.deviceCount, INITIAL_DEVICES.length));

  return (
    <div style={{ background: 'var(--color-background-secondary, var(--grey100))', minHeight: '100vh' }}>
      <Top
        onBack={onBack}
        title={<Top.TitleParagraph>{routine.name}</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph>{routine.type} · {routine.schedule}</Top.SubtitleParagraph>
        }
        right={
          routine.hasConflict && !resolved
            ? <Badge variant="fill" size="small" color="yellow">충돌</Badge>
            : resolved
              ? <Badge variant="fill" size="small" color="green">해결됨</Badge>
              : undefined
        }
      />

      <Tab defaultValue="config" size="large">
        <Tab.List fluid ariaLabel="루틴 상세">
          <Tab.Item value="config">설정 정보</Tab.Item>
          <Tab.Item value="devices">포함된 장치</Tab.Item>
          <Tab.Item value="conflict" disabled={!routine.hasConflict}>충돌 해결</Tab.Item>
        </Tab.List>

        {/* 탭 1: 설정 정보 */}
        <Tab.Panel value="config">
          <List>
            <ListHeader title="실행 조건 (Trigger)" />
            <ListRow
              contents="스케줄"
              subTitle={routine.schedule}
              left={
                <ListRow.AssetIcon shape="squircle" size={40} color="var(--color-primary-weak)">
                  <span style={{ color: 'var(--color-primary)', fontSize: 16 }}>⏰</span>
                </ListRow.AssetIcon>
              }
              nonInteractive
            />
            <ListRow
              contents="트리거 유형"
              subTitle={routine.type === '자동' ? '시간 기반 자동 실행' : '관리자 수동 트리거'}
              left={
                <ListRow.AssetIcon shape="squircle" size={40} color="var(--greyOpacity100)">
                  <span style={{ fontSize: 16 }}>{routine.type === '자동' ? '🤖' : '👤'}</span>
                </ListRow.AssetIcon>
              }
              nonInteractive
            />
          </List>

          <List style={{ marginTop: 8 }}>
            <ListHeader title="액션 (Action)" />
            <ListRow
              contents="대상 장치 수"
              subTitle={`${routine.deviceCount}개 장치에 명령 전송`}
              left={
                <ListRow.AssetIcon shape="squircle" size={40} color="var(--greyOpacity100)">
                  <span style={{ fontSize: 16 }}>📡</span>
                </ListRow.AssetIcon>
              }
              nonInteractive
            />
            <ListRow
              contents="실행 우선순위"
              subTitle={routine.hasConflict && !resolved ? '충돌 미해결 — 우선순위 미설정' : '정상'}
              left={
                <ListRow.AssetIcon shape="squircle" size={40}
                  color={routine.hasConflict && !resolved ? 'var(--color-warning-weak)' : 'var(--color-success-weak)'}>
                  <span style={{ fontSize: 16 }}>{routine.hasConflict && !resolved ? '⚠️' : '✅'}</span>
                </ListRow.AssetIcon>
              }
              nonInteractive
            />
          </List>
        </Tab.Panel>

        {/* 탭 2: 포함된 장치 */}
        <Tab.Panel value="devices">
          <List>
            <ListHeader
              title="포함된 장치"
              description={`${includedDevices.length}개`}
            />
            {includedDevices.map(device => (
              <ListRow
                key={device.id}
                left={
                  <ListRow.AssetIcon shape="squircle" size={40} color="var(--greyOpacity100)">
                    <span style={{ fontSize: 18 }}>{categoryIcon(device.category)}</span>
                  </ListRow.AssetIcon>
                }
                contents={device.name}
                subTitle={`${device.category} · ${device.location}`}
                right={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="var(--color-primary)" strokeWidth="2.5" strokeLinecap="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                }
                nonInteractive
              />
            ))}
          </List>
        </Tab.Panel>

        {/* 탭 3: 충돌 해결 */}
        <Tab.Panel value="conflict">
          {routine.hasConflict && conflictingRoutine ? (
            <div style={{ padding: '16px 20px' }}>
              {resolved ? (
                <div style={{
                  background: 'var(--color-success-weak)',
                  border: '1.5px solid var(--color-success)',
                  borderRadius: 'var(--radius-xl)',
                  padding: '20px',
                  textAlign: 'center',
                }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>✅</div>
                  <div style={{ fontWeight: 600, color: 'var(--color-success-text)', fontSize: 'var(--t5-size)' }}>
                    충돌이 해결됐어요
                  </div>
                  <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                    {conflictingRoutine.name} 루틴이 해당 시간대에 일시 중단됩니다.
                  </div>
                </div>
              ) : (
                <>
                  <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', marginBottom: 14 }}>
                    아래 두 루틴이 시간대와 장치를 공유합니다. 우선 적용할 루틴을 선택하세요.
                  </div>

                  {/* Side-by-side 비교 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
                    <ConflictCard routine={routine} isCurrent />
                    <ConflictCard routine={conflictingRoutine} isCurrent={false} />
                  </div>

                  {/* 충돌 상세 */}
                  <div style={{
                    background: 'var(--color-warning-weak)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '12px 14px',
                    marginBottom: 16,
                  }}>
                    <div style={{ fontSize: 'var(--t7-size)', fontWeight: 600, color: 'var(--color-warning-text)', marginBottom: 4 }}>
                      충돌 원인
                    </div>
                    <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
                      스케줄 겹침 · 공유 장치: 로비 조명, 정문 게이트
                    </div>
                  </div>

                  <Button
                    color="primary"
                    variant="fill"
                    display="full"
                    size="large"
                    onClick={() => setPriorityOpen(true)}
                  >
                    현재 루틴 우선 적용
                  </Button>
                </>
              )}
            </div>
          ) : (
            <div style={{ padding: '48px 24px', textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
              <div style={{ fontWeight: 600, color: 'var(--color-text)', fontSize: 'var(--t5-size)' }}>
                충돌 없음
              </div>
              <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', marginTop: 4 }}>
                이 루틴은 다른 루틴과 충돌하지 않아요
              </div>
            </div>
          )}
        </Tab.Panel>
      </Tab>

      <ConfirmDialog
        open={priorityOpen}
        onClose={() => setPriorityOpen(false)}
        actionsLayout="split"
        title={<ConfirmDialog.Title>현재 루틴을 우선 적용할까요?</ConfirmDialog.Title>}
        description={
          <ConfirmDialog.Description>
            '{conflictingRoutine?.name}'은 해당 시간대에 일시 중단됩니다. 이 설정은 언제든 변경할 수 있어요.
          </ConfirmDialog.Description>
        }
        cancelButton={
          <ConfirmDialog.CancelButton onClick={() => { }}>취소</ConfirmDialog.CancelButton>
        }
        confirmButton={
          <ConfirmDialog.ConfirmButton color="primary" onClick={handlePriorityConfirm}>
            우선 적용
          </ConfirmDialog.ConfirmButton>
        }
      />
    </div>
  );
}

function ConflictCard({ routine, isCurrent }: { routine: Routine; isCurrent: boolean }) {
  return (
    <div style={{
      borderRadius: 'var(--radius-xl)',
      border: `2px solid ${isCurrent ? 'var(--color-primary)' : 'var(--color-border)'}`,
      background: isCurrent ? 'var(--color-primary-weak)' : 'var(--color-background)',
      padding: '14px',
    }}>
      {isCurrent && (
        <Badge variant="fill" size="small" color="blue" style={{ marginBottom: 8, display: 'inline-flex' }}>
          현재 루틴
        </Badge>
      )}
      <div style={{
        fontWeight: 600,
        fontSize: 'var(--t6-size)',
        color: isCurrent ? 'var(--color-primary-text)' : 'var(--color-text)',
        marginBottom: 6,
        marginTop: isCurrent ? 4 : 0,
      }}>
        {routine.name}
      </div>
      <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', marginBottom: 2 }}>
        {routine.schedule}
      </div>
      <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-tertiary)' }}>
        장치 {routine.deviceCount}개
      </div>
    </div>
  );
}

// ── 메인 스크린 ───────────────────────────────────────────────────────────────

export function IkSanParkScreen() {
  const [view, setView] = useState<ViewState>({ type: 'dashboard' });
  const [devices, setDevices] = useState<Device[]>(INITIAL_DEVICES);
  const [routines, setRoutines] = useState<Routine[]>(INITIAL_ROUTINES);

  const handleRoutineToggle = (id: string, value: boolean) => {
    setRoutines(prev => prev.map(r => r.id === id ? { ...r, active: value } : r));
  };

  const handleDeviceUpdate = (id: string, patch: Partial<Device>) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, ...patch } : d));
  };

  if (view.type === 'device-detail') {
    const device = devices.find(d => d.id === view.deviceId);
    if (!device) return null;
    return (
      <DeviceDetailView
        device={device}
        routines={routines}
        onBack={() => setView({ type: 'dashboard' })}
        onDeviceUpdate={(patch) => handleDeviceUpdate(device.id, patch)}
      />
    );
  }

  if (view.type === 'routine-list') {
    return (
      <RoutineListView
        routines={routines}
        onBack={() => setView({ type: 'dashboard' })}
        onRoutineClick={(id) => setView({ type: 'routine-detail', routineId: id })}
        onRoutineToggle={handleRoutineToggle}
      />
    );
  }

  if (view.type === 'routine-detail') {
    const routine = routines.find(r => r.id === view.routineId);
    if (!routine) return null;
    return (
      <RoutineDetailView
        routine={routine}
        allRoutines={routines}
        onBack={() => setView({ type: 'routine-list' })}
      />
    );
  }

  return (
    <DashboardView
      devices={devices}
      routines={routines}
      onDeviceClick={(id) => setView({ type: 'device-detail', deviceId: id })}
      onRoutineListClick={() => setView({ type: 'routine-list' })}
    />
  );
}
