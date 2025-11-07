import type { TokkoConfig, Lead, IntegrationResult } from '../types.js';

export class TokkoService {
  async sendLead(lead: Lead, config: TokkoConfig): Promise<IntegrationResult> {
    try {
      const body = config.metadata?.body || {};
      
      const response = await fetch(config.base_url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error');
        return {
          provider: 'tokko',
          status: 'error',
          message: `HTTP ${response.status}: ${errorText}`,
          payload: {
            lead,
            config,
          },
        };
      }

      const responseData = await response.json().catch(() => null);

      return {
        provider: 'tokko',
        status: 'success',
        message: 'Lead sent successfully to Tokko',
        payload: {
          lead,
          response: responseData,
        },
      };
    } catch (error) {
      return {
        provider: 'tokko',
        status: 'error',
        message: error instanceof Error ? error.message : 'Unknown error occurred',
        payload: {
          lead,
          config,
        },
      };
    }
  }
}

