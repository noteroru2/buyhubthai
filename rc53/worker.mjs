import {serve,scheduled} from './service.mjs';
import dashboard from './dashboard.html';
export default {scheduled,fetch(request,env){return serve(request,env,dashboard)}};
