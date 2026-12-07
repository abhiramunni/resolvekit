/* ResolveKit QA — headless jsdom, no external resources. */
/* Seed expectations (hand-verified, Mon 7 Dec 2026, IST):
   Countdown to 1 Jan 2027: 24 days from 7 Dec (computed in-test from the same target).
   Goals 6; milestones 20; done 1 (5%); next milestone "3 interviews · Jan".
   Habits 5; week ticks 18 (Dec 2:2, Dec 3:3, Dec 4:4, Dec 5:5, Dec 6:5, Dec 7:0, Dec 1:0);
   streak 5 (consecutive days ending yesterday with >=1 tick).
   Roadmap counts: Dec2026:1, Jan:4, Feb:1, Mar:3, Apr:2, May:0, Jun:3, Jul:1, Aug:1, Sep:1, Oct:1, Nov:1, Dec:1.
   Wins 2; check-ins 1 (Dec 2026 planning, 4/5); guides 6; vision word "Steady".
*/
const fs = require('fs');
const { JSDOM, VirtualConsole } = require('/home/hatch/workspace/publish/washkit/node_modules/jsdom');

const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => {
  const msg = e.detail && e.detail.stack ? e.detail.stack.split('\n')[0] : e.message;
  if (/Could not load|getContext|Not implemented/.test(msg)) return;
  errors.push('jsdomError: ' + msg);
});
vc.on('error', e => errors.push('console.error: ' + (e && e.message ? e.message : e)));

