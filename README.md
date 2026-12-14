# n8n-nodes-bloomyearth

Official [n8n](https://n8n.io) node for [Bloomy Earth](https://bloomy.earth).

Plant trees, contribute to verified climate projects, follow your tree credit
balance and publish impact updates straight from your n8n workflows.

[n8n](https://n8n.io) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/)
workflow automation platform.

## Installation

### As a community node

Only an owner or admin of the n8n instance can install community nodes.

1. Open **Settings → Community Nodes**.
2. Select **Install**.
3. Enter `n8n-nodes-bloomyearth` and confirm.

The node is then available as **Bloomy Earth** in the nodes panel.

Verified community nodes, including this one, can be discovered and installed
directly from the nodes panel of n8n Cloud and self-hosted instances.

### Requirements

- n8n 2.46.1 or later
- A Bloomy Earth account with API access

## Credentials

The node authenticates with **HTTP Basic Auth**, using your Bloomy Earth
platform username and an **application password** (not your account password):

1. Sign in to Bloomy Earth and open the
   [Integration API](https://www.bloomy.earth/dashboard/#bloomy-integration-api)
   section of your dashboard.
2. Generate an application password.
3. In n8n, create a **Bloomy Earth API** credential with:
   - **Username**: your Bloomy Earth platform username
   - **Application Password**: the password generated in step 2

The organization is derived from the credentials, so you never have to enter an
organization ID. Every call is scoped to the organization behind the
authenticated user.

## Operations

### Tree

| Operation | Description |
| --- | --- |
| **Plant Trees** | Plant trees and generate a planting certificate. Use **Plant Type** to either plant a tree for yourself or gift a tree. |
| **Contribute a VCU** | Contribute 1 VCS-certified VCU — one tonne of CO₂e reduced or removed — and plant 20 trees with one of the Bloomy Earth planting partners. |

**Plant Type** has two options:

- **Plant a Tree** — the trees and the certificate belong to your organization.
- **Gift a Tree** — enter the recipient name, email and an optional message. The
  certificate is sent to the recipient.

Optional planting fields:

- **Project ID** — target a specific reforestation project. If omitted or
  invalid, Bloomy Earth selects a compatible project automatically.
- **Send Certificate Email** — whether Bloomy Earth emails the certificate
  (default `true`).

### Certificate

| Operation | Description |
| --- | --- |
| **Get** | Retrieve one certificate by ID. |
| **Get Many** | List the certificates of your organization, with pagination (Return All / Limit) and a summary or detail view. |

### Credit

| Operation | Description |
| --- | --- |
| **Get Balance** | Retrieve the tree credit balance of your organization. |

### Activity

| Operation | Description |
| --- | --- |
| **Create** | Post an activity to the Bloomy Earth community, as plain text or HTML. |

Activities are rate limited by Bloomy Earth to one post per minute and 20 posts
per rolling 24 hours per organization.

## Example workflow

Plant 10 trees and log the certificate:

1. Add a **Schedule Trigger** node.
2. Add a **Bloomy Earth** node, select **Tree → Plant Trees**.
3. Set **Number of Trees** to `10`.
4. Optionally add a **Project ID** under **Additional Fields**.
5. Connect a **Slack** node and send
   `Certificate: {{ $json.certificateLink }}`.

The node returns the API response, for example:

```json
{
  "success": true,
  "certificateId": 72367198438,
  "certificateLink": "https://www.bloomy.earth/certificate/72367198438/",
  "treesPlanted": 10,
  "creditsUsed": 10,
  "creditBalance": 140,
  "projectInfo": {
    "name": "Lake Victoria Agroforestry Project in Kenya",
    "country": "Kenya",
    "carbonOffsetKg": 500,
    "reforestedAreaHa": 0.01
  },
  "isVcsCertified": false
}
```

## Use with AI Agents

The node can be used as a tool by n8n AI Agents. Add an **AI Agent** node with a
chat model, then attach **Bloomy Earth** as a tool and let the agent plant trees,
check credits or list certificates on request.

Bloomy Earth is also available as a Model Context Protocol server at
`https://mcp.bloomy.earth` for AI clients outside n8n.

## Compatibility

- Built for n8n 2.46.1 and later, including n8n 3.x.
- Node.js 20 or later.

## Resources

- [Bloomy Earth API documentation](https://roadmap.bloomy.earth/t/knowledge-base/api-doc)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Bloomy Earth](https://bloomy.earth)

## Version history

See [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)
