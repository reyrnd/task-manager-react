import { gooeyToast } from 'goey-toast';

export const notify = {
    success: (message) => gooeyToast.success(message, { showTimestamp: false }),
    error: (message) => gooeyToast.error(message, { showTimestamp: false }),
};