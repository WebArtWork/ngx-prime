import sdk from '@stackblitz/sdk';
import { Props, getAngularApp } from './templates';

const useCodeSandbox = (props: Props) => {
    const { files } = getAngularApp(props);

    files['sandbox.config.json'] = {
        content: {
            infiniteLoopProtection: false,
            template: 'node',
            container: {
                node: '16'
            }
        }
    };

    fetch('https://codesandbox.io/api/v1/sandboxes/define?json=1', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
        },
        body: JSON.stringify({ files: files, sourceFileName: 'components/layout/app.component.ts' })
    })
        .then((response) => response.json())
        .then((data) => typeof window !== 'undefined' && window.open(`https://codesandbox.io/s/${data.sandbox_id}`, '_blank'));
};

const useStackBlitz = (props: Props) => {
    const { files, title } = getAngularApp(props);

    let _files = {};

    Object.entries(files).forEach(([k, v]) => (_files[`${k}`] = typeof v.content === 'object' ? JSON.stringify(v.content, null, 2) : v.content));

    const project = {
        title: title,
        template: 'node' as const,
        description: 'ngx-prime is an open source, MIT-licensed UI library for Angular with 80+ components, design tokens and the Aura, Lara, Nora and Material themes, maintained by Web Art Work.',
        files: _files
    };

    const options = {
        newWindow: true,
        openFile: `src/app/${props.selector}.ts`
    };

    sdk.openProject(project, options);
};

export { useCodeSandbox, useStackBlitz };
