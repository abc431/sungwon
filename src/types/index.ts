// Database model types (extended from Prisma)
export interface Menu {
  id: number;
  label: string;
  href: string;
  sortOrder: number;
}

export interface Feature {
  id: number;
  icon: string | null;
  title: string;
  description: string | null;
  color: string | null;
  sortOrder: number;
}

export interface Product {
  id: number;
  icon: string | null;
  title: string;
  description: string | null;
  color: string | null;
  sortOrder: number;
}

export interface Notice {
  id: number;
  type: string | null;
  title: string;
  content: string | null;
  color: string | null;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface News {
  id: number;
  type: string | null;
  title: string;
  content: string | null;
  color: string | null;
  date: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface InsulationType {
  id: number;
  name: string;
  slug: string | null;
  description: string | null;
  isSeoEnabled: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  seoKeywords: string | null;
  pageTitle: string | null;
  pageDescription: string | null;
}

export interface Quote {
  id: number;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  insulationTypeId: number | null;
  insulationType?: InsulationType | null;
  thickness: string | null;
  width: string | null;
  height: string | null;
  filePath: string | null;
  comment: string | null;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Quote form input
export interface QuoteFormInput {
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  insulationTypeId?: number;
  thickness?: string;
  width?: string;
  height?: string;
  comment?: string;
  honeypot?: string; // Bot trap
}
