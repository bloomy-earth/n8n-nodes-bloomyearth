import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCertificateGetMany = {
	resource: ['certificate'],
	operation: ['getAll'],
};

export const certificateGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		displayOptions: {
			show: showOnlyForCertificateGetMany,
		},
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		routing: {
			send: {
				paginate: '={{ $value }}',
			},
			operations: {
				pagination: {
					type: 'generic',
					properties: {
						request: {
							qs: {
								page: '={{ (($response.body && $response.body.page) || 0) + 1 }}',
								perPage: 100,
								view: '={{ ($parameter["filters"] && $parameter["filters"].view) || "summary" }}',
							},
						},
						continue:
							'={{ $response.body.totalPages > $response.body.page && $response.body.items && $response.body.items.length > 0 }}',
					},
				},
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: {
			show: {
				...showOnlyForCertificateGetMany,
				returnAll: [false],
			},
		},
		typeOptions: {
			minValue: 1,
			maxValue: 100,
		},
		default: 50,
		routing: {
			send: {
				type: 'query',
				property: 'perPage',
			},
			output: {
				maxResults: '={{ $value }}',
			},
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: {
			show: showOnlyForCertificateGetMany,
		},
		options: [
			{
				displayName: 'Page',
				name: 'page',
				type: 'number',
				displayOptions: {
					show: {
						returnAll: [false],
					},
				},
				typeOptions: {
					minValue: 1,
				},
				default: 1,
				routing: {
					send: {
						type: 'query',
						property: 'page',
					},
				},
				description: 'The page of results to return',
			},
			{
				displayName: 'View',
				name: 'view',
				type: 'options',
				default: 'summary',
				options: [
					{
						name: 'Detail',
						value: 'detail',
						description: 'Full response including project and gift details',
					},
					{
						name: 'Summary',
						value: 'summary',
						description: 'Lightweight response with the essential certificate fields',
					},
				],
				routing: {
					send: {
						type: 'query',
						property: 'view',
					},
				},
				description: 'Level of detail to return for each certificate. Defaults to summary.',
			},
		],
	},
];
