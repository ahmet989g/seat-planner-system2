// Original source path: src/components/stage/Properties/types.ts
export interface BaseProperties {
  id: string;
}

export interface SeatGroupProperties extends BaseProperties {
  categories: string[];
  curve: number;
  seatSpacing: number;
  sectionLabel: string;
  displayedSectionLabel: string;
  rowLabel: string;
  rowLabelPosition: string;
  seatLabeling: string;
  startAt: number;
  direction: boolean;
  seatDisplayType: 'Seat' | 'Chair' | 'Stool' | 'Bench';
}

export interface AreaProperties extends BaseProperties {
  shape: 'rectangular' | 'elliptic';
  width: number;
  height: number;
  rotation: number;
  cornerRadius: number;
  categories: string[];
  label: string;
  displayedLabel: string;
  isLabelVisible: boolean;
  fontSize: number;
  labelPositionX: number;
  labelPositionY: number;
  capacityType: 'General Admission' | 'Reserved Seating';
  capacity: number;
}

export interface TextProperties extends BaseProperties {
  text: string;
  fontSize: number;
  fontColor: string;
  fontWeight: 'normal' | 'bold';
  fontStyle: 'normal' | 'italic';
  letterSpacing: number;
  rotation: number;
}