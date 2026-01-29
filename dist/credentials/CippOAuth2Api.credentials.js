"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CippOAuth2Api = void 0;
class CippOAuth2Api {
    constructor() {
        this.name = 'cippOAuth2Api';
        this.displayName = 'CIPP OAuth2 API';
        this.documentationUrl = 'https://docs.cipp.app/api-documentation/setup-and-authentication';
        this.extends = ['oAuth2Api'];
        this.icon = 'file:Cipp.svg';
        this.properties = [
            {
                displayName: 'Grant Type',
                name: 'grantType',
                type: 'hidden',
                default: 'clientCredentials',
            },
            {
                displayName: 'Access Token URL',
                name: 'accessTokenUrl',
                type: 'string',
                default: '',
                required: true,
                placeholder: 'https://login.microsoftonline.com/YOUR_TENANT_ID/oauth2/v2.0/token',
                description: 'CIPP Portal > Integrations > CIPP',
            },
            {
                displayName: 'API URL',
                name: 'ApiUrl',
                type: 'string',
                default: '',
                required: true,
                placeholder: 'https://cippxyz123.azurewebsites.net',
                description: 'CIPP Portal > Integrations > CIPP',
            },
            {
                displayName: 'Scope',
                name: 'scope',
                type: 'string',
                default: '',
                required: true,
                placeholder: 'api://CLIENT_ID/.default',
                description: 'Replace "CLIENT_ID" with your Azure AD application client ID from above.',
            },
            {
                displayName: 'Authentication',
                name: 'authentication',
                type: 'hidden',
                default: 'body',
            },
            {
                displayName: 'Client ID',
                name: 'clientId',
                type: 'string',
                default: '',
                required: true,
                description: 'Your Azure AD application client ID',
            },
            {
                displayName: 'Client Secret',
                name: 'clientSecret',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
                required: true,
                description: 'Your Azure AD application client secret',
            },
        ];
    }
}
exports.CippOAuth2Api = CippOAuth2Api;
//# sourceMappingURL=CippOAuth2Api.credentials.js.map