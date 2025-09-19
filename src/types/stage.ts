// Original source path: /src/types/stage.ts
export interface Point {
  x: number;
  y: number;
}

export interface SeatBase {
  x: number;
  y: number;
  label?: string;
}

export interface BaseSvgObject {
  id: string;
  type: string;
}

export interface SeatGroupObject extends BaseSvgObject {
  type: 'seatGroup';
  properties: {
    seats: SeatBase[];
    categories?: string[];
    curve?: number;
    seatSpacing?: number;
    sectionLabel?: string;
    displayedSectionLabel?: string;
    rowLabel?: string;
    rowLabelPosition?: string;
    seatLabeling?: string;
    startAt?: number;
    direction?: boolean;
    seatDisplayType?: 'Seat' | 'Chair' | 'Stool' | 'Bench';
  };
}

export interface AreaObject extends BaseSvgObject {
  type: 'area';
  properties: {
    shape: 'rectangular' | 'elliptic';
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    cornerRadius: number;
    backgroundColor: string;
    textColor: string;
    categories: string[];
    label: string;
    displayedLabel: string;
    isLabelVisible: boolean;
    fontSize: number;
    labelPositionX: number;
    labelPositionY: number;
    capacityType: 'General Admission' | 'Reserved Seating';
    capacity: number;
    hasCapacityLimits: boolean;
    categoryLimits: Array<{
      categoryId: string;
      limit: number;
    }>;
  };
}

export interface TextObject extends BaseSvgObject {
  type: 'text';
  properties: {
    text: string;
    x: number;
    y: number;
    fontSize: number;
    fontColor: string;
    fontWeight: 'normal' | 'bold';
    fontStyle: 'normal' | 'italic';
    rotate: number;
    letterSpacing: number;
  };
}

export interface TableObject extends BaseSvgObject {
  type: 'table';
  properties: {
    x: number;
    y: number;
    shape: 'round' | 'rectangular';
    chairs: number;
    openSpaces: number;
    autoRadius: boolean;
    radius: number;
    rotation: number;
    sectionLabel: string;
    label: string;
    displayedLabel: string;
    isLabelVisible: boolean;
    seatLabeling: 'sequential' | 'odd' | 'even';
    startAt: number;
    direction: boolean;
    displayedType: 'Seat' | 'Chair' | 'Stool';
    categories: string[];
    seats: Array<{
      x: number;
      y: number;
      label: string;
    }>;
  };
}

export type SvgObject = SeatGroupObject | AreaObject | TextObject | TableObject;

// Status bar için tip tanımlamaları
export interface ShortcutInfo {
  key: string;
  description: string;
}

export interface ToolStatusInfo {
  toolId: string;
  shortcuts: ShortcutInfo[];
  description?: string;
}

// Properties panel için tip tanımlamaları
export interface BaseProperties {
  id: string;
  type: string;
}

export interface CategoryType {
  id: string;
  name: string;
  color: string;
  isWheelchair?: boolean;
}

// Store için tip tanımlamaları
export interface StageState {
  objects: SvgObject[];
  selectedObjectIds: string[];
  lastAddedObject: { id: string; type: string } | null;
  preview: {
    seats?: Point[];
    area?: {
      x: number;
      y: number;
      width: number;
      height: number;
    };
  } | null;
}

export interface ToolState {
  selectedTool: string | null;
}

export interface ToolPropertiesState {
  categories: CategoryType[];
  rowSpacing: number;
  seatSpacing: number;
  selectedCategories: string[];
}

export interface SeatLabelingOption {
  id: number;
  label: string;
  value: string;
}

// Guide lines için yeni tip tanımlamaları
export interface GuideLine {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
}

export interface GuideLines {
  centerLine: GuideLine | null;
  verticalLines: GuideLine[];
}