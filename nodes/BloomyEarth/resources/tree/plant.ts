import type {
	IDataObject,
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	INodeProperties,
} from 'n8n-workflow';

const showOnlyForTreePlant = {
	resource: ['tree'],
	operation: ['plant'],
};

const showOnlyForTreeGift = {
	...showOnlyForTreePlant,
	plantFor: ['gift'],
};

export const treePlantDescription: INodeProperties[] = [
	{
		displayName: 'Number of Trees',
		name: 'trees',
		type: 'number',
		displayOptions: {
			show: showOnlyForTreePlant,
		},
		typeOptions: {
			minValue: 1,
		},
		default: 1,
		required: true,
		routing: {
			send: {
				type: 'body',
				property: 'trees',
			},
		},
		description: 'How many trees to plant. Each tree costs one tree credit in the default projects.',
	},
	{
		displayName: 'Plant Type',
		name: 'plantFor',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForTreePlant,
		},
		options: [
			{
				name: 'Plant a Tree',
				value: 'organization',
				description: 'Plant trees for yourself: the trees and the certificate belong to your organization',
			},
			{
				name: 'Gift a Tree',
				value: 'gift',
				description: 'Offer the trees as a gift and send the certificate to someone else',
			},
		],
		default: 'organization',
		description: 'Whether to plant a tree for yourself or gift a tree to someone else',
	},
	{
		displayName: 'Recipient Name',
		name: 'giftRecipientName',
		type: 'string',
		displayOptions: {
			show: showOnlyForTreeGift,
		},
		default: '',
		required: true,
		description: 'Name of the person or organization receiving the gift, shown on the certificate',
	},
	{
		displayName: 'Recipient Email',
		name: 'giftRecipientEmail',
		type: 'string',
		displayOptions: {
			show: showOnlyForTreeGift,
		},
		default: '',
		required: true,
		placeholder: 'name@email.com',
		description: 'Email address the gift certificate is sent to',
	},
	{
		displayName: 'Gift Message',
		name: 'giftMessage',
		type: 'string',
		displayOptions: {
			show: showOnlyForTreeGift,
		},
		typeOptions: {
			rows: 3,
		},
		default: '',
		description: 'Optional personal message included in the gift email',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: showOnlyForTreePlant,
		},
		options: [
			{
				displayName: 'Project ID',
				name: 'projectId',
				type: 'string',
				default: '',
				placeholder: '2056',
				routing: {
					send: {
						type: 'body',
						property: 'projectId',
					},
				},
				description:
					'ID of the reforestation project to plant in. If omitted or invalid, Bloomy Earth selects a compatible project automatically.',
			},
			{
				displayName: 'Send Certificate Email',
				name: 'sendEmail',
				type: 'boolean',
				default: true,
				routing: {
					send: {
						type: 'body',
						property: 'sendEmail',
					},
				},
				description: 'Whether Bloomy Earth sends the certificate by email',
			},
		],
	},
];

/**
 * The gift details are nested under a `gift` object in the request body, and the whole
 * object has to be left out when the trees are not a gift. That cannot be expressed with
 * a per-field route, so the body is completed here.
 */
export async function addGiftToBody(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	if (this.getNodeParameter('plantFor') !== 'gift') {
		return requestOptions;
	}

	const gift: IDataObject = {
		giftRecipientName: this.getNodeParameter('giftRecipientName') as string,
		giftRecipientEmail: this.getNodeParameter('giftRecipientEmail') as string,
	};

	const giftMessage = this.getNodeParameter('giftMessage') as string;
	if (giftMessage) {
		gift.giftMessage = giftMessage;
	}

	requestOptions.body = {
		...(requestOptions.body as IDataObject),
		gift,
	};

	return requestOptions;
}
