import { test } from 'node:test';
import assert from 'node:assert/strict';
import { encodeAssertion } from './saml.ts';
import type { AssertionData } from './saml.ts';

import { INSECURE_PRIVATE_KEY } from './insecure-cert.ts';

async function importKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'jwk',
    JSON.parse(atob(INSECURE_PRIVATE_KEY)),
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    true,
    ['sign'],
  );
}

function assertionIdFromEncoded(encoded: string): string {
  const xml = Buffer.from(encoded, 'base64').toString('utf8');
  // The assertion element is <saml2:Assertion ... ID="xxx" ...>
  const match = xml.match(/<saml2:Assertion[^>]+ID="([^"]+)"/);
  if (!match) throw new Error('No assertion ID found in XML');
  return match[1];
}

const baseData: AssertionData = {
  idpEntityId: 'https://dummyidp.test',
  subjectId: 'user@example.com',
  firstName: 'Test',
  lastName: 'User',
  sessionId: 'session-abc123',
  now: '2024-01-01T00:00:00+00:00',
  expire: '2024-01-01T02:00:00+00:00',
  spEntityId: 'https://sp.example.com',
};

test('each login must produce a unique assertion ID', async () => {
  const key = await importKey();

  const assertion1 = await encodeAssertion(key, baseData);
  const assertion2 = await encodeAssertion(key, baseData);

  const id1 = assertionIdFromEncoded(assertion1);
  const id2 = assertionIdFromEncoded(assertion2);

  assert.notEqual(id1, id2, 'Assertion IDs must differ across logins (SAML spec requirement)');
});
