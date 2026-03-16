import { useState } from 'react';
// Foundation
import './design-system/foundation/colors.css';
import './design-system/foundation/typography.css';
import './design-system/foundation/spacing.css';
import './design-system/foundation/motion.css';
import './design-system/foundation/radius.css';
import './App.css';

// Feedback & Overlay
import { ToastProvider, type ToastPosition } from './design-system/components/Toast/Toast';

// Navigation component
import { Top } from './design-system/components/Top/Top';

// Section components
import { ColorsSection } from './sections/ColorsSection';
import { TypographySection } from './sections/TypographySection';
import { TopSection } from './sections/TopSection';
import { ButtonSection } from './sections/ButtonSection';
import { BadgeSection } from './sections/BadgeSection';
import { CheckboxSection } from './sections/CheckboxSection';
import { SwitchSection } from './sections/SwitchSection';
import { SegmentedControlSection } from './sections/SegmentedControlSection';
import { TabSection } from './sections/TabSection';
import { RatingSection } from './sections/RatingSection';
import { ProgressBarSection } from './sections/ProgressBarSection';
import { ProgressStepperSection } from './sections/ProgressStepperSection';
import { SliderSection } from './sections/SliderSection';
import { LoaderSection } from './sections/LoaderSection';
import { SkeletonSection } from './sections/SkeletonSection';
import { IconButtonSection } from './sections/IconButtonSection';
import { TooltipSection } from './sections/TooltipSection';
import { TextButtonSection } from './sections/TextButtonSection';
import { MenuSection } from './sections/MenuSection';
import { SearchFieldSection } from './sections/SearchFieldSection';
import { TextFieldSection } from './sections/TextFieldSection';
import { SplitTextFieldSection } from './sections/SplitTextFieldSection';
import { ListSection } from './sections/ListSection';
import { ModalSection } from './sections/ModalSection';
import { DialogSection } from './sections/DialogSection';
import { ToastSection } from './sections/ToastSection';
import { BottomSheetSection } from './sections/BottomSheetSection';
import { BottomInfoSection } from './sections/BottomInfoSection';
import { BottomCTASection } from './sections/BottomCTASection';
import { SettingsScreen } from './sections/SettingsScreen';
import { IotDashboardScreen } from './sections/IotDashboardScreen';
import { IkSanParkScreen } from './sections/IkSanParkScreen';
import { NumberStepperSection } from './sections/NumberStepperSection';
import { TossImpactLanding } from './sections/TossImpactLanding';
import { DittoLanding } from './sections/DittoLanding';
import { DentalLabScreen } from './sections/DentalLab';
import { AllRequestsScreen } from './sections/DentalLab/AllRequestsScreen';

