import { validatePassword } from './passwordValidator';

describe('Password Validator', () => {

  
  test('VOORBEELD: geldig wachtwoord geeft isValid true', () => {
    const result = validatePassword('Welkom123');
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  test('te kort wachtwoord geeft error', () => {
    const result = validatePassword('Test1');
    expect(result.isValid).toBe(false);
  });

  test('wachtwoord zonder nummer geeft error', () => {
    const result = validatePassword('Welkomtestje');
    expect(result.isValid).toBe(false);
  });

  test('wachtwoord zonder hoofdletter geeft error', () => {
    const result = validatePassword('welkom123');
    expect(result.isValid).toBe(false);
  });

  test('errors array bevat juiste foutmeldingen', () => {
    const result = validatePassword('test');
    expect(result.errors.length).toBeGreaterThan(1);

  });

});