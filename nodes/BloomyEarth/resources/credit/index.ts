import type { INodeProperties } from 'n8n-workflow';
import { handleApiError } from '../../errorHandling';

const showOnlyForCredits = {
	resource: ['credit'],
};

export const creditDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCredits,
		},
		options: [
			{
				name: 'Get Balance',
				value: 'get',
				action: 'Get tree credit balance',
				description: 'Retrieve the tree credit balance of your organization',
				routing: {
					request: {
						method: 'GET',
						url: '/v1/credits',
					},
					output: {
						postReceive: [handleApiError],
					},
				},
			},
		],
		default: 'get',
	},
];
