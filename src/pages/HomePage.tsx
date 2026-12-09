import React from 'react';
import { HeroGrowthStage } from '../components/HeroGrowthStage';
import {
  EditorialSplitBand,
  ScrubbedManifestoBand,
  StorytellingAndDockBand,
  SunburstMarqueeBanner,
} from '../components/PalletSections';
import { CapabilitiesStage } from '../components/CapabilitiesStage';
import { IndustriesShowcase } from '../components/IndustriesShowcase';
import { ProcessSteps } from '../components/ProcessSteps';
import { EngagementModels } from '../components/EngagementModels';
import { BriefBuilder } from '../components/BriefAndFooter';
import type { EngagementModel, ServiceDivision } from '../data/catalogueData';
import type { AppRoute } from '../components/Navbar';

interface HomePageProps {
  introVisible?: boolean;
  activeDivisionId: string;
  onChangeDivision: (id: string) => void;
  onInspectScope: (division: ServiceDivision) => void;
  selectedBriefDivisions: string[];
  onToggleBriefDivision: (id: string) => void;
  onApplyModel: (model: EngagementModel) => void;
  briefHorizon: string;
  onChangeHorizon: (h: string) => void;
  onNavigate: (route: AppRoute, anchor?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  introVisible = false,
  activeDivisionId,
  onChangeDivision,
  onInspectScope,
  selectedBriefDivisions,
  onToggleBriefDivision,
  onApplyModel,
  briefHorizon,
  onChangeHorizon,
  onNavigate,
}) => {
  const handleSelectDivisionAndScroll = (divisionId: string) => {
    onChangeDivision(divisionId);
    onNavigate({ page: 'home' }, 'services-stage');
  };

  return (
    <div>
      <HeroGrowthStage
        introVisible={introVisible}
        onSelectDivision={handleSelectDivisionAndScroll}
        onStartProject={() => onNavigate({ page: 'home' }, 'brief-builder')}
      />

      {/* Previous Hero-follow band shifted downward directly below the GSAP Bento stage */}
      <EditorialSplitBand
        onNavigate={onNavigate}
        onSelectDivision={handleSelectDivisionAndScroll}
      />

      <ScrubbedManifestoBand />

      <CapabilitiesStage
        activeDivisionId={activeDivisionId}
        onChangeDivision={onChangeDivision}
        onInspectScope={onInspectScope}
        onViewAllDirectory={() => onNavigate({ page: 'services' })}
        selectedBriefDivisions={selectedBriefDivisions}
        onToggleBriefDivision={onToggleBriefDivision}
      />

      <StorytellingAndDockBand
        onNavigate={onNavigate}
        onSelectDivision={handleSelectDivisionAndScroll}
      />

      <IndustriesShowcase
        onSelectDivision={handleSelectDivisionAndScroll}
        onOpenWorkPage={() => onNavigate({ page: 'work' })}
      />

      <ProcessSteps />

      <EngagementModels onConfigureModel={onApplyModel} />

      <SunburstMarqueeBanner onSelectDivision={handleSelectDivisionAndScroll} />

      <BriefBuilder
        selectedDivisions={selectedBriefDivisions}
        onToggleDivision={onToggleBriefDivision}
        horizon={briefHorizon}
        onChangeHorizon={onChangeHorizon}
      />
    </div>
  );
};
