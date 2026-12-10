import apiHandler from '../../api/send-otp.js';
import { toNetlifyHandler } from '../../api/_netlifyAdapter.js';

export const handler = toNetlifyHandler(apiHandler);
