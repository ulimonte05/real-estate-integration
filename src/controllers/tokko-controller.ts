import type { TokkoConfig, TokkoLeadRequest, CRMResponse } from '../types.js';
import { TokkoService } from '../services/tokko-service.js';

export class TokkoCRMController {
  private service: TokkoService;

  constructor(service?: TokkoService) {
    this.service = service ?? new TokkoService();
  }

  async handle(payload: TokkoLeadRequest): Promise<CRMResponse> {
    const config: TokkoConfig = {
      api_key: payload.api_key,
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

