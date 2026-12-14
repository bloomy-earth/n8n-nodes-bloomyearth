import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class BloomyEarthApi implements ICredentialType {
	name = 'bloomyEarthApi';

	displayName = 'Bloomy Earth API';

	documentationUrl = 'https://roadmap.bloomy.earth/t/knowledge-base/api-doc';

	icon: Icon = {
		light: 'file:../nodes/BloomyEarth/bloomyEarth.svg',
		dark: 'file:../nodes/BloomyEarth/bloomyEarth.dark.svg',
	};

	properties: INodeProperties[] = [
		{
			displayName: 'Username',
			name: 'username',
			type: 'string',
			default: '',
			required: true,
			description:
				'Your Bloomy Earth platform username. Find it in your dashboard, in the Integration API section.',
		},
		{
			displayName: 'Application Password',
			name: 'password',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
			required: true,
			description:
				'An application password generated in your dashboard, in the Integration API section. Your account password does not work here.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			auth: {
				username: '={{$credentials.username}}',
				password: '={{$credentials.password}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.bloomy.earth',
			url: '/v1/credits',
			method: 'GET',
		},
	};
}
