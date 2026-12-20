import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial,move,roster,tracks,allowed} from './flows.mjs';
test('moving a booking preserves its deposit, reference and balance',()=>{
 const s=initial(), after=move(s,'B');
 assert.deepEqual(after.log,[{from:'A',to:'B',ref:s.ref,deposit:s.deposit}]);
 assert.equal(after.ref,s.ref);assert.equal(after.price-after.deposit,1600);
 assert.deepEqual(after.rows.map(x=>x.used),[8,12,8]);assert.equal(s.rows[0].used,9)
});
test('full and missing groups preserve the original spot',()=>{
 const s=initial();for(const id of ['C','A','X'])assert.equal(move(s,id),s)
});
test('repeat approval has no effect',()=>{const result=move(initial(),'B');assert.equal(move(result,'B'),result)});
test('only eligible grades and open workshops',()=>{
 assert.equal(allowed(1).includes(tracks[1]),false);
 assert.equal(roster(1,tracks[1],[0,2]).length,0);
 assert.equal(roster(4,tracks[3],[0,2]).length,0);
});
test('registration requires exactly two different scheduled days',()=>{
 for(const d of [[],[0],[0,0],[0,1],[0,2,4]])assert.equal(roster(4,tracks[1],d,true,true).length,0);
});
test('enrollment lists obey day order and optional services',()=>{
 const a=roster(4,tracks[1],[4,0],true,true);
 assert.deepEqual(a.map(r=>r.day),[0,0,0,4,4,4]);
 assert.deepEqual(a.map(r=>r.list),['class','lunch','ride','class','lunch','ride']);
 assert.equal(roster(4,tracks[1],[2,4],false,false).length,2)
});
