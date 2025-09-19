// Original source path: src/components/stage/Toolbox/ToolItem.tsx
"use client";
import { useState } from 'react';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import { Tool } from './types';
import { useToolSelection } from '@/hooks/useToolSelection';
import { setSelectedObjects } from '@/store/slices/stageSlice';
import { useDispatch } from 'react-redux';

interface ToolItemProps {
  tool: Tool;
}

export function ToolItem({ tool }: ToolItemProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { selectedTool, selectTool } = useToolSelection();
  const dispatch = useDispatch();

  const handleClick = (event: React.MouseEvent<HTMLElement>, toolId: string) => {
    dispatch(setSelectedObjects([]));
    if (tool.dropdown) {
      setAnchorEl(event.currentTarget);
    } else {
      selectTool(toolId);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSubToolSelect = (toolId: string) => {
    selectTool(toolId);
    handleClose();
  };

  const isSelected = selectedTool === tool.id ||
    (tool.dropdown?.some(subTool => subTool.id === selectedTool));

  return (
    <>
      <Tooltip title={tool.label} placement="right">
        <IconButton
          onClick={(e) => handleClick(e, tool.id)}
          size="large"
          color={isSelected ? "primary" : "default"}
        >
          <span className={`icon ${tool.icon}`}></span>
        </IconButton>
      </Tooltip>

      {tool.dropdown && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
        >
          {tool.dropdown.map((subTool) => (
            <MenuItem
              key={subTool.id}
              onClick={() => handleSubToolSelect(subTool.id)}
              className="p-1"
            >
              <Tooltip title={subTool.label} placement="right">
                <IconButton
                  size="medium"
                  color={selectedTool === subTool.id ? "primary" : "default"}
                >
                  <span className={`icon ${subTool.icon}`}></span>
                </IconButton>
              </Tooltip>
            </MenuItem>
          ))}
        </Menu>
      )}
    </>
  );
}