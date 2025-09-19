// Original source path: src/components/stage/Toolbox/types.ts
export interface SubTool {
  id: string;
  icon: string;
  label: string;
}

export interface Tool {
  id: string;
  icon: string;
  label: string;
  dropdown?: SubTool[];
  isBottom?: boolean;
}