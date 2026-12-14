import type { INodeProperties } from 'n8n-workflow';
import { addGiftToBody, treePlantAdditionalFields, treePlantDescription } from './plant';
import { treeContributeVcuDescription } from './contributeVcu';
import { treeSimplifyDescription, treeSimplifyOutput } from './simplify';
import { handleApiError } from '../../errorHandling';

const showOnlyForTrees = {
	resource: ['tree'],
};

export const treeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForTrees,
		},
		options: [
			{
				name: 'Contribute VCU',
				value: 'contributeVcu',
				action: 'Contribute VCU',
				description:
					'Contribute 1 VCS-certified VCU and plant 20 trees with one of the Bloomy Earth planting partners',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/offset-by-tonne',
					},
					output: {
						postReceive: [handleApiError, ...treeSimplifyOutput],
					},
				},
			},
			{
				name: 'Plant Trees',
				value: 'plant',
				action: 'Plant trees',
				description: 'Plant trees for your organization or as a gift, and generate a certificate',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/trees',
					},
					send: {
						preSend: [addGiftToBody],
					},
					output: {
						postReceive: [handleApiError, ...treeSimplifyOutput],
					},
				},
			},
		],
		default: 'plant',
	},
	...treePlantDescription,
	...treeContributeVcuDescription,
	...treeSimplifyDescription,
	...treePlantAdditionalFields,
];
