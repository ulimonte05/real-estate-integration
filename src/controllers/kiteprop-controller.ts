import type { KitepropConfig, KitepropLeadRequest, CRMResponse } from '../types.js';
import { KitepropService } from '../services/kiteprop-service.js';

export class KitepropCRMController {
  private service: KitepropService;

  constructor(service?: KitepropService) {
    this.service = service ?? new KitepropService();
  }

  async handle(payload: KitepropLeadRequest): Promise<CRMResponse> {
    const config: KitepropConfig = {
      user: payload.user,
      password: payload.password,
      base_url: payload.base_url,
      metadata: payload.metadata,
    };

    const result = await this.service.sendLead(payload.lead, config);
    return {
      provider: result.provider,
      status: result.status,
      message: result.message,
      payload: result.payload,
    };
  }
}

