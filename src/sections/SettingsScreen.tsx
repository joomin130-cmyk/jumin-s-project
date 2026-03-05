import { useState } from 'react';
import {
  Top,
  Switch,
  ListRow,
  ListHeader,
  ListFooter,
  AlertDialog,
  useToast,
} from '../design-system/index';

export function SettingsScreen() {
  const toast = useToast();

  // 알림 설정
  const [pushEnabled, setPushEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);
  const [nightEnabled, setNightEnabled] = useState(false);

  // 보안
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  // 탈퇴 다이얼로그
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <div style={{ background: 'var(--color-background-secondary)', minHeight: '100vh' }}>
      {/* 상단 바 */}
      <Top
        onBack={() => toast.show('뒤로가기')}
        title={<Top.TitleParagraph>설정</Top.TitleParagraph>}
      />

      {/* 알림 설정 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader title="알림" />
        <ListRow
          contents="푸시 알림"
          subTitle="거래 내역, 혜택 알림을 받습니다"
          right={<Switch checked={pushEnabled} onChange={setPushEnabled} size="small" />}
          nonInteractive
        />
        <ListRow
          contents="마케팅 알림"
          subTitle="이벤트, 광고성 정보를 받습니다"
          right={<Switch checked={marketingEnabled} onChange={setMarketingEnabled} size="small" />}
          nonInteractive
        />
        <ListRow
          contents="야간 알림"
          subTitle="오후 9시 ~ 오전 8시 알림 허용"
          right={<Switch checked={nightEnabled} onChange={setNightEnabled} size="small" />}
          nonInteractive
        />
        <ListFooter>야간 알림을 끄면 긴급 거래 알림만 수신됩니다.</ListFooter>
      </div>

      {/* 보안 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader title="보안" />
        <ListRow
          contents="생체 인증 로그인"
          subTitle="지문 또는 Face ID로 로그인"
          right={<Switch checked={biometricEnabled} onChange={setBiometricEnabled} size="small" />}
          nonInteractive
        />
        <ListRow
          contents="비밀번호 변경"
          withArrow
          onClick={() => toast.show('비밀번호 변경')}
        />
        <ListRow
          contents="2단계 인증"
          withArrow
          onClick={() => toast.show('2단계 인증 설정')}
        />
      </div>

      {/* 계정 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader title="계정" />
        <ListRow
          contents="프로필 수정"
          withArrow
          onClick={() => toast.show('프로필 수정')}
        />
        <ListRow
          contents="연결된 계좌"
          withArrow
          onClick={() => toast.show('연결된 계좌')}
        />
        <ListRow
          contents="로그아웃"
          withArrow
          onClick={() => toast.show('로그아웃', { type: 'warning' })}
        />
      </div>

      {/* 위험 구역 */}
      <div style={{ marginTop: 16 }}>
        <ListHeader title="기타" />
        <ListRow
          contents={<span style={{ color: 'var(--color-danger)' }}>서비스 탈퇴</span>}
          onClick={() => setDeleteOpen(true)}
        />
      </div>

      {/* 탈퇴 확인 다이얼로그 */}
      <AlertDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        title="정말 탈퇴하시겠어요?"
        description="탈퇴 시 모든 데이터가 삭제되며 복구할 수 없습니다."
        confirmLabel="탈퇴하기"
        onConfirm={() => toast.show('탈퇴 처리되었습니다.', { type: 'error' })}
      />
    </div>
  );
}
