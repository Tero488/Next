
export interface Case {
  id: string;
  title: string;
  category: string;
  type?: 'idealyou' | 'spacemagic'; // 享你所想(空间案例) 或 百变空间(户型案例)
  image: string;
  position?: string; // 封面焦点位置，如 "50% 30%"，用于 object-position 构图
  description: string;
  gallery?: string[];
  galleryPositions?: string[]; // 图集每张图的焦点，与 gallery 一一对应
  isPlaceholder?: boolean; // 标记是否为占位符
}

export interface Product {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  gallery?: string[];
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
  position?: string; // 封面焦点位置，如 "50% 30%"，用于 object-position 构图
}

export interface Stat {
  id: number;
  label: string;
  value: string;
}

export interface DesignerSection {
  title: string;
  items: string[];
  variant?: 'paragraph' | 'list';
}

export interface Designer {
  id: string;
  name: string;
  role: string;
  image: string;
  bio?: string;
  sections?: DesignerSection[];
}

export interface JobPosition {
  id: string;
  title: string;
  requirements: string[];
}
