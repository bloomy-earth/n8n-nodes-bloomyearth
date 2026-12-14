import type { INodeProperties, PostReceiveAction } from 'n8n-workflow';

const showOnlyForCertificateGet = {
	resource: ['certificate'],
	operation: ['get'],
};

export const certificateGetDescription: INodeProperties[] = [
	{
		displayName: 'Certificate Name or ID',
		name: 'certificateId',
		type: 'resourceLocator',
		default: { mode: 'list', value: '' },
		required: true,
		displayOptions: {
			show: showOnlyForCertificateGet,
		},
		description: 'The certificate to retrieve. Choose from the list, or specify an ID.',
		modes: [
			{
				displayName: 'From List',
				name: 'list',
				type: 'list',
				placeholder: 'Choose a certificate…',
				typeOptions: {
					searchListMethod: 'getCertificates',
					searchable: true,
				},
			},
			{
				displayName: 'By ID',
				name: 'id',
				type: 'string',
				placeholder: 'e.g. 72367198438',
			},
		],
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		displayOptions: {
			show: showOnlyForCertificateGet,
		},
		default: true,
		description:
			'Whether to return a simplified version of the response instead of the raw data',
	},
];

export const certificateSimplifyOutput: PostReceiveAction[] = [
	{
		type: 'setKeyValue',
		enabled: '={{ $parameter["simplify"] }}',
		properties: {
			certificateId: '={{ $responseItem.certificateId }}',
			certificateLink: '={{ $responseItem.certificateLink }}',
			projectName: '={{ ($responseItem.projectInfo || {}).name }}',
			country: '={{ ($responseItem.projectInfo || {}).country }}',
			quantity: '={{ ($responseItem.projectInfo || {}).quantity }}',
			carbonOffsetKg: '={{ ($responseItem.projectInfo || {}).carbonOffsetKg }}',
			reforestedAreaHa: '={{ ($responseItem.projectInfo || {}).reforestedAreaHa }}',
			creditsUsed: '={{ $responseItem.creditsUsed }}',
			isVcsCertified: '={{ $responseItem.isVcsCertified }}',
			createdAt: '={{ $responseItem.createdAt }}',
		},
	},
];
