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

import {statistics,START,END} from './assets/statistics.js';
import {replaceExceptions as replaceStatsExceptions} from './assets/calendar.js?v=10.1';
const annual=statistics(START,END,'2026-12-02',12*3600);assert.equal(annual.total,annual.done+annual.left);assert.equal(annual.total,annual.original);assert.equal(Object.values(annual.subjects).reduce((n,x)=>n+x.total,0),annual.total);assert.equal(Object.values(annual.teachers).reduce((n,x)=>n+x.total,0),annual.total);replaceStatsExceptions({'2026-12-02':[]});const edited=statistics(START,END,'2026-12-02',12*3600);assert.equal(annual.total-edited.total,390*60);assert.equal(edited.removed,390*60);assert.equal(edited.modified,1);replaceStatsExceptions({});

import {weighted,averages,parisInstant,dueReminders} from './assets/workspace-model.js';
assert.equal(weighted([{score:8,max:10,coef:1},{score:10,max:20,coef:2}]),12);
assert.equal(averages([{subject:'math',score:15,max:20,coef:1},{subject:'eng',score:10,max:20,coef:1}],{math:2,eng:1}).overall,40/3);
assert.equal(parisInstant('2027-05-11T09:00'),Date.parse('2027-05-11T07:00:00Z'));
assert.equal(dueReminders({tasks:[{id:'a',due:'2027-05-11T09:00',reminder:60,done:false}]},Date.parse('2027-05-11T06:30:00Z')).length,1);

import {summarize,shiftDay} from './assets/progression-model.js';
const progress=summarize({tasks:[{done:true,completedOn:'2026-12-01'}],projects:[{status:'done'}],grades:[{}]},{checked:{x:true},completedOn:{x:'2026-12-02'}},{sessions:[{date:'2026-11-30',minutes:30}]},'2026-12-02');assert.equal(progress.xp,106);assert.equal(progress.streak,3);assert.equal(progress.best,3);assert.equal(progress.level,1);assert.equal(shiftDay('2027-01-01',-1),'2026-12-31');
