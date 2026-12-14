import type { INodeProperties, PostReceiveAction } from 'n8n-workflow';

/**
 * The planting and contribution responses carry 17 fields once `projectInfo` is expanded.
 * n8n asks for a Simplify toggle above 10 fields, so the most useful ones are flattened
 * here and the raw response stays available by turning the toggle off.
 */
export const treeSimplifyDescription: INodeProperties[] = [
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		displayOptions: {
			show: {
				resource: ['tree'],
				operation: ['plant', 'contributeVcu'],
			},
		},
		default: true,
		description:
			'Whether to return a simplified version of the response instead of the raw data',
	},
];

export const treeSimplifyOutput: PostReceiveAction[] = [
	{
		type: 'setKeyValue',
		enabled: '={{ $parameter["simplify"] }}',
		properties: {
			certificateId: '={{ $responseItem.certificateId }}',
			certificateLink: '={{ $responseItem.certificateLink }}',
			treesPlanted: '={{ $responseItem.treesPlanted }}',
			creditsUsed: '={{ $responseItem.creditsUsed }}',
			creditBalance: '={{ $responseItem.creditBalance }}',
			projectName: '={{ ($responseItem.projectInfo || {}).name }}',
			country: '={{ ($responseItem.projectInfo || {}).country }}',
			carbonOffsetKg: '={{ ($responseItem.projectInfo || {}).carbonOffsetKg }}',
			isVcsCertified: '={{ $responseItem.isVcsCertified }}',
			giftSentTo: '={{ $responseItem.giftSentTo }}',
		},
	},
];
