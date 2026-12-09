import { naturalVoiceName } from '../src/translation/googleEngine';

describe('translated voice', () => {
  test('matches the chosen voice type and stays the same for a person', () => {
    const female = naturalVoiceName('te-IN', { gender: 'female', seed: 'uid-123' });
    const male = naturalVoiceName('te-IN', { gender: 'male', seed: 'uid-123' });
    expect(female).toMatch(/^te-IN-Chirp3-HD-(Kore|Aoede|Leda|Zephyr)$/);
    expect(male).toMatch(/^te-IN-Chirp3-HD-(Charon|Puck|Fenrir|Orus)$/);
    expect(naturalVoiceName('te-IN', { gender: 'female', seed: 'uid-123' })).toBe(female);
    // The same person sounds the same in every language.
    expect(naturalVoiceName('hi-IN', { gender: 'female', seed: 'uid-123' })).toBe(female.replace('te-IN', 'hi-IN'));
  });

  test('different people usually get different voices', () => {
    const names = new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((seed) => naturalVoiceName('hi-IN', { gender: 'male', seed })));
    expect(names.size).toBeGreaterThan(1);
  });
});
