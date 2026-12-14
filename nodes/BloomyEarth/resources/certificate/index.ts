import type { INodeProperties } from 'n8n-workflow';
import { certificateGetManyDescription } from './getAll';
import { certificateGetDescription, certificateSimplifyOutput } from './get';
import { handleApiError } from '../../errorHandling';

const showOnlyForCertificates = {
	resource: ['certificate'],
};

export const certificateDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForCertificates,
		},
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get certificate',
				description: 'Retrieve a single planting certificate by ID',
				routing: {
					request: {
						method: 'GET',
						url: '=/v1/certificates/{{ toPathSegment($parameter.certificateId) }}',
					},
					output: {
						postReceive: [handleApiError, ...certificateSimplifyOutput],
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many certificates',
				description: 'Retrieve the planting certificates of your organization',
				routing: {
					request: {
						method: 'GET',
						url: '/v1/certificates',
					},
					output: {
						postReceive: [
							handleApiError,
							{
								type: 'rootProperty',
								properties: {
									property: 'items',
								},
							},
						],
					},
				},
			},
		],
		default: 'getAll',
	},
	...certificateGetDescription,
	...certificateGetManyDescription,
];
