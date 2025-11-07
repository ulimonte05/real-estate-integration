# real-estate-integrations

Real estate integrations library for CRM systems (Tokko, KiteProp, Xintel).

## Installation

Using yalc (for local development):

```bash
# In this directory
npm install
npm run build

# Link with yalc
yalc publish

# In your project
yalc add real-estate-integrations
```

## Usage

### Basic Usage

```typescript
import { sendTokkoLead, sendKitepropLead, sendXintelLead } from '@ulimonte05/real-estate-integrations';

// Tokko
const tokkoResponse = await sendTokkoLead({
  api_key: 'your-api-key',
  base_url: 'https://api.tokko.com',
  lead: {
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    message: 'Interested in property',
  },
});

// KiteProp
const kitepropResponse = await sendKitepropLead({
  user: 'username',
  password: 'password',
  base_url: 'https://api.kiteprop.com',
  lead: {
    name: 'Jane Doe',
    email: 'jane@example.com',
    phone: '+1234567891',
  },
});

// Xintel
const xintelResponse = await sendXintelLead({
  api_key: 'your-api-key',
  company: 'company-name',
  base_url: 'https://api.xintel.com',
  lead: {
    name: 'Bob Smith',
    email: 'bob@example.com',
    phone: '+1234567892',
  },
});
```

### Advanced Usage (Custom Services)

```typescript
import {
  TokkoCRMController,
  TokkoService,
  type TokkoLeadRequest,
  type Lead,
  type TokkoConfig,
  type IntegrationResult,
} from '@ulimonte05/real-estate-integrations';

// Use custom service
class CustomTokkoService extends TokkoService {
  async sendLead(lead: Lead, config: TokkoConfig): Promise<IntegrationResult> {
    // Your custom implementation
    return {
      provider: 'tokko',
      status: 'success',
      message: 'Lead sent successfully',
    };
  }
}

const controller = new TokkoCRMController(new CustomTokkoService());
const response = await controller.handle({
  api_key: 'your-api-key',
  base_url: 'https://api.tokko.com',
  lead: { name: 'John Doe', email: 'john@example.com' },
});
```

## API Reference

### Types

- `Lead` - Lead information structure
- `IntegrationResult` - Result of an integration call
- `CRMResponse` - Response from CRM controllers
- `TokkoConfig`, `KitepropConfig`, `XintelConfig` - Configuration types

### Functions

- `sendTokkoLead(payload: TokkoLeadRequest): Promise<CRMResponse>`
- `sendKitepropLead(payload: KitepropLeadRequest): Promise<CRMResponse>`
- `sendXintelLead(payload: XintelLeadRequest): Promise<CRMResponse>`

### Classes

- `TokkoService` - Service for Tokko integration
- `KitepropService` - Service for KiteProp integration
- `XintelService` - Service for Xintel integration
- `TokkoCRMController` - Controller for Tokko
- `KitepropCRMController` - Controller for KiteProp
- `XintelCRMController` - Controller for Xintel

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Watch mode
npm run dev
```

