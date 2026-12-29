// attacks.ts - joins the groups in the attacks folder into one tree.

import type { Tree } from '../core/tree.ts';
import { ACCOUNTS, AVAILABILITY, MALWARE, MESSAGES, NETWORK, PHYSICAL_AND_DATA, WEBSITE } from './attacks/groups.ts';
import { ATTACK_NOTES } from './attacks/notes.ts';
import { ask, numberQuestions, readOutline } from './build.ts';

/** Makes a new copy each time, because operations change the tree in place. */
export function createAttackTree(): Tree {
  const online = ask('Is the main sign about accounts or logins?',
    readOutline(ACCOUNTS, ATTACK_NOTES),
    ask('Is the main sign on a website or its server?',
      ask('Is the site slow or unreachable?',
        readOutline(AVAILABILITY, ATTACK_NOTES),
        readOutline(WEBSITE, ATTACK_NOTES)),
      readOutline(NETWORK, ATTACK_NOTES)));

  const devicesAndPeople = ask('Was a harmful or unknown program found on a device?',
    readOutline(MALWARE, ATTACK_NOTES),
    ask('Did it start with a message or a phone call?',
      readOutline(MESSAGES, ATTACK_NOTES),
      readOutline(PHYSICAL_AND_DATA, ATTACK_NOTES)));

  return numberQuestions(ask('Is the main sign on a website, an online account or the network?', online, devicesAndPeople), 'a');
}
