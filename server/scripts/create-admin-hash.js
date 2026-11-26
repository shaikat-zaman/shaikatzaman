/* global process */
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { createPasswordHash } from '../security.js';

const terminal = readline.createInterface({ input: stdin, output: stdout });
try {
  const password = await terminal.question('Choose an admin password (12+ characters): ');
  if (password.length < 12) {
    throw new Error('Password must contain at least 12 characters.');
  }
  const confirm = await terminal.question('Confirm admin password: ');
  if (password !== confirm) throw new Error('The passwords do not match.');
  const hash = await createPasswordHash(password);
  stdout.write(`\nAdd this line to your .env or Clever Cloud environment variables:\n\nADMIN_PASSWORD_HASH=${hash}\n\n`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  terminal.close();
}
