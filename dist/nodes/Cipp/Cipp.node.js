"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cipp = void 0;
const TenantDescription_1 = require("./descriptions/TenantDescription");
const CalendarPermissionDescription_1 = require("./descriptions/CalendarPermissionDescription");
const UserDescription_1 = require("./descriptions/UserDescription");
const GroupDescription_1 = require("./descriptions/GroupDescription");
const LicenseDescription_1 = require("./descriptions/LicenseDescription");
class Cipp {
    constructor() {
        this.description = {
            displayName: 'CIPP',
            name: 'cipp',
            icon: 'file:Cipp.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Interact with CIPP API',
            defaults: {
                name: 'CIPP',
            },
            inputs: ["main"],
            outputs: ["main"],
            usableAsTool: true,
            credentials: [
                {
                    name: 'cippOAuth2Api',
                    required: true,
                },
            ],
            requestDefaults: {
                baseURL: '={{ $credentials.ApiUrl + "/api" }}',
                url: '',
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
                            name: 'Calendar Permission',
                            value: 'calendarPermission',
                        },
                        {
                            name: 'Group',
                            value: 'group',
                        },
                        {
                            name: 'License',
                            value: 'license',
                        },
                        {
                            name: 'Tenant',
                            value: 'tenant',
                        },
                        {
                            name: 'User',
                            value: 'user',
                        },
                    ],
                    default: 'tenant',
                },
                ...TenantDescription_1.tenantOperations,
                ...TenantDescription_1.tenantFields,
                ...GroupDescription_1.groupOperations,
                ...GroupDescription_1.groupFields,
                ...CalendarPermissionDescription_1.calendarPermissionOperations,
                ...CalendarPermissionDescription_1.calendarPermissionFields,
                ...UserDescription_1.userOperations,
                ...UserDescription_1.userFields,
                ...LicenseDescription_1.licenseOperations,
                ...LicenseDescription_1.licenseFields,
            ],
        };
    }
}
exports.Cipp = Cipp;
//# sourceMappingURL=Cipp.node.js.map