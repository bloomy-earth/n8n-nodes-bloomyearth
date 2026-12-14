import {
	NodeConnectionTypes,
	type ILoadOptionsFunctions,
	type INodeListSearchResult,
	type INodeType,
	type INodeTypeDescription,
} from 'n8n-workflow';
import { activityDescription } from './resources/activity';
import { certificateDescription } from './resources/certificate';
import { creditDescription } from './resources/credit';
import { treeDescription } from './resources/tree';

interface ICertificateSummary {
	certificateId: string | number;
	projectName?: string;
	certificateLink?: string;
}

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
			ignoreHttpStatusErrors: { ignore: true, except: [401] },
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
						name: 'Activity',
						value: 'activity',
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
						name: 'Tree',
						value: 'tree',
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

	methods = {
		listSearch: {
			async getCertificates(
				this: ILoadOptionsFunctions,
				filter?: string,
			): Promise<INodeListSearchResult> {
				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'bloomyEarthApi',
					{
						method: 'GET',
						baseURL: 'https://api.bloomy.earth',
						url: '/v1/certificates',
						qs: { perPage: 50, view: 'summary' },
						json: true,
					},
				)) as { items?: ICertificateSummary[] };

				const search = filter?.toLowerCase();

				const results = (response.items ?? [])
					.map((certificate) => ({
						name: `${certificate.certificateId} — ${certificate.projectName ?? 'Planting certificate'}`,
						value: String(certificate.certificateId),
						url: certificate.certificateLink,
					}))
					.filter((certificate) => !search || certificate.name.toLowerCase().includes(search));

				return { results };
			},
		},
	};
}
