import apiHandler from '../../api/send-email.js';
import { toNetlifyHandler } from '../../api/_netlifyAdapter.js';

export const handler = toNetlifyHandler(apiHandler);
