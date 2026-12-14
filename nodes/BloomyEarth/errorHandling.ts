import {
	NodeApiError,
	type IDataObject,
	type IExecuteSingleFunctions,
	type INodeExecutionData,
	type IN8nHttpFullResponse,
	type JsonObject,
} from 'n8n-workflow';

/**
 * Bloomy Earth signals business failures with codes that n8n's generic HTTP messages
 * describe poorly: an empty credit balance comes back as 403, which n8n would report as
 * "perhaps check your credentials?". Requests therefore ignore HTTP status errors (401
 * excepted, so real authentication failures keep n8n's native handling) and this handler
 * turns the API's `error` code into a message that says what happened and what to do next.
 */
const guidance: Record<string, { message: string; description: string }> = {
	insufficient_credits: {
		message: 'Not enough tree credits',
		description:
			'Your organization does not have enough tree credits for this operation. Check the balance with Credit → Get Balance, then top up in your Bloomy Earth dashboard.',
	},
	unauthorized: {
		message: 'Bloomy Earth rejected the credentials',
		description:
			"Check the username and application password in the 'Bloomy Earth API' credential. The application password is generated in the Integration API section of your dashboard.",
	},
	forbidden: {
		message: 'Bloomy Earth rejected the credentials',
		description:
			"Check the username and application password in the 'Bloomy Earth API' credential. The application password is generated in the Integration API section of your dashboard.",
	},
	unauthorized_plan: {
		message: 'Your plan does not include API access',
		description: 'Upgrade your Bloomy Earth membership to a plan that allows API access.',
	},
	rate_limited: {
		message: 'Too many activities posted',
		description:
			'Bloomy Earth allows one activity per minute and 20 per rolling 24 hours. Space out the requests, for example with the batching settings under Options.',
	},
	in_progress: {
		message: 'An identical request is already being processed',
		description:
			'Bloomy Earth is still processing a previous identical request. Wait a moment before sending it again, or change the number of trees.',
	},
	payload_too_large: {
		message: 'The activity is too long',
		description:
			"Shorten the 'Title' to 120 characters and the 'Content' to 3000 plain-text characters.",
	},
	not_found: {
		message: 'Certificate not found',
		description:
			"The certificate ID does not exist in your organization. Pick a certificate from the list, or check the ID with Certificate → Get Many.",
	},
	project_not_found: {
		message: 'Reforestation project unavailable',
		description:
			"Leave 'Project ID' empty to let Bloomy Earth select a compatible project, or use a project ID from your dashboard.",
	},
	invalid_request: {
		message: 'Bloomy Earth rejected the parameters',
		description: 'Review the parameters of this operation against the Bloomy Earth API documentation.',
	},
	server_error: {
		message: 'Bloomy Earth could not complete the request',
		description: 'The service reported an internal error. Try again in a few moments.',
	},
};

export async function handleApiError(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) {
		return items;
	}

	const body = (response.body ?? {}) as IDataObject;
	const code = typeof body.error === 'string' ? body.error : '';
	const known = guidance[code];

	const message =
		known?.message ??
		(typeof body.message === 'string' ? body.message : `Bloomy Earth returned ${response.statusCode}`);

	let description = known?.description ?? 'Review the parameters and try again.';
	if (code === 'rate_limited' && typeof body.retryAfter === 'number') {
		description = `Wait ${body.retryAfter} seconds before posting again. ${description}`;
	}

	const error = new NodeApiError(this.getNode(), body as JsonObject, {
		message,
		description,
		httpCode: String(response.statusCode),
	});

	// A community node can resolve its own copy of n8n-workflow, so n8n may not recognise
	// this class and re-wraps it. Carrying the response in the shape n8n reads from HTTP
	// failures keeps the status code and the raw API body in the error details either way.
	// n8n treats `response.data.message` as the description, so the raw API message is kept
	// under another key to preserve the guidance above.
	const { message: apiMessage, ...apiError } = body;

	Object.assign(error, {
		isAxiosError: true,
		response: { status: response.statusCode, data: { ...apiError, apiMessage } },
	});

	throw error;
}
