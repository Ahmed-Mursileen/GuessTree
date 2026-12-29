// characters.ts - the starting tree for the character game: 32 items, 31 questions.
//
// Rules for the questions: every answer must be true and stay true.
// For real people, ask only about public facts such as profession, country, sport or era.

import type { Tree } from '../core/tree.ts';
import { ask, item } from './build.ts';

// 13 people from Pakistan
function pakistaniFigures() {
  const sport = ask('c-pk-sport', 'Is your character known mainly for sport?',
    ask('c-pk-cricket', 'Is your character known for playing cricket?',
      ask('c-pk-bowler', 'Is your character known mainly as a bowler?',
        item('Wasim Akram'),
        item('Babar Azam')),
      ask('c-pk-racket', 'Is your character known for a racket sport?',
        item('Jahangir Khan'),
        item('Arshad Nadeem'))),
    ask('c-pk-singer', 'Is your character known mainly for singing?',
      ask('c-pk-era', 'Was your character already famous before 1990?',
        item('Nusrat Fateh Ali Khan'),
        item('Atif Aslam')),
      ask('c-pk-maula', 'Did your character play Maula Jatt in the 2022 film?',
        item('Fawad Khan'),
        item('Mahira Khan'))));

  const others = ask('c-pk-nobel', 'Did your character win a Nobel Prize?',
    ask('c-pk-scientist', 'Is your character known as a scientist?',
      item('Abdus Salam'),
      item('Malala Yousafzai')),
    ask('c-pk-poet', 'Is your character famous as a poet?',
      item('Allama Iqbal'),
      ask('c-pk-charity', 'Is your character known mainly for running a charity?',
        item('Abdul Sattar Edhi'),
        item('Muhammad Ali Jinnah'))));

  return ask('c-pk-fame', 'Is your character known mainly for sport or entertainment?', sport, others);
}

// 10 characters from films, books and comics
function fictionalCharacters() {
  const superheroes = ask('c-marvel', 'Is your character from Marvel comics?',
    ask('c-spider', 'Did your character get powers from a spider bite?',
      item('Spider-Man'),
      ask('c-wakanda', 'Is your character from the country of Wakanda?',
        item('Black Panther'),
        item('Iron Man'))),
    ask('c-powers', 'Does your character have superhuman powers?',
      ask('c-krypton', 'Was your character born on the planet Krypton?',
        item('Superman'),
        item('Wonder Woman')),
      item('Batman')));

  const others = ask('c-novelist', 'Was your character created by a novelist?',
    ask('c-wizard', 'Is your character a wizard?',
      item('Harry Potter'),
      item('James Bond')),
    ask('c-pirate', 'Is your character a pirate?',
      item('Jack Sparrow'),
      item('Darth Vader')));

  return ask('c-superhero', 'Is your character a comic-book superhero?', superheroes, others);
}

// 9 athletes and celebrities from other countries
function worldFigures() {
  const athletes = ask('c-team', 'Is your character known for a team sport?',
    ask('c-football', 'Is your character known for playing football (soccer)?',
      ask('c-argentina', 'Did your character play football for Argentina?',
        item('Lionel Messi'),
        item('Cristiano Ronaldo')),
      item('Virat Kohli')),
    ask('c-tennis', 'Is your character known for playing tennis?',
      item('Serena Williams'),
      ask('c-sprinter', 'Is your character known for sprinting?',
        item('Usain Bolt'),
        item('Muhammad Ali (boxer)'))));

  const celebrities = ask('c-singer', 'Is your character known mainly for singing?',
    ask('c-era', 'Was your character already famous before 1990?',
      item('Michael Jackson'),
      item('Taylor Swift')),
    item('Shah Rukh Khan'));

  return ask('c-sport', 'Is your character known mainly for sport?', athletes, celebrities);
}

/** Makes a new copy each time, because operations change the tree in place. */
export function createCharacterTree(): Tree {
  return {
    root: ask('c-pakistan', 'Is your character a well-known figure of Pakistan?',
      pakistaniFigures(),
      ask('c-fictional', 'Is your character fictional?', fictionalCharacters(), worldFigures())),
  };
}
