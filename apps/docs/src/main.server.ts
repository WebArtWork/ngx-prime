import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { resetUniqueComponentId, ZIndexUtils } from '@wawjs/ngx-prime/utils';
import { App } from './app/app';
import { config } from './app/app.config.server';

// The prerenderer renders every page in one worker, so module-level counters (unique ids,
// the z-index stack) must be reset before each page or state leaks between pages.
const bootstrap = (context: BootstrapContext) => {
    resetUniqueComponentId();
    ZIndexUtils.reset();

    return bootstrapApplication(App, config, context);
};

export default bootstrap;
