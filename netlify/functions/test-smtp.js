import apiHandler from '../../api/test-smtp.js';
import { toNetlifyHandler } from '../../api/_netlifyAdapter.js';

export const handler = toNetlifyHandler(apiHandler);