// ---- Inner App (needs useToast which requires ToastProvider) ----
function AppContent({ toastPosition, onToastPositionChange }: {
  toastPosition: ToastPosition;
  onToastPositionChange: (pos: ToastPosition) => void;
}) {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      const stored = document.documentElement.getAttribute('data-theme');
      if (stored === 'dark' || stored === 'light') return stored as 'light' | 'dark';
    }
    return 'light';
  });
  const [activeSection, setActiveSection] = useState('Colors');

  const toggleDark = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="app-container">
      {/* Top Navigation */}
      <Top
        title={<Top.TitleParagraph>Design System</Top.TitleParagraph>}
        right={
          <button
            onClick={toggleDark}
            style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: 20 }}
            aria-label="다크모드 토글"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        }
      />

      <div className="app-layout">
        <aside className="app-sidebar">
          <nav>
            <div className="sidebar-group">
              <div className="sidebar-group-label">FOUNDATION</div>
              <button className={`sidebar-nav-item ${activeSection === 'Colors' ? 'active' : ''}`} onClick={() => setActiveSection('Colors')}>Colors</button>
              <button className={`sidebar-nav-item ${activeSection === 'Typography' ? 'active' : ''}`} onClick={() => setActiveSection('Typography')}>Typography</button>
            </div>

            <div className="sidebar-group">
              <div className="sidebar-group-label">COMPONENTS</div>
              <button className={`sidebar-nav-item ${activeSection === 'Top' ? 'active' : ''}`} onClick={() => setActiveSection('Top')}>Top</button>
              <button className={`sidebar-nav-item ${activeSection === 'Button' ? 'active' : ''}`} onClick={() => setActiveSection('Button')}>Button</button>
              <button className={`sidebar-nav-item ${activeSection === 'Badge' ? 'active' : ''}`} onClick={() => setActiveSection('Badge')}>Badge</button>
              <button className={`sidebar-nav-item ${activeSection === 'Checkbox' ? 'active' : ''}`} onClick={() => setActiveSection('Checkbox')}>Checkbox</button>
              <button className={`sidebar-nav-item ${activeSection === 'Switch' ? 'active' : ''}`} onClick={() => setActiveSection('Switch')}>Switch</button>
              <button className={`sidebar-nav-item ${activeSection === 'SegmentedControl' ? 'active' : ''}`} onClick={() => setActiveSection('SegmentedControl')}>Segmented Control</button>
              <button className={`sidebar-nav-item ${activeSection === 'Tab' ? 'active' : ''}`} onClick={() => setActiveSection('Tab')}>Tab</button>
              <button className={`sidebar-nav-item ${activeSection === 'Rating' ? 'active' : ''}`} onClick={() => setActiveSection('Rating')}>Rating</button>
              <button className={`sidebar-nav-item ${activeSection === 'ProgressBar' ? 'active' : ''}`} onClick={() => setActiveSection('ProgressBar')}>Progress Bar</button>
              <button className={`sidebar-nav-item ${activeSection === 'ProgressStepper' ? 'active' : ''}`} onClick={() => setActiveSection('ProgressStepper')}>Progress Stepper</button>
              <button className={`sidebar-nav-item ${activeSection === 'Slider' ? 'active' : ''}`} onClick={() => setActiveSection('Slider')}>Slider</button>
              <button className={`sidebar-nav-item ${activeSection === 'NumberStepper' ? 'active' : ''}`} onClick={() => setActiveSection('NumberStepper')}>Number Stepper</button>
              <button className={`sidebar-nav-item ${activeSection === 'Loader' ? 'active' : ''}`} onClick={() => setActiveSection('Loader')}>Loader</button>
              <button className={`sidebar-nav-item ${activeSection === 'Skeleton' ? 'active' : ''}`} onClick={() => setActiveSection('Skeleton')}>Skeleton</button>
              <button className={`sidebar-nav-item ${activeSection === 'IconButton' ? 'active' : ''}`} onClick={() => setActiveSection('IconButton')}>Icon Button</button>
              <button className={`sidebar-nav-item ${activeSection === 'Tooltip' ? 'active' : ''}`} onClick={() => setActiveSection('Tooltip')}>Tooltip</button>
              <button className={`sidebar-nav-item ${activeSection === 'TextButton' ? 'active' : ''}`} onClick={() => setActiveSection('TextButton')}>Text Button</button>
              <button className={`sidebar-nav-item ${activeSection === 'Menu' ? 'active' : ''}`} onClick={() => setActiveSection('Menu')}>Menu</button>
              <button className={`sidebar-nav-item ${activeSection === 'SearchField' ? 'active' : ''}`} onClick={() => setActiveSection('SearchField')}>Search Field</button>
              <button className={`sidebar-nav-item ${activeSection === 'TextField' ? 'active' : ''}`} onClick={() => setActiveSection('TextField')}>TextField</button>
              <button className={`sidebar-nav-item ${activeSection === 'SplitTextField' ? 'active' : ''}`} onClick={() => setActiveSection('SplitTextField')}>Split TextField</button>
              <button className={`sidebar-nav-item ${activeSection === 'List' ? 'active' : ''}`} onClick={() => setActiveSection('List')}>List</button>
            </div>

            <div className="sidebar-group">
              <div className="sidebar-group-label">EXAMPLES</div>
              <button className={`sidebar-nav-item ${activeSection === 'DentalLab' ? 'active' : ''}`} onClick={() => setActiveSection('DentalLab')}>🏭 치과기공 DMS</button>
              <button className={`sidebar-nav-item ${activeSection === 'AllRequests' ? 'active' : ''}`} onClick={() => setActiveSection('AllRequests')}>📋 전체 의뢰서</button>
              <button className={`sidebar-nav-item ${activeSection === 'Ditto' ? 'active' : ''}`} onClick={() => setActiveSection('Ditto')}>🦷 Ditto 랜딩</button>
              <button className={`sidebar-nav-item ${activeSection === 'TossImpact' ? 'active' : ''}`} onClick={() => setActiveSection('TossImpact')}>🚀 토스 임팩트 랜딩</button>
              <button className={`sidebar-nav-item ${activeSection === 'Settings' ? 'active' : ''}`} onClick={() => setActiveSection('Settings')}>⚙️ 설정 화면</button>
              <button className={`sidebar-nav-item ${activeSection === 'IoT' ? 'active' : ''}`} onClick={() => setActiveSection('IoT')}>📡 IoT 대시보드</button>
              <button className={`sidebar-nav-item ${activeSection === 'IkSan' ? 'active' : ''}`} onClick={() => setActiveSection('IkSan')}>🏢 IK-SAN PARK</button>
            </div>

            <div className="sidebar-group">
              <div className="sidebar-group-label">OVERLAYS</div>
              <button className={`sidebar-nav-item ${activeSection === 'Modal' ? 'active' : ''}`} onClick={() => setActiveSection('Modal')}>Modal</button>
              <button className={`sidebar-nav-item ${activeSection === 'Dialog' ? 'active' : ''}`} onClick={() => setActiveSection('Dialog')}>Dialog</button>
              <button className={`sidebar-nav-item ${activeSection === 'Toast' ? 'active' : ''}`} onClick={() => setActiveSection('Toast')}>Toast</button>
              <button className={`sidebar-nav-item ${activeSection === 'BottomSheet' ? 'active' : ''}`} onClick={() => setActiveSection('BottomSheet')}>Bottom Sheet</button>
              <button className={`sidebar-nav-item ${activeSection === 'BottomInfo' ? 'active' : ''}`} onClick={() => setActiveSection('BottomInfo')}>Bottom Info</button>
              <button className={`sidebar-nav-item ${activeSection === 'BottomCTA' ? 'active' : ''}`} onClick={() => setActiveSection('BottomCTA')}>Bottom CTA</button>
            </div>
          </nav>
        </aside>
        <main className="app-main">

          {activeSection === 'Colors' && <ColorsSection />}
          {activeSection === 'Typography' && <TypographySection />}
          {activeSection === 'Top' && <TopSection />}
          {activeSection === 'Button' && <ButtonSection />}
          {activeSection === 'Badge' && <BadgeSection />}
          {activeSection === 'Checkbox' && <CheckboxSection />}
          {activeSection === 'Switch' && <SwitchSection />}
          {activeSection === 'SegmentedControl' && <SegmentedControlSection />}
          {activeSection === 'Tab' && <TabSection />}
          {activeSection === 'Rating' && <RatingSection />}
          {activeSection === 'ProgressBar' && <ProgressBarSection />}
          {activeSection === 'ProgressStepper' && <ProgressStepperSection />}
          {activeSection === 'Slider' && <SliderSection />}
          {activeSection === 'NumberStepper' && <NumberStepperSection />}
          {activeSection === 'Loader' && <LoaderSection />}
          {activeSection === 'Skeleton' && <SkeletonSection />}
          {activeSection === 'IconButton' && <IconButtonSection />}
          {activeSection === 'Tooltip' && <TooltipSection />}
          {activeSection === 'TextButton' && <TextButtonSection />}
          {activeSection === 'Menu' && <MenuSection />}
          {activeSection === 'SearchField' && <SearchFieldSection />}
          {activeSection === 'TextField' && <TextFieldSection />}
          {activeSection === 'SplitTextField' && <SplitTextFieldSection />}
          {activeSection === 'List' && <ListSection />}
          {activeSection === 'Modal' && <ModalSection />}
          {activeSection === 'Dialog' && <DialogSection />}
          {activeSection === 'Toast' && <ToastSection toastPosition={toastPosition} onToastPositionChange={onToastPositionChange} />}
          {activeSection === 'BottomSheet' && <BottomSheetSection />}
          {activeSection === 'BottomInfo' && <BottomInfoSection />}
          {activeSection === 'BottomCTA' && <BottomCTASection />}
          {activeSection === 'DentalLab' && <DentalLabScreen />}
          {activeSection === 'AllRequests' && <AllRequestsScreen />}
          {activeSection === 'Ditto' && <DittoLanding />}
          {activeSection === 'TossImpact' && <TossImpactLanding />}
          {activeSection === 'Settings' && <SettingsScreen />}
          {activeSection === 'IoT' && <IotDashboardScreen />}
          {activeSection === 'IkSan' && <IkSanParkScreen />}

        </main>
      </div>
    </div>
  );
}

// ---- Root App wrapped with ToastProvider ----
function App() {
  const [toastPosition, setToastPosition] = useState<ToastPosition>('bottom-center');
  return (
    <ToastProvider position={toastPosition}>
      <AppContent toastPosition={toastPosition} onToastPositionChange={setToastPosition} />
    </ToastProvider>
  );
}

export default App;
