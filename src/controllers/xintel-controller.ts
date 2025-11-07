import type { XintelConfig, XintelLeadRequest, CRMResponse } from '../types.js';
import { XintelService } from '../services/xintel-service.js';

export class XintelCRMController {
  private service: XintelService;

  constructor(service?: XintelService) {
    this.service = service ?? new XintelService();
  }

  async handle(payload: XintelLeadRequest): Promise<CRMResponse> {
    const config: XintelConfig = {
      api_key: payload.api_key,
      company: payload.company,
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

