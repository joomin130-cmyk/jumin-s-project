import { useState } from 'react';
import {
  Top,
  Tab,
  SegmentedControl,
  ListRow,
  ListHeader,
  Badge,
  Switch,
  TextButton,
  IconButton,
  BottomSheet,
  NumberStepper,
  Slider,
  ProgressBar,
  Tooltip,
  ConfirmDialog,
  AlertDialog,
  BottomCTA,
  Loader,
  Skeleton,
  useToast,
} from '../design-system/index';

// ── 타입 ─────────────────────────────────────────────────────────────────────

type Room = '전체' | '거실' | '침실' | '주방';
type DeviceStatus = 'online' | 'offline' | 'warning';

interface Device {
  id: string;
  name: string;
  icon: string;
  room: '거실' | '침실' | '주방';
  status: DeviceStatus;
  enabled: boolean;
  temp: number;       // 16–30 °C (NumberStepper)
  brightness: number; // 0–100 % (Slider)
  battery: number;    // 0–100 % (ProgressBar)
  lastSync: string;   // 마지막 동기화 (Tooltip)
}

// ── 초기 데이터 ───────────────────────────────────────────────────────────────

const INITIAL_DEVICES: Device[] = [
  { id: '1', name: '에어컨',     icon: '❄️', room: '거실', status: 'online',  enabled: true,  temp: 22, brightness: 80, battery: 85, lastSync: '2분 전' },
  { id: '2', name: '스마트전등', icon: '💡', room: '거실', status: 'online',  enabled: true,  temp: 20, brightness: 60, battery: 92, lastSync: '5분 전' },
  { id: '3', name: '공기청정기', icon: '🌀', room: '침실', status: 'offline', enabled: false, temp: 20, brightness: 50, battery: 23, lastSync: '1시간 전' },
  { id: '4', name: '온도센서',   icon: '🌡️', room: '침실', status: 'warning', enabled: true,  temp: 18, brightness: 0,  battery: 12, lastSync: '30분 전' },
];

// ── 헬퍼 ─────────────────────────────────────────────────────────────────────

function statusBadge(status: DeviceStatus) {
  switch (status) {
    case 'online':  return <Badge variant="fill" size="small" color="green">온라인</Badge>;
    case 'offline': return <Badge variant="fill" size="small" color="elephant">오프라인</Badge>;
    case 'warning': return <Badge variant="fill" size="small" color="yellow">경고</Badge>;
  }
}

function batteryColor(pct: number) {
  if (pct > 50) return 'var(--color-primary)';
  if (pct > 20) return '#F5A623';
  return 'var(--color-danger)';
}

// ── 컴포넌트 ──────────────────────────────────────────────────────────────────

