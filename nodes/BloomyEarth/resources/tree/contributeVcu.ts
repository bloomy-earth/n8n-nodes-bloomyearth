import type { INodeProperties } from 'n8n-workflow';

const showOnlyForTreeContribute = {
	resource: ['tree'],
	operation: ['contributeVcu'],
};

export const treeContributeVcuDescription: INodeProperties[] = [
	{
		displayName: 'Number of VCUs',
		name: 'tonnes',
		type: 'number',
		displayOptions: {
			show: showOnlyForTreeContribute,
		},
		typeOptions: {
			minValue: 0.01,
			numberPrecision: 2,
		},
		default: 1,
		required: true,
		routing: {
			send: {
				type: 'body',
				property: 'tonnes',
			},
		},
		description:
			'How many VCUs to contribute. One VCS-certified VCU represents one tonne of CO₂e reduced or removed, and comes with 20 trees planted with one of the Bloomy Earth planting partners.',
	},
	{
		// VCS certification is always enabled. The field is kept hidden and always sent as
		// `true` until the API stops accepting it, at which point this property can be dropped.
		displayName: 'VCS Certified',
		name: 'vcs',
		type: 'hidden',
		displayOptions: {
			show: showOnlyForTreeContribute,
		},
		default: true,
		routing: {
			send: {
				type: 'body',
				property: 'vcs',
			},
		},
		description: 'VCS certification is always enabled and cannot be turned off',
	},
];
