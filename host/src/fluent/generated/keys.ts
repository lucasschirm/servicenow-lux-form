import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'aiux-acl|experience:luxform|read|allow_if||user_is_authenticated': {
                        table: 'sys_security_acl'
                        id: '4216c6edf0994d68813ceb5480730e1a'
                    }
                    'aiux-experience-page-rel|sn-lux-form-about-page': {
                        table: 'sys_aix_experience_page_rel'
                        id: 'fd1d67a5c9300aac78279af5da466d81'
                    }
                    'aiux-experience-prop|appPlatform': {
                        table: 'sys_aix_experience_properties'
                        id: '4d3d2f7efcfca9929daafcf2df9cb2d9'
                    }
                    'aiux-experience-prop|appTailwindCss': {
                        table: 'sys_aix_experience_properties'
                        id: '503894c338f9affc443008428ab91bdd'
                    }
                    'aiux-experience|luxform': {
                        table: 'sys_aix_experience'
                        id: '407a3e0ced259e1c043136e84be85253'
                    }
                    'aiux-page-widget|sn-lux-form-about-page': {
                        table: 'sys_aix_widget'
                        id: 'ecb9c8580cfe349debc3e456102d930a'
                    }
                    'aiux-page|sn-lux-form-about-page': {
                        table: 'sys_aix_page'
                        id: 'a9b5b45f0f9a766e386d58aae60a620b'
                    }
                    'aiux-project|sn_lux_form': {
                        table: 'sys_aix_project'
                        id: '375c89f08b7b406956ebe1c736e3a1e7'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '90b28a37916e4325a878fd798c929fbe'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'b127fdd9fed4417682f426962205e8be'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact'
                        id: '1f7ee9a36ec2487ca2a8822c4de10f54'
                        key: {
                            name: 'aiux-source 375c89f08b7b406956ebe1c736e3a1e7'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f8bfda7f3f3d4d8890ebd11b0bc07d9d'
                        key: {
                            application_file: '375c89f08b7b406956ebe1c736e3a1e7'
                            source_artifact: '1f7ee9a36ec2487ca2a8822c4de10f54'
                        }
                    },
                ]
            }
        }
    }
}
