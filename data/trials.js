// OpenRegistry demo trials (V2: 150 records). ALL DATA IS FICTIONAL: trial IDs, sponsors, drugs, sites and
// people are invented. Condition names are real. Dates are computed relative to today (see build.js).
// This module merges the data files in data/trials/ and fills derived fields.
import { finishTrial } from './finish.js?v=5';
import { trials as core } from './trials/core.js';
import { annotations } from './trials/annotations-core.js';
import { trials as batchA } from './trials/batch-a.js';
import { trials as batchB } from './trials/batch-b.js';
import { trials as batchC } from './trials/batch-c.js';
import { trials as batchD } from './trials/batch-d.js';
import { trials as batchE } from './trials/batch-e.js';
import { trials as batchF } from './trials/batch-f.js';

for (const t of core) Object.assign(t, annotations[t.id] || {});

export { finishTrial };
export const trials = [...core, ...batchA, ...batchB, ...batchC, ...batchD, ...batchE, ...batchF].map(finishTrial);
export const trialById = Object.fromEntries(trials.map((t) => [t.id, t]));
if (Object.keys(trialById).length !== trials.length) throw new Error('Duplicate trial IDs');
