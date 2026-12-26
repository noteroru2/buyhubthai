import {serve} from './service.mjs';
import dashboard from './dashboard.html';
export default {fetch(request,env){return serve(request,env,dashboard)}};
