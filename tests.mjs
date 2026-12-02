import assert from 'node:assert/strict';
import {schedule,totals,pauseName} from './assets/schedule.js';
assert.deepEqual(schedule.map(ls=>ls.reduce((n,l)=>n+l[1]-l[0],0)),[390,275,390,450,225]);
assert.equal(totals(schedule,2,14*3600+40*60).dayRemaining,155*60);
assert.equal(totals(schedule,2,14*3600+40*60).weekRemaining,830*60);
assert.equal(totals(schedule,2,14*3600+50*60).weekRemaining,totals(schedule,2,15*3600+5*60).weekRemaining);
assert.equal(totals(schedule,2,18*3600).weekRemaining,totals(schedule,3,7*3600).weekRemaining);
assert.equal(totals(schedule,4,12*3600).weekRemaining,0);
assert.equal(pauseName(890,905),'Récréation');
console.log('All tests passed');

import {lessonsAt,replaceExceptions,validateLessons,remaining} from './assets/calendar.js';
const k='2026-12-02',before=remaining(k,0,'2026-12-03');
replaceExceptions({[k]:[]});assert.equal(remaining(k,0,'2026-12-03'),0);assert.equal(lessonsAt(k).length,0);
replaceExceptions({[k]:[[880,920,'sisr']]});assert.equal(remaining(k,0,'2026-12-03'),25*60);
assert.throws(()=>validateLessons(k,[[480,600,'sisr'],[590,660,'math']]));assert.throws(()=>validateLessons('2026-12-25',[[480,600,'sisr']]));replaceExceptions({});assert.equal(remaining(k,0,'2026-12-03'),before);
