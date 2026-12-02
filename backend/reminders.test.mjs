import test from 'node:test';
import assert from 'node:assert/strict';
import {validSchedule,nextReminder,pushEndpoint,makeIdentity,vapidAuthorization} from './schedule.mjs';

test('agenda o horário local e passa para amanhã após o horário escolhido',()=>{
  const zone='America/Fortaleza',now=Date.parse('2026-12-01T16:30:00Z');
  assert.equal(nextReminder(now,'14:00',zone),Date.parse('2026-12-01T17:00:00Z'));
  assert.equal(nextReminder(now,'13:00',zone),Date.parse('2026-12-02T16:00:00Z'));
  assert.equal(nextReminder(now,'14:00',zone,'2026-12-01'),Date.parse('2026-12-02T17:00:00Z'));
});

test('trata horário de verão e permite apenas um lembrete na hora repetida',()=>{
  const zone='America/New_York';
  assert.equal(nextReminder(Date.parse('2026-03-08T01:00:00Z'),'02:30',zone),Date.parse('2026-03-08T07:30:00Z'));
  assert.equal(nextReminder(Date.parse('2026-11-01T04:00:00Z'),'01:30',zone),Date.parse('2026-11-01T05:30:00Z'));
  assert.equal(nextReminder(Date.parse('2026-11-01T05:40:00Z'),'01:30',zone),Date.parse('2026-11-02T06:30:00Z'));
});

test('valida a hora, o fuso e o destino do serviço de push',()=>{
  assert.ok(validSchedule('00:00','Asia/Kathmandu'));
  assert.ok(!validSchedule('24:00','UTC'));
  assert.ok(!validSchedule('12:00','Planeta/Marte'));
  for(const endpoint of ['https://fcm.googleapis.com/fcm/send/demo','https://web.push.apple.com/demo','https://updates.push.services.mozilla.com/wpush/v2/demo'])assert.equal(pushEndpoint(endpoint),endpoint);
  for(const endpoint of ['http://web.push.apple.com/demo','https://example.com/demo','https://user:pass@web.push.apple.com/demo'])assert.equal(pushEndpoint(endpoint),null);
});

test('a autorização Web Push usa a chave pública da inscrição e a origem correta',async()=>{
  const pair=await makeIdentity(),audience='https://web.push.apple.com',subject='https://example.org',now=Date.now();
  const auth=await vapidAuthorization(pair,audience,subject,now);
  const [,token,key]=auth.match(/^vapid t=([^,]+), k=(.+)$/);
  assert.equal(key,pair.publicKey);
  const [header,claims,sig]=token.split('.');
  assert.deepEqual(JSON.parse(Buffer.from(claims,'base64url')), {aud:audience,sub:subject,exp:Math.floor(now/1000)+43200});
  const publicKey=await crypto.subtle.importKey('raw',Buffer.from(key,'base64url'),{name:'ECDSA',namedCurve:'P-256'},false,['verify']);
  assert.ok(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},publicKey,Buffer.from(sig,'base64url'),new TextEncoder().encode(header+'.'+claims)));
});
