import React from 'react';
import { motion } from 'motion/react';
import {
  Ear,
  Activity,
  Calculator,
  Stethoscope,
  Bookmark,
  Home,
  ClipboardList
} from 'lucide-react';
import { GlassTabBar } from '../liquid-glass/glass-tab-bar';

interface FloatingDockProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  savedCount: number;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({
  activeTab,
  setActiveTab,
  savedCount
}) => {
  const dockItems = [
    { id: 'home', label: 'خانه', icon: Home },
    { id: 'anatomy', label: 'گوش سه‌بعدی', icon: Ear },
    { id: 'simulator', label: 'آزمایشگاه', icon: Activity },
    { id: 'tools', label: 'ابزارها', icon: Calculator },
    { id: 'cases', label: 'موارد', icon: Stethoscope },
    { id: 'exams', label: 'آزمون‌ها', icon: ClipboardList },
    { id: 'saved', label: savedCount > 0 ? `ذخیره‌ها (${savedCount})` : 'ذخیره‌ها', icon: Bookmark },
  ];
  const known = dockItems.some((i) => i.id === activeTab);

  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40"
    >
      <GlassTabBar
        aria-label="بخش‌های اصلی"
        value={known ? activeTab : 'home'}
        onValueChange={setActiveTab}
        items={dockItems.map((item) => {
          const Icon = item.icon;
          return { value: item.id, label: item.label, icon: <Icon /> };
        })}
      />
    </motion.div>
  );
};
