import React, { useState } from 'react';
import { GlassTabs } from '../liquid-glass/glass-tabs';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  count?: number;
  badge?: string;
  content?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTabId?: string;
  onChange?: (id: string) => void;
  variant?: 'pills' | 'underline' | 'segmented';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTabId: externalActiveId,
  onChange,
  variant = 'pills',
  className = '',
}) => {
  const [internalActiveId, setInternalActiveId] = useState(tabs[0]?.id || '');
  const isControlled = externalActiveId !== undefined;
  const currentActiveId = isControlled ? externalActiveId : internalActiveId;

  const handleSelect = (id: string) => {
    if (!isControlled) setInternalActiveId(id);
    onChange?.(id);
  };

  const activeTabObj = tabs.find((t) => t.id === currentActiveId);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Liquid Glass segmented tabs: the selection travels as a lens. */}
      <div className="overflow-x-auto no-scrollbar">
        <GlassTabs
          aria-label="بخش‌ها"
          value={currentActiveId || null}
          onValueChange={handleSelect}
          size={variant === 'underline' ? 'md' : 'sm'}
          highlightClassName="bg-cyan-500"
          options={tabs.map((tab) => {
            const Icon = tab.icon;
            return {
              value: tab.id,
              icon: Icon ? <Icon className="w-3.5 h-3.5" /> : undefined,
              label: (
                <span className="flex items-center gap-1.5">
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className="px-1.5 py-0.2 text-[10px] rounded-full bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 font-mono">
                      {tab.count}
                    </span>
                  )}
                  {tab.badge && <span className="text-[10px]">{tab.badge}</span>}
                </span>
              ),
            };
          })}
        />
      </div>

      {activeTabObj?.content && (
        <div className="pt-2 animate-fadeIn">
          {activeTabObj.content}
        </div>
      )}
    </div>
  );
};
