import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { activityDescription } from './resources/activity';
import { certificateDescription } from './resources/certificate';
import { creditDescription } from './resources/credit';
import { treeDescription } from './resources/tree';

export class BloomyEarth implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Bloomy Earth',
		name: 'bloomyEarth',
		icon: {
			light: 'file:bloomyEarth.svg',
			dark: 'file:bloomyEarth.dark.svg',
		},
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Plant trees, contribute to verified climate projects and track your impact with Bloomy Earth',
		documentationUrl: 'https://roadmap.bloomy.earth/t/knowledge-base/api-doc',
		defaults: {
			name: 'Bloomy Earth',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'bloomyEarthApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.bloomy.earth',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Tree',
						value: 'tree',
					},
					{
						name: 'Certificate',
						value: 'certificate',
					},
					{
						name: 'Credit',
						value: 'credit',
					},
					{
						name: 'Activity',
						value: 'activity',
					},
				],
				default: 'tree',
			},
			...treeDescription,
			...certificateDescription,
			...creditDescription,
			...activityDescription,
		],
	};
}
