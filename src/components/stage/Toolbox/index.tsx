// Original source path: src/components/stage/Toolbox/index.tsx
import { TOOLS } from './constants';
import { ToolItem } from './ToolItem';

export function Toolbox() {
  const mainTools = TOOLS.filter(tool => !tool.isBottom);
  const bottomTools = TOOLS.filter(tool => tool.isBottom);

  return (
    <div className="flex flex-col justify-between w-16 bg-gray-100 border-r border-gray-200 p-2">
      <div className="space-y-2">
        {mainTools.map((tool) => (
          <ToolItem key={tool.id} tool={tool} />
        ))}
      </div>

      <div className="space-y-2">
        {bottomTools.map((tool) => (
          <ToolItem key={tool.id} tool={tool} />
        ))}
      </div>
    </div>
  );
}