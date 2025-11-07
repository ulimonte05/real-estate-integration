import type { KitepropConfig, Lead, IntegrationResult } from '../types.js';

export class KitepropService {
  async sendLead(lead: Lead, config: KitepropConfig): Promise<IntegrationResult> {
    return {
      provider: 'kiteprop',
      status: 'pending',
      message:
        'KiteProp integration stub. Share the API contract to complete the call implementation.',
      payload: {
        lead,
        config,
      },
    };
  }
}

