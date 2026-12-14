import type { INodeProperties } from 'n8n-workflow';
import { addGiftToBody, treePlantDescription } from './plant';
import { treeContributeVcuDescription } from './contributeVcu';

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
				},
			},
			{
				name: 'Contribute a VCU',
				value: 'contributeVcu',
				action: 'Contribute a VCU',
				description:
					'Contribute 1 VCS-certified VCU and plant 20 trees with one of the Bloomy Earth planting partners',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/offset-by-tonne',
					},
				},
			},
		],
		default: 'plant',
	},
	...treePlantDescription,
	...treeContributeVcuDescription,
];
