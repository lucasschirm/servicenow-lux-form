import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'aiux-experience-extension|experience-extension-sn_lux_form-luxform': {
                        table: 'sys_aix_experience_extension'
                        id: '7394ce7bcf2d948d7583a35c0f4becf0'
                    }
                    'aiux-experience-page-rel|x-luxform-form-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'a31f8360a7d5271411f67c0109e3966f'
                    }
                    'aiux-layout-widget|lifecycle-ext-sn_lux_form-luxform': {
                        table: 'sys_aix_widget'
                        id: '3c9e8aebf57e94a61be108c98ac523d7'
                    }
                    'aiux-page-widget|x-luxform-form-page': {
                        table: 'sys_aix_widget'
                        id: '1a12c7e43e71424744b0e050068b0e72'
                    }
                    'aiux-page|x-luxform-form-page': {
                        table: 'sys_aix_page'
                        id: '98503ef34a470f0a96208ef66e3dd791'
                    }
                    'aiux-project|x-2350307-luxform-lucasschirm-sn-lux-form': {
                        table: 'sys_aix_project'
                        id: '9e945d8bbe08c506e6b820588607b848'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'f9aeb64e7fb540a583c12e8c0c33d23f'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '42fd9116f9844b5fb0f8dfd48f16bb8e'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '6bc6bb40aa5e443bab41814a62d5ef88'
                        key: {
                            name: 'aiux-source 9e945d8bbe08c506e6b820588607b848'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b2b442ce1bbd4535aa82bcbafb748a59'
                        key: {
                            application_file: '9e945d8bbe08c506e6b820588607b848'
                            source_artifact: '6bc6bb40aa5e443bab41814a62d5ef88'
                        }
                    },
                ]
            }
        }
    }
}
