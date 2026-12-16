import { set,get,keys } from 'idb-keyval';

// idb-keyval | npm.io | NPM package 
// used to set and get value from IndexDB.
export function initKeyPack() {
  // all methods return promises
  set('hello', 'world')
    .then(() => console.log('It worked!'))
    .catch(err => console.log('It failed!', err));

  get('hello').then(val => console.log(val));
  keys().then(keys => console.log(keys));
}
//all methods return promises