let pass = 0, fail = 0;
function t(name, cond, extra){
  if(cond){ pass++; }
  else { fail++; console.log('FAIL: ' + name + (extra !== undefined ? ' — ' + extra : '')); }
}
function eq(name, got, want){
  t(name, got === want, 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
}

const dom = new JSDOM(html, {
  url: 'https://abhiramunni.github.io/resolvekit/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
});
const { window } = dom;
const { document } = window;
function q(s){ return document.querySelector(s); }
function qa(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

/* --- static structure --- */
t('title', document.title.indexOf('ResolveKit') === 0, document.title);
t('intro present', !!q('#intro'));
t('intro skip button', !!q('#introSkip'));
t('coach present', !!q('#coach'));
t('hero photo present', !!q('.hero img'));
t('hero photo is data URI', (q('.hero img').getAttribute('src')||'').indexOf('data:image/webp;base64,') === 0);
t('flatlay band present', !!q('.band img'));
t('flatlay is data URI', (q('.band img').getAttribute('src')||'').indexOf('data:image/webp;base64,') === 0);
t('two data URIs embedded', (html.match(/data:image\/webp;base64,/g)||[]).length === 2);
t('no pictographic emoji in body text', !/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]/u.test(document.body.textContent));
t('no lorem ipsum', !/lorem/i.test(document.body.textContent));
t('no undefined text', document.body.textContent.indexOf('undefined') === -1);

/* --- countdown --- */
const target = new Date(2027,0,1,0,0,0);
const expDays = Math.floor((target - new Date())/86400000);
eq('countdown days', q('#cdDays').textContent, String(expDays));
t('countdown tick text has days', /days/.test(q('#cdTick').textContent), q('#cdTick').textContent);

/* --- stats / progress --- */
eq('stat goals', q('#statGoals').textContent, '6');
eq('stat milestones', q('#statMiles').textContent, '20');
eq('stat habits', q('#statHabits').textContent, '5');
eq('stat week ticks', q('#statTicks').textContent, '18');
eq('stat wins', q('#statWins').textContent, '2');
eq('streak pill', q('#streakNum').textContent, '5');
eq('streak big', q('#streakBig').textContent, '5');
eq('week ticks side', q('#weekTicks').textContent, '18');
eq('done count', q('#doneCount').textContent, '1');
eq('total count', q('#totalCount').textContent, '20');
eq('year pct', q('#yearPct').textContent, '5%');
eq('next milestone', q('#nextMilestone').textContent, 'Next: 3 interviews · Jan');
eq('year sub', q('#yearSub').textContent, '1 of 20 milestones done');

/* --- goals --- */
eq('goal cards rendered', qa('#goalGrid .goal').length, 6);
eq('filter chips', qa('#areaFilters .chip').length, 7);
qa('#areaFilters .chip')[1].click(); /* Career */
eq('career filter shows 1 goal', qa('#goalGrid .goal').length, 1);
t('career goal title', qa('#goalGrid .goal h3')[0].textContent.indexOf('network-engineer') !== -1);
qa('#areaFilters .chip')[0].click(); /* All */
eq('all filter restores 6', qa('#goalGrid .goal').length, 6);
eq('milestone items total', qa('#goalGrid .miles li').length, 20);
eq('done milestones marked', qa('#goalGrid .miles li.done').length, 1);

/* toggle the one done milestone off, then back on */
var firstDone = q('#goalGrid .miles li.done');
firstDone.click();
eq('after untick done=0', q('#doneCount').textContent, '0');
eq('after untick pct 0%', q('#yearPct').textContent, '0%');
q('#goalGrid .miles li').click(); /* same first item, now undone */
eq('after retick done=1', q('#doneCount').textContent, '1');

/* add a goal */
q('#ngTitle').value = 'Clear the KTU backlogs';
q('#ngWhy').value = 'So the degree is finally clear';
q('#addGoalBtn').click();
eq('goals after add', qa('#goalGrid .goal').length, 7);
eq('stat goals after add', q('#statGoals').textContent, '7');
eq('milestones unchanged after add (no milestones yet)', q('#statMiles').textContent, '20');

/* add a milestone to the new goal (last card) */
var cards = qa('#goalGrid .goal');
var lastCard = cards[cards.length-1];
var mInput = lastCard.querySelector('.mini-form input');
mInput.value = 'Register for the supplementary exams';
lastCard.querySelector('.mini-form button').click();
eq('milestones after add', q('#statMiles').textContent, '21');
eq('roadmap Jun count grows to 4 (new goal target Jun)', colCount(6), 4);

/* remove the added goal again (re-query: render rebuilt the DOM) */
var freshCards = qa('#goalGrid .goal');
var freshLast = freshCards[freshCards.length-1];
freshLast.querySelector('[data-delgoal]').click();
eq('goals back to 6 after remove', qa('#goalGrid .goal').length, 6);
eq('milestones back to 20', q('#statMiles').textContent, '20');
eq('roadmap Jun count back to 3', colCount(6), 3);

/* --- roadmap --- */
eq('roadmap columns (Dec26 + 12 months)', qa('#roadTrack .month-col').length, 13);
function colCount(i){ return qa('#roadTrack .month-col')[i].querySelectorAll('ul li').length; }
eq('roadmap Dec 2026 count', colCount(0), 1);
eq('roadmap Jan count', colCount(1), 4);
eq('roadmap Feb count', colCount(2), 1);
eq('roadmap Mar count', colCount(3), 3);
eq('roadmap Apr count', colCount(4), 2);
eq('roadmap Jun count', colCount(6), 3);
eq('roadmap Dec 2027 count', colCount(12), 1);
t('roadmap May empty note', qa('#roadTrack .month-col')[5].textContent.indexOf('Nothing planned') !== -1);

/* month sheet */
qa('#roadTrack .month-col')[1].click(); /* January */
t('month sheet opens', q('#monthSheet').classList.contains('open'));
eq('month sheet title', q('#msTitle').textContent, "What's due in January");
eq('month sheet items', qa('#msList li').length, 4);
q('#monthSheet [data-close]').click();
t('month sheet closes', !q('#monthSheet').classList.contains('open'));

/* --- habits --- */
eq('habit rows', qa('#habitList .habit-row').length, 5);
eq('day strip cells', qa('#dayStrip .d').length, 7);
eq('habit ticks total (on buttons)', qa('#habitList .tick.on').length, 18);
/* toggle today's tick on first habit */
var firstRow = qa('#habitList .habit-row')[0];
var todayTick = firstRow.querySelectorAll('.tick')[6];
todayTick.click();
eq('week ticks after today tick', q('#statTicks').textContent, '19');
todayTick.click();
eq('week ticks after untick', q('#statTicks').textContent, '18');
/* add a habit */
q('#nhText').value = 'No sugar in chai';
q('#addHabitBtn').click();
eq('habit rows after add', qa('#habitList .habit-row').length, 6);
eq('stat habits after add', q('#statHabits').textContent, '6');

/* --- check-in --- */
eq('check-in list seeded 1', qa('#ciList li').length, 1);
t('seeded check-in says Dec 2026', qa('#ciList li')[0].textContent.indexOf('Dec 2026') !== -1);
qa('#ciRates .rate')[4].click(); /* 5 */
q('#ciMonth').value = '1';
q('#ciNote').value = 'Interviews went well.';
q('#saveCiBtn').click();
eq('check-ins after save', qa('#ciList li').length, 2);
t('new check-in says January 2027', qa('#ciList li')[0].textContent.indexOf('January 2027') !== -1);

/* --- vision --- */
eq('vision word', q('#wordYear').textContent, 'Steady.');
t('vision mantra present', q('#mantraText').textContent.indexOf('Small every day') !== -1);
eq('focus chips', qa('#focusChips .chip').length, 3);
q('#vWord').value = 'Brave';
q('#saveVisionBtn').click();
eq('vision word after save', q('#wordYear').textContent, 'Brave.');

/* --- wins --- */
eq('wins seeded 2', qa('#winList li').length, 2);
q('#nwText').value = 'Finished 100 Kannada phrases';
q('#addWinBtn').click();
eq('wins after add', qa('#winList li').length, 3);
eq('stat wins after add', q('#statWins').textContent, '3');

/* --- guides --- */
eq('guides rendered', qa('#guideGrid .guide').length, 6);

/* --- copy / samples / erase --- */
t('copy button exists', !!q('#copyBtn'));
q('#copyBtn').click();
t('copy did not throw', true);
q('#removeSamplesBtn').click();
eq('goals after remove samples', qa('#goalGrid .goal').length, 0);
eq('habits after remove samples (user-added one stays)', qa('#habitList .habit-row').length, 1);
eq('wins after remove samples (user-added one stays)', qa('#winList li').length, 1);
eq('check-ins after remove samples (user-added Jan stays)', qa('#ciList li').length, 1);
q('#eraseBtn').click(); /* arm */
q('#eraseBtn').click(); /* confirm */
eq('goals restored after erase', qa('#goalGrid .goal').length, 6);
eq('habits restored after erase', qa('#habitList .habit-row').length, 5);
eq('streak restored after erase', q('#streakNum').textContent, '5');

/* --- exposed API sanity --- */
t('ResolveKit API exposed', !!window.ResolveKit);
eq('API milestoneTotals', JSON.stringify(window.ResolveKit.milestoneTotals()), JSON.stringify({total:20,done:1,pct:5}));
eq('API streak', window.ResolveKit.streak(), 5);
eq('API nextMilestone', window.ResolveKit.nextMilestone(), 'Next: 3 interviews · Jan');

/* --- errors --- */
t('no uncaught js errors', errors.length === 0, errors.join(' | '));

console.log('\nQA: ' + pass + ' passed, ' + fail + ' failed');
if(errors.length) console.log('ERRORS: ' + errors.join('\n'));
process.exit(fail || errors.length ? 1 : 0);
