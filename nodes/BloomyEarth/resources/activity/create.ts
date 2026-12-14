import type { INodeProperties } from 'n8n-workflow';

const showOnlyForActivityCreate = {
	resource: ['activity'],
	operation: ['create'],
};

export const activityCreateDescription: INodeProperties[] = [
	{
		displayName: 'Title',
		name: 'title',
		type: 'string',
		displayOptions: {
			show: showOnlyForActivityCreate,
		},
		default: '',
		required: true,
		placeholder: 'e.g. Monthly impact update',
		routing: {
			send: {
				type: 'body',
				property: 'title',
			},
		},
		description: 'Title of the activity. Maximum 120 characters.',
	},
	{
		displayName: 'Content',
		name: 'content',
		type: 'string',
		displayOptions: {
			show: showOnlyForActivityCreate,
		},
		typeOptions: {
			rows: 5,
		},
		default: '',
		required: true,
		placeholder: 'e.g. <p>We planted 120 trees this month.</p>',
		routing: {
			send: {
				type: 'body',
				property: 'content',
			},
		},
		description:
			'Body of the activity, as plain text or HTML. Maximum 3000 plain-text characters. Only p, h3, h4 and img tags are kept.',
	},
];
