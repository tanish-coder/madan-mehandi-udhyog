import apiHandler from '../../api/verify-otp.js';
import { toNetlifyHandler } from '../../api/_netlifyAdapter.js';

export const handler = toNetlifyHandler(apiHandler);
