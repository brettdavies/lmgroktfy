import { z } from 'zod';

// The site CSP has no 'unsafe-eval'. Outside workerd, zod probes `new Function`
// when the first z.object() is built, and the browser reports that probe as a
// script-src violation even though zod catches the throw. jitless skips the
// probe; it must be set before any schema module constructs a schema.
z.config({ jitless: true });

export { z };