export function IotDashboardScreen() {
  const toast = useToast();

  const [devices, setDevices]         = useState<Device[]>(INITIAL_DEVICES);
  const [selectedRoom, setSelectedRoom] = useState<Room>('전체');
  const [isLoading, setIsLoading]     = useState(false);

  // 바텀시트
  const [sheetOpen, setSheetOpen]         = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);

  // 다이얼로그
  const [deleteOpen, setDeleteOpen]       = useState(false);
  const [offlineAlertOpen, setOfflineAlertOpen] = useState(false);
  const [offlineDeviceName, setOfflineDeviceName] = useState('');

  // ── 핸들러 ─────────────────────────────────────────────────────────────────

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.show('기기 목록이 새로고침됐어요', { type: 'success', position: 'bottom-center' });
    }, 1800);
  };

  const handleToggle = (id: string, checked: boolean) => {
    const device = devices.find(d => d.id === id)!;
    if (checked && device.status === 'offline') {
      // 오프라인 기기를 켜려 할 때 → AlertDialog
      setOfflineDeviceName(device.name);
      setOfflineAlertOpen(true);
      return;
    }
    setDevices(prev => prev.map(d => d.id === id ? { ...d, enabled: checked } : d));
  };

  const openSheet = (device: Device) => {
    setSelectedDevice(device);
    setSheetOpen(true);
  };

  const updateSelected = (patch: Partial<Device>) => {
    if (!selectedDevice) return;
    const updated = { ...selectedDevice, ...patch };
    setSelectedDevice(updated);
    setDevices(prev => prev.map(d => d.id === updated.id ? updated : d));
  };

  const handleDelete = () => {
    if (!selectedDevice) return;
    setDevices(prev => prev.filter(d => d.id !== selectedDevice.id));
    setSheetOpen(false);
    setSelectedDevice(null);
    toast.show(`${selectedDevice.name}이(가) 삭제됐어요`, { type: 'default', position: 'bottom-center' });
  };

  // ── 필터링 ─────────────────────────────────────────────────────────────────

  const filteredDevices = selectedRoom === '전체'
    ? devices
    : devices.filter(d => d.room === selectedRoom);

  // ── 렌더 ───────────────────────────────────────────────────────────────────

  return (
    <div style={{ background: 'var(--color-background-secondary)', minHeight: '100vh' }}>

      {/* ── Top ─────────────────────────────────────────────────────────────── */}
      <Top
        title={<Top.TitleParagraph>IoT 대시보드</Top.TitleParagraph>}
        right={
          <Tooltip content="기기 목록 새로고침" position="bottom">
            <span>
              <IconButton
                icon={<RefreshIcon />}
                size="medium"
                variant="ghost"
                color="dark"
                label="새로고침"
                onClick={handleRefresh}
              />
            </span>
          </Tooltip>
        }
      />

      {/* ── 방 필터 (SegmentedControl) ────────────────────────────────────── */}
      <div style={{ padding: '12px 20px 0' }}>
        <SegmentedControl
          value={selectedRoom}
          onChange={(v) => setSelectedRoom(v as Room)}
          options={[
            { value: '전체', label: '전체' },
            { value: '거실', label: '거실' },
            { value: '침실', label: '침실' },
            { value: '주방', label: '주방' },
          ]}
          size="small"
        />
      </div>

      {/* ── Tab: 기기 | 알림 ─────────────────────────────────────────────── */}
      <div style={{ padding: '16px 0 0' }}>
        <Tab defaultValue="devices" size="large">
          <Tab.List fluid ariaLabel="대시보드 섹션">
            <Tab.Item value="devices">기기</Tab.Item>
            <Tab.Item value="alerts">알림</Tab.Item>
          </Tab.List>

          {/* ── 기기 탭 ──────────────────────────────────────────────────── */}
          <Tab.Panel value="devices">
            {isLoading ? (
              /* Skeleton 로딩 */
              <SkeletonList />
            ) : filteredDevices.length === 0 ? (
              /* 빈 상태 (주방 필터 등) */
              <EmptyState
                icon="🏠"
                title={`${selectedRoom}에 등록된 기기가 없어요`}
                description="기기를 추가하거나 다른 방을 선택해보세요"
              />
            ) : (
              <div style={{ marginTop: 16 }}>
                {/* 기기 목록 그룹핑 */}
                {(['거실', '침실', '주방'] as const).map(room => {
                  const roomDevices = filteredDevices.filter(d => d.room === room);
                  if (roomDevices.length === 0) return null;
                  return (
                    <div key={room} style={{ marginBottom: 16 }}>
                      <ListHeader
                        title={room}
                        rightAction={
                          <TextButton size="small" onClick={() => toast.show(`${room} 전체 제어`)}>
                            전체 제어
                          </TextButton>
                        }
                      />
                      {roomDevices.map(device => (
                        <ListRow
                          key={device.id}
                          contents={device.name}
                          subTitle={
                            <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              {statusBadge(device.status)}
                              <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)' }}>
                                배터리 {device.battery}%
                              </span>
                            </span>
                          }
                          left={
                            <ListRow.AssetText size={40}>
                              {device.icon}
                            </ListRow.AssetText>
                          }
                          right={
                            <div onClick={(e) => e.stopPropagation()}>
                              <Switch
                                checked={device.enabled}
                                onChange={(checked) => handleToggle(device.id, checked)}
                                size="small"
                              />
                            </div>
                          }
                          nonInteractive
                          onClick={() => openSheet(device)}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </Tab.Panel>

          {/* ── 알림 탭 (항상 빈 상태) ───────────────────────────────────── */}
          <Tab.Panel value="alerts">
            <div style={{ padding: '60px 0' }}>
              <EmptyState
                icon="🔔"
                title="새 알림이 없어요"
                description="기기 이상 감지 시 이곳에 표시됩니다"
              />
            </div>
          </Tab.Panel>
        </Tab>
      </div>

      {/* ── 기기 상세 BottomSheet ─────────────────────────────────────────── */}
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <BottomSheet.Handle />
        <BottomSheet.Content>
          {selectedDevice && (
            <div style={{ paddingBottom: 100 }}>
              {/* 헤더 */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 28 }}>{selectedDevice.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--t4-size)' }}>{selectedDevice.name}</div>
                    <div style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--t7-size)' }}>
                      {selectedDevice.room}
                    </div>
                  </div>
                </div>
                {statusBadge(selectedDevice.status)}
              </div>

              {/* 온도 설정 (NumberStepper) */}
              <SectionBlock label="목표 온도">
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <NumberStepper
                    value={selectedDevice.temp}
                    onChange={(v) => updateSelected({ temp: v })}
                    min={16}
                    max={30}
                    step={1}
                    variant="standalone"
                    size="large"
                    disabled={!selectedDevice.enabled || selectedDevice.status === 'offline'}
                  />
                </div>
                <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: 'var(--t7-size)', marginTop: 4 }}>
                  {selectedDevice.temp}°C
                </div>
              </SectionBlock>

              {/* 밝기 (Slider) */}
              <SectionBlock label="밝기">
                <Slider
                  value={selectedDevice.brightness}
                  onChange={(v) => updateSelected({ brightness: v })}
                  min={0}
                  max={100}
                  step={5}
                  showLabel
                  formatLabel={(v) => `${v}%`}
                  disabled={!selectedDevice.enabled || selectedDevice.status === 'offline'}
                />
              </SectionBlock>

              {/* 배터리 (ProgressBar) */}
              <SectionBlock label="배터리">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <ProgressBar
                      value={selectedDevice.battery}
                      max={100}
                      color={batteryColor(selectedDevice.battery)}
                    />
                  </div>
                  <span style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', minWidth: 36 }}>
                    {selectedDevice.battery}%
                  </span>
                </div>
              </SectionBlock>

              {/* 마지막 동기화 (Tooltip) */}
              <SectionBlock label="동기화">
                <Tooltip
                  content={`마지막 동기화: ${selectedDevice.lastSync}`}
                  position="top"
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'default' }}>
                    <SyncIcon />
                    <span style={{ fontSize: 'var(--t6-size)', color: 'var(--color-text-secondary)' }}>
                      {selectedDevice.lastSync} 동기화됨
                    </span>
                  </span>
                </Tooltip>
              </SectionBlock>

              {/* 기기 삭제 버튼 */}
              <div style={{ padding: '8px 0 0', display: 'flex', justifyContent: 'center' }}>
                <TextButton
                  size="medium"
                  onClick={() => setDeleteOpen(true)}
                  style={{ color: 'var(--color-danger)' } as React.CSSProperties}
                >
                  기기 삭제
                </TextButton>
              </div>
            </div>
          )}
        </BottomSheet.Content>

        {/* BottomCTA: 설정 저장 */}
        {selectedDevice && (
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <BottomCTA.Double
              primaryLabel="설정 저장"
              secondaryLabel="닫기"
              onPrimary={() => {
                setSheetOpen(false);
                toast.show('설정이 저장됐어요', { type: 'success', position: 'bottom-center' });
              }}
              onSecondary={() => setSheetOpen(false)}
              fixed={false}
            />
          </div>
        )}
      </BottomSheet>

      {/* ── 기기 삭제 ConfirmDialog ──────────────────────────────────────── */}
      <ConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        actionsLayout="split"
        title={<ConfirmDialog.Title>기기를 삭제할까요?</ConfirmDialog.Title>}
        description={
          <ConfirmDialog.Description>
            {selectedDevice?.name}이(가) 목록에서 제거됩니다. 이 작업은 되돌릴 수 없어요.
          </ConfirmDialog.Description>
        }
        cancelButton={
          <ConfirmDialog.CancelButton onClick={() => {}}>
            취소
          </ConfirmDialog.CancelButton>
        }
        confirmButton={
          <ConfirmDialog.ConfirmButton color="danger" onClick={handleDelete}>
            삭제
          </ConfirmDialog.ConfirmButton>
        }
      />

      {/* ── 오프라인 기기 AlertDialog ────────────────────────────────────── */}
      <AlertDialog
        open={offlineAlertOpen}
        onClose={() => setOfflineAlertOpen(false)}
        title="기기에 연결할 수 없어요"
        description={`${offlineDeviceName}이(가) 오프라인 상태예요. 네트워크 연결을 확인해주세요.`}
        confirmLabel="확인"
        onConfirm={() => {}}
      />

    </div>
  );
}

// ── 내부 헬퍼 컴포넌트 ────────────────────────────────────────────────────────

function SectionBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ padding: '12px 4px', borderBottom: '1px solid var(--color-border, #eee)' }}>
      <div style={{
        fontSize: 'var(--t7-size)',
        color: 'var(--color-text-secondary)',
        fontWeight: 500,
        marginBottom: 10,
      }}>
        {label}
      </div>
      {children}
    </div>
  );
}

function SkeletonList() {
  return (
    <div style={{ padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Skeleton width={40} height={40} rounded animation="shimmer" />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <Skeleton width="60%" height={16} animation="shimmer" />
            <Skeleton width="40%" height={12} animation="shimmer" />
          </div>
          <Skeleton width={44} height={24} rounded animation="shimmer" />
        </div>
      ))}
    </div>
  );
}

function EmptyState({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      gap: 8,
      textAlign: 'center',
    }}>
      <span style={{ fontSize: 48, lineHeight: 1 }}>{icon}</span>
      <div style={{ fontWeight: 600, fontSize: 'var(--t5-size)', color: 'var(--color-text)', marginTop: 12 }}>
        {title}
      </div>
      <div style={{ fontSize: 'var(--t7-size)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
        {description}
      </div>
    </div>
  );
}

// ── 인라인 SVG 아이콘 ─────────────────────────────────────────────────────────

function RefreshIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10" />
      <polyline points="1 20 1 14 7 14" />
      <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
  );
}

function SyncIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3" />
    </svg>
  );
}

// (unused — keeping for future use)
export function _LoaderPlaceholder() {
  return <Loader size="medium" color="var(--color-primary)" />;
}
