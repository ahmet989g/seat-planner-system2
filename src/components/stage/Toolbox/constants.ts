// Original source path: src/components/stage/Toolbox/constants.ts
import { Tool } from "./types";

export const TOOLS: Tool[] = [
  { 
    id: "selectTool", 
    icon: "icon-select-cursor", 
    label: "Select tool" 
  },
  { 
    id: "selectSeats", 
    icon: "icon-select-seats", 
    label: "Select seats tool" 
  },
  {
    id: "rowTools",
    icon: "icon-row-single",
    label: "Row Tools",
    dropdown: [
      { id: "rowTool", icon: "icon-row-single", label: "Row Tool" },
      { id: "rowWithSegments", icon: "icon-row-segmented", label: "Row with segments tool" },
      { id: "multipleRows", icon: "icon-row-multiple", label: "Multiple rows tool" },
    ],
  },
  {
    id: "tableTool",
    icon: "icon-table-round",
    label: "Table Tools",
    dropdown: [
      { id: "roundTable", icon: "icon-table-round", label: "Round Table tool" },
      { id: "rectangularTable", icon: "icon-table-rectangle", label: "Rectangular Table tool" },
    ],
  },
  {
    id: "areaTools",
    icon: "icon-ga-rectangle",
    label: "Area Tools",
    dropdown: [
      { id: "rectangularArea", icon: "icon-ga-rectangle", label: "Rectangular Area tool" },
      { id: "ellipticArea", icon: "icon-ga-ellipse", label: "Elliptic Area tool" },
      { id: "polygonalArea", icon: "icon-ga-polygon", label: "Polygonal Area tool" },
    ],
  },
  {
    id: "shapeTools",
    icon: "icon-shape-rectangle",
    label: "Shape Tools",
    dropdown: [
      { id: "rectangle", icon: "icon-shape-rectangle", label: "Rectangle tool" },
      { id: "ellipse", icon: "icon-shape-ellipse", label: "Ellipse tool" },
      { id: "polygon", icon: "icon-shape-polygon", label: "Polygon tool" },
    ],
  },
  { 
    id: "line", 
    icon: "icon-line", 
    label: "Line tool" 
  },
  { 
    id: "textTool", 
    icon: "icon-text", 
    label: "Text Tool" 
  },
  { 
    id: "image", 
    icon: "icon-image", 
    label: "Image tool" 
  },
  { 
    id: "icons", 
    icon: "icon-restrooms-unisex", 
    label: "Icons Tool" 
  },
  { 
    id: "handTool", 
    icon: "icon-hand", 
    label: "Hand Tool",
    isBottom: true
  }
];