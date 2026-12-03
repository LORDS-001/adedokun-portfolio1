import test from 'node:test';
import assert from 'node:assert/strict';
import { EXPERIENCES, PROJECTS } from '../data/portfolioData';
import {
  filterExperience,
  filterProjects,
  getCapabilityMatchCount,
  validateContactForm,
} from './portfolio';

test('filterExperience returns all entries when category is All and capability is null', () => {
  const result = filterExperience(EXPERIENCES, 'All', null);
  assert.equal(result.length, EXPERIENCES.length);
});

test('filterExperience filters by category and capability intersection', () => {
  const researchOnly = filterExperience(EXPERIENCES, 'Research', null);
  assert.equal(researchOnly.length, 1);
  assert.equal(researchOnly[0].id, 'dalhousie');

  const designSystemsOnly = filterExperience(EXPERIENCES, 'All', 2);
  assert.deepEqual(
    designSystemsOnly.map((e) => e.id),
    ['bitspro', 'quickbite', 'trueminds']
  );
});

test('filterProjects filters hackathons and capability tags accurately', () => {
  const hackathons = filterProjects(PROJECTS, 'Hackathons', null);
  assert.deepEqual(
    hackathons.map((p) => p.id),
    ['swiftydrop-guard', 'gtco-squad-hgs']
  );

  const web3AndPrototyping = filterProjects(PROJECTS, 'Web3', 4);
  assert.equal(web3AndPrototyping.length, 1);
  assert.equal(web3AndPrototyping[0].id, 'ernest-web3');
});

test('getCapabilityMatchCount counts matching experiences and projects', () => {
  const counts = getCapabilityMatchCount(3, EXPERIENCES, PROJECTS);
  assert.equal(counts.experienceCount, 2); // dalhousie, quickbite
  assert.equal(counts.projectCount, 2); // quickbite-case, swiftydrop-guard
});

test('validateContactForm rejects empty or malformed inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({
    name: 'D',
    email: 'not-an-email',
    scope: 'Product Design',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Morgan',
    email: 'alex@studio.io',
    scope: 'Design System',
    message: 'Looking to collaborate on a mobile checkout redesign.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
