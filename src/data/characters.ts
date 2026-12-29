// characters.ts - joins the groups in the characters folder into one tree.
//
// Rules for the questions: every answer must be true and stay true.
// For real people, ask only about public facts such as profession, country, sport, works or era.

import type { Tree } from '../core/tree.ts';
import { ask, numberQuestions, readOutline } from './build.ts';
import { ANIME } from './characters/anime.ts';
import { ANIMATED_FILMS, CARTOON_SERIES } from './characters/cartoons.ts';
import { DC, MARVEL } from './characters/comics.ts';
import { GAMES } from './characters/games.ts';
import { PAKISTAN_CRICKET, PAKISTAN_MUSIC, PAKISTAN_OTHERS, PAKISTAN_OTHER_SPORT, PAKISTAN_SCREEN } from './characters/pakistan.ts';
import { FILMS_AND_BOOKS, TV_SERIES, WIZARDS_AND_SPACE } from './characters/screen.ts';
import { EXPLORERS_ARTISTS_THINKERS, RULERS, SCIENCE, TECHNOLOGY, WRITERS } from './characters/world-history.ts';
import { FOOTBALL, OTHER_SPORTS, WORLD_CRICKET } from './characters/world-sport.ts';
import { INDIAN_STARS, ONLINE_AND_TV, WORLD_FILM, WORLD_MUSIC } from './characters/world-stars.ts';

function fictional() {
  const drawn = ask('Is your character from an anime, or from Marvel or DC comics?',
    ask('Is your character from Marvel or DC comics?',
      ask('Is your character from Marvel?', readOutline(MARVEL), readOutline(DC)),
      readOutline(ANIME)),
    ask('Is your character best known from a video game?',
      readOutline(GAMES),
      ask('Is your character best known from a full-length animated film?',
        readOutline(ANIMATED_FILMS),
        readOutline(CARTOON_SERIES))));

  const liveAction = ask('Is your character from Harry Potter, Star Wars or The Lord of the Rings?',
    readOutline(WIZARDS_AND_SPACE),
    ask('Is your character best known from a TV series?',
      readOutline(TV_SERIES),
      readOutline(FILMS_AND_BOOKS)));

  return ask('Does your character come from a comic, an animation or a video game?', drawn, liveAction);
}

function fromPakistan() {
  return ask('Is your character known mainly for sport?',
    ask('Is your character a cricketer?',
      readOutline(PAKISTAN_CRICKET),
      readOutline(PAKISTAN_OTHER_SPORT)),
    ask('Is your character known mainly for music, films, TV or online videos?',
      ask('Is your character known mainly for music?',
        readOutline(PAKISTAN_MUSIC),
        readOutline(PAKISTAN_SCREEN)),
      readOutline(PAKISTAN_OTHERS)));
}

function fromTheWorld() {
  const sport = ask('Is your character a football (soccer) player or a cricketer?',
    ask('Is your character a cricketer?',
      readOutline(WORLD_CRICKET),
      readOutline(FOOTBALL)),
    readOutline(OTHER_SPORTS));

  const stars = ask('Is your character known for Indian films or Indian music?',
    readOutline(INDIAN_STARS),
    ask('Is your character known mainly for music?',
      readOutline(WORLD_MUSIC),
      ask('Is your character known mainly for films?',
        readOutline(WORLD_FILM),
        readOutline(ONLINE_AND_TV))));

  const history = ask('Is your character known for science, computers or a technology company?',
    ask('Is your character known for computers or a technology company?',
      readOutline(TECHNOLOGY),
      readOutline(SCIENCE)),
    ask('Is your character famous as a writer or a poet?',
      readOutline(WRITERS),
      ask('Was your character a ruler or a military leader?',
        readOutline(RULERS),
        readOutline(EXPLORERS_ARTISTS_THINKERS))));

  return ask('Is your character known mainly for sport?',
    sport,
    ask('Is your character known mainly for music, films, TV or online videos?', stars, history));
}

/** Makes a new copy each time, because operations change the tree in place. */
export function createCharacterTree(): Tree {
  const root = ask('Is your character fictional (not a real person)?',
    fictional(),
    ask('Is your character a well-known figure of Pakistan?', fromPakistan(), fromTheWorld()));
  return numberQuestions(root, 'c');
}
