import { ICredentialType, INodeProperties, Icon } from 'n8n-workflow';
export declare class CippOAuth2Api implements ICredentialType {
    name: string;
    displayName: string;
    documentationUrl: string;
    extends: string[];
    icon: Icon;
    properties: INodeProperties[];
}
