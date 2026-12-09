import React from 'react';
import { BriefBuilder } from '../components/BriefAndFooter';

interface ContactPageProps {
  selectedDivisions: string[];
  onToggleDivision: (divisionId: string) => void;
  horizon: string;
  onChangeHorizon: (horizon: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  selectedDivisions,
  onToggleDivision,
  horizon,
  onChangeHorizon,
}) => {
  return (
    <div className="pt-12 bg-white">
      <BriefBuilder
        selectedDivisions={selectedDivisions}
        onToggleDivision={onToggleDivision}
        horizon={horizon}
        onChangeHorizon={onChangeHorizon}
      />
    </div>
  );
};
