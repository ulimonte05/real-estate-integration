// Types
import type {
  TokkoLeadRequest,
  KitepropLeadRequest,
  XintelLeadRequest,
  CRMResponse,
} from './types.js';

export type {
  Lead,
  IntegrationResult,
  IntegrationStatus,
  TokkoConfig,
  KitepropConfig,
  XintelConfig,
  TokkoLeadRequest,
  KitepropLeadRequest,
  XintelLeadRequest,
  CRMResponse,
} from './types.js';

export { LeadSchema } from './types.js';

// Services
export { TokkoService } from './services/tokko-service.js';
export { KitepropService } from './services/kiteprop-service.js';
export { XintelService } from './services/xintel-service.js';

// Controllers
import { TokkoCRMController } from './controllers/tokko-controller.js';
import { KitepropCRMController } from './controllers/kiteprop-controller.js';
import { XintelCRMController } from './controllers/xintel-controller.js';

export { TokkoCRMController, KitepropCRMController, XintelCRMController };

// Convenience functions
export async function sendTokkoLead(
  payload: TokkoLeadRequest
): Promise<CRMResponse> {
  const controller = new TokkoCRMController();
  return controller.handle(payload);
}

export async function sendKitepropLead(
  payload: KitepropLeadRequest
): Promise<CRMResponse> {
  const controller = new KitepropCRMController();
  return controller.handle(payload);
}

export async function sendXintelLead(
  payload: XintelLeadRequest
): Promise<CRMResponse> {
  const controller = new XintelCRMController();
  return controller.handle(payload);
}

