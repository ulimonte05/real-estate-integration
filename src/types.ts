import { z } from 'zod';

// Lead Schema
export const LeadSchema = z.object({
  name: z.string(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  message: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

export type Lead = z.infer<typeof LeadSchema>;

// Integration Result
export type IntegrationStatus = 'pending' | 'success' | 'error';

export interface IntegrationResult {
  provider: string;
  status: IntegrationStatus;
  message: string;
  payload?: Record<string, unknown>;
}

// CRM Configuration Types
export interface TokkoConfig {
  api_key: string;
  base_url: string;
  metadata?: Record<string, unknown>;
}

export interface KitepropConfig {
  user: string;
  password: string;
  base_url: string;
  metadata?: Record<string, unknown>;
}

export interface XintelConfig {
  api_key: string;
  company: string;
  base_url: string;
  metadata?: Record<string, unknown>;
}

// Request Types
export interface TokkoLeadRequest {
  api_key: string;
  base_url: string;
  lead: Lead;
  metadata?: Record<string, unknown>;
}

export interface KitepropLeadRequest {
  user: string;
  password: string;
  base_url: string;
  lead: Lead;
  metadata?: Record<string, unknown>;
}

export interface XintelLeadRequest {
  api_key: string;
  company: string;
  base_url: string;
  lead: Lead;
  metadata?: Record<string, unknown>;
}

// Response Type
export interface CRMResponse {
  provider: string;
  status: IntegrationStatus;
  message: string;
  payload?: Record<string, unknown>;
}

