// Original source path: src/components/stage/Canvas/index.tsx
'use client';

import { useRef } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { useCanvas } from '@/hooks/useCanvas';
import { CanvasContent } from './CanvasContent';
import { ZoomControls } from './ZoomControls';
import { GridBackground } from './GridBackground';
import { useKeyboard } from '@/hooks/useKeyboard';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Canvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const selectedTool = useSelector((state: RootState) => state.tool.selectedTool);
  const objects = useSelector((state: RootState) => state.stage.objects);

  const {
    scale,
    setScale,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleClick,
    handleCancel,
    previewSeats,
    guideLines,
    dragOffset,
    isDragging,
    startPoint
  } = useCanvas({ containerRef, svgRef });

  useKeyboard({
    selectedTool: 'selectedTool',
    onDuplicate: () => { },
    onCopy: () => { },
    onPaste: () => { },
    onDelete: () => { },
    onSave: () => { },
    onCancel: handleCancel
  });

  // selectTool seçiliyken preview'ı gösterme
  const showPreview = selectedTool === 'rowTool';
  const showGuideLines = selectedTool === 'rowTool' || (selectedTool === 'selectTool' && isDragging);

  return (
    <div className="relative h-full flex-1">
      {/* Export JSON butonu */}
      <Button
        onClick={() => console.log(JSON.stringify(objects, null, 2))}
        className="absolute top-4 right-4 z-10"
        size="sm"
      >
        <Download className="h-4 w-4 mr-2" />
        Export JSON
      </Button>
      <div
        ref={containerRef}
        className="w-full h-full overflow-hidden bg-white"
        style={{
          cursor: selectedTool === 'handTool' ? 'grab' : 'default'
        }}
      >
        <GridBackground scale={scale} />

        <CanvasContent
          svgRef={svgRef}
          scale={scale}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onClick={handleClick}
          previewSeats={showPreview ? previewSeats : []}
          guideLines={showGuideLines ? guideLines : { centerLine: null, verticalLines: [] }}
          dragOffset={dragOffset}
          isDragging={isDragging}
          startPoint={startPoint}
          selectedTool={selectedTool}
        />
      </div>

      <ZoomControls
        scale={scale}
        onZoomIn={() => setScale(prev => Math.min(prev + 0.1, 2))}
        onZoomOut={() => setScale(prev => Math.max(prev - 0.1, 0.1))}
      />
    </div>
  );
}