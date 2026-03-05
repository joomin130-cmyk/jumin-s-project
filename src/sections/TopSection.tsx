import { ChevronRight } from 'lucide-react';
import { Top } from '../design-system/components/Top/Top';
import { Badge } from '../design-system/components/Badge/Badge';
import { useToast } from '../design-system/components/Toast/Toast';

export function TopSection() {
  const toast = useToast();

  return (
    <div className="page-content">
      <div className="page-breadcrumb">
        <span>TDS Mobile</span>
        <ChevronRight className="page-breadcrumb__sep" size={14} />
        <span className="page-breadcrumb__current">Top</span>
      </div>
      <h1 className="page-title">Top</h1>
      <p className="page-desc">화면 최상단에 위치하여 페이지 제목과 주요 액션을 제공하는 컴포넌트입니다.</p>

      <div className="preview-hero" style={{ padding: 0, overflow: 'hidden' }}>
        <Top
          onBack={() => toast.show('뒤로가기')}
          onClose={() => toast.show('닫기')}
          title={<Top.TitleParagraph>상세 페이지</Top.TitleParagraph>}
        />
      </div>

      <section className="usage-section">
        <h2 className="usage-section__title">사용법</h2>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">기본 (Simple Nav)</h3>
          <p className="usage-subsection__desc">
            가장 기본적인 형태의 Top 컴포넌트로 뒤로가기, 닫기 버튼과 제목을 포함합니다.
          </p>
          <div className="preview-frame" style={{ padding: 0, overflow: 'hidden' }}>
            <Top
              onBack={() => toast.show('뒤로가기')}
              onClose={() => toast.show('닫기')}
              title={<Top.TitleParagraph>상세 페이지</Top.TitleParagraph>}
            />
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">부제목 포함 (Extended Top)</h3>
          <p className="usage-subsection__desc">
            제목 아래에 부제목이나 추가 정보를 제공할 때 사용합니다. Selector나 Lower Button 등을 조합할 수 있습니다.
          </p>
          <div className="preview-frame" style={{ padding: 0, overflow: 'hidden' }}>
            <Top
              onBack={() => toast.show('뒤로가기')}
              title={
                <Top.TitleSelector onClick={() => toast.show('계좌 선택')}>
                  토스뱅크 통장
                </Top.TitleSelector>
              }
              subtitleBottom={
                <Top.SubtitleParagraph>잔액 3,456,789원</Top.SubtitleParagraph>
              }
              lower={
                <Top.LowerButton onClick={() => toast.show('충전하기')}>
                  충전하기
                </Top.LowerButton>
              }
            />
          </div>
        </div>

        <div className="usage-subsection">
          <h3 className="usage-subsection__title">뱃지 및 텍스트 버튼 (Badges & TextButton)</h3>
          <p className="usage-subsection__desc">
            부제목 영역에 뱃지를 넣어 상태를 표시하거나, 텍스트 버튼을 넣어 부가적인 액션을 유도할 수 있습니다.
          </p>
          <div className="preview-frame" style={{ padding: 0, overflow: 'hidden' }}>
            <Top
              onBack={() => toast.show('뒤로가기')}
              title={<Top.TitleParagraph>토스페이</Top.TitleParagraph>}
              subtitleTop={
                <Top.SubtitleBadges>
                  <Badge color="blue">VISA</Badge>
                  <Badge color="green">체크카드</Badge>
                </Top.SubtitleBadges>
              }
              subtitleBottom={
                <Top.SubtitleTextButton onClick={() => toast.show('카드 변경')}>
                  카드 변경하기
                </Top.SubtitleTextButton>
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
