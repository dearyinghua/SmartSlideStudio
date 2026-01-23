import React from 'react';
import { Type, List, Code } from 'lucide-react';
import { Button } from '@/renderer/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/renderer/components/ui/tooltip';

export type ComponentType = 'richtext' | 'textlist' | 'code';

interface ComponentLibrarySidebarProps {
  onInsertComponent: (type: ComponentType) => void;
}

function ComponentLibrarySidebar({
  onInsertComponent,
}: ComponentLibrarySidebarProps) {
  const components = [
    {
      type: 'richtext' as ComponentType,
      name: '富文本组件',
      description: '插入可编辑的富文本内容',
      icon: Type,
    },
    {
      type: 'textlist' as ComponentType,
      name: '文本列表组件',
      description: '插入可编辑的文本列表',
      icon: List,
    },
    {
      type: 'code' as ComponentType,
      name: '代码组件',
      description: '插入可编辑的代码块',
      icon: Code,
    },
  ];

  return (
    <div className="w-64 border-l border-border bg-muted/30 p-4">
      <h3 className="text-sm font-semibold text-foreground mb-4">组件库</h3>
      <div className="space-y-2">
        {components.map((component) => {
          const Icon = component.icon;
          return (
            <TooltipProvider key={component.type}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start h-auto py-3 px-3"
                    onClick={() => onInsertComponent(component.type)}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-5 w-5 text-muted-foreground" />
                      <div className="text-left">
                        <div className="text-sm font-medium">{component.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {component.description}
                        </div>
                      </div>
                    </div>
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>点击插入{component.name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        })}
      </div>
    </div>
  );
}

export default ComponentLibrarySidebar;
