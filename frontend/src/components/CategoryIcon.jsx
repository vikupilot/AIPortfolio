import React from 'react';
import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Layout,
  Network,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  code: Code2,
  server: Server,
  layout: Layout,
  network: Network,
  cloud: Cloud,
  database: Database,
  sparkles: Sparkles,
  wrench: Wrench,
  layers: Layers,
  cpu: Cpu,
};

const CategoryIcon = ({ name, className = 'w-5 h-5' }) => {
  const Icon = ICON_MAP[(name || '').toLowerCase()] || Code2;
  return <Icon className={className} aria-hidden="true" />;
};

export default CategoryIcon;
