// Original source path: /src/store/slices/stageSlice.ts
import { Point } from '@/types/stage';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

export interface BaseSvgObject {
  id: string;
  type: string;
}

export interface SeatGroupObject extends BaseSvgObject {
  type: 'seatGroup';
  properties: {
    seats: { x: number; y: number; label?: string }[];
    categories?: string[];
    curve?: number;
    seatSpacing?: number;
    sectionLabel?: string;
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
    radius: number;
    seats: {
      count: number;
      positions: Array<{
        x: number;
        y: number;
        label?: string;
      }>;
    };
    color: string;
    categories?: string[];
    label?: string;
  };
}

export type SvgObject = SeatGroupObject | AreaObject | TextObject | TableObject;

interface StageState {
  objects: SvgObject[];
  selectedObjectIds: string[];
  lastAddedObject: { id: string; type: string } | null;
  startPoint: Point | null;
}

const initialState: StageState = {
  objects: [],
  selectedObjectIds: [],
  lastAddedObject: null,
  startPoint: null
};

const stageSlice = createSlice({
  name: 'stage',
  initialState,
  reducers: {
    addObject: (state, action: PayloadAction<Omit<SvgObject, 'id'>>) => {
      const newObject = { ...action.payload, id: uuidv4() } as SvgObject;
      state.objects.push(newObject);
      state.lastAddedObject = { id: newObject.id, type: newObject.type };
    },

    updateObject: (state, action: PayloadAction<SvgObject>) => {
      const index = state.objects.findIndex(obj => obj.id === action.payload.id);
      if (index !== -1) {
        state.objects[index] = action.payload;
      }
    },

    deleteObject: (state, action: PayloadAction<string>) => {
      state.objects = state.objects.filter(obj => obj.id !== action.payload);
      state.selectedObjectIds = state.selectedObjectIds.filter(id => id !== action.payload);
    },

    setSelectedObjects: (state, action: PayloadAction<string[]>) => {
      state.selectedObjectIds = action.payload;
    },

    moveObject: (state, action: PayloadAction<{ id: string; dx: number; dy: number }>) => {
      const object = state.objects.find(obj => obj.id === action.payload.id);
      if (!object) return;

      switch (object.type) {
        case 'seatGroup':
          object.properties.seats = object.properties.seats.map(seat => ({
            ...seat,
            x: seat.x + action.payload.dx,
            y: seat.y + action.payload.dy,
          }));
          break;

        case 'area':
        case 'text':
          (object.properties as any).x += action.payload.dx;
          (object.properties as any).y += action.payload.dy;
          break;
      }
    },

    resizeObject: (state, action: PayloadAction<{ 
      id: string; 
      newWidth?: number; 
      newHeight?: number;
      newX?: number;
      newY?: number;
      newSeats?: { x: number; y: number; label?: string }[];
    }>) => {
      const object = state.objects.find(obj => obj.id === action.payload.id);
      if (!object) return;

      switch (object.type) {
        case 'seatGroup':
          if (action.payload.newSeats) {
            object.properties.seats = action.payload.newSeats;
          }
          break;

        case 'area':
          if (action.payload.newWidth !== undefined) {
            object.properties.width = action.payload.newWidth;
          }
          if (action.payload.newHeight !== undefined) {
            object.properties.height = action.payload.newHeight;
          }
          if (action.payload.newX !== undefined) {
            object.properties.x = action.payload.newX;
          }
          if (action.payload.newY !== undefined) {
            object.properties.y = action.payload.newY;
          }
          break;
      }
    },

    rotateObject: (state, action: PayloadAction<{ id: string; angle: number }>) => {
      const object = state.objects.find(obj => obj.id === action.payload.id);
      if (!object) return;

      if (object.type === 'area') {
        object.properties.rotation = action.payload.angle;
      } else if (object.type === 'text') {
        object.properties.rotate = action.payload.angle;
      }
    },

    updateMultipleObjects: (state, action: PayloadAction<SvgObject[]>) => {
      state.objects = action.payload;
    },
    loadPlan: (state, action: PayloadAction<SvgObject[]>) => {
      state.objects = action.payload;
      state.selectedObjectIds = [];
      state.lastAddedObject = null;
      state.startPoint = null;
    },
  },
});

export const {
  addObject,
  updateObject,
  deleteObject,
  setSelectedObjects,
  moveObject,
  resizeObject,
  rotateObject,
  updateMultipleObjects,
  loadPlan,
} = stageSlice.actions;

export default stageSlice.reducer;