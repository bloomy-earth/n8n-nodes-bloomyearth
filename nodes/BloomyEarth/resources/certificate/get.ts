import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCertificateGet = {
	resource: ['certificate'],
	operation: ['get'],
};

export const certificateGetDescription: INodeProperties[] = [
	{
		displayName: 'Certificate ID',
		name: 'certificateId',
		type: 'string',
		displayOptions: {
			show: showOnlyForCertificateGet,
		},
		default: '',
		required: true,
		description: 'The ID of the certificate to retrieve',
	},
];
