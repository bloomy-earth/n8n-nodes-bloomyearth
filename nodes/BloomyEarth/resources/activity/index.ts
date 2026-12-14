import type { INodeProperties } from 'n8n-workflow';
import { activityCreateDescription } from './create';
import { handleApiError } from '../../errorHandling';

const showOnlyForActivities = {
	resource: ['activity'],
};

export const activityDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForActivities,
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create activity',
				description: 'Post a new activity to the Bloomy Earth community',
				routing: {
					request: {
						method: 'POST',
						url: '/v1/post-activity',
					},
					output: {
						postReceive: [handleApiError],
					},
				},
			},
		],
		default: 'create',
	},
	...activityCreateDescription,
];
