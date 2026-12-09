// ===== YOUR GAME LIST =====
// t = title, c = cover colour, by = credit shown on the game page
// built:'snake' etc = built-in games
// url:'https://gamefiles.crizagam.workers.dev/NAME/' = a game stored on your Cloudflare file host (folder NAME)
var STORE = 'https://gamefiles.crizagam.workers.dev/';
var GAMES = [
  {t:'Snake',        c:'#2e8b57', built:'snake', n:true},
  {t:'Breakout',     c:'#c0392b', built:'breakout'},
  {t:'Memory Match', c:'#8e44ad', built:'memory'},

  // ---- Ports you have permission for. Credit shows on each game page. ----
  {t:'REPO', c:'#7a3b3b', url:STORE+'reo/', by:'Vanta-git', size:461, speed:25, d:'Team up to find and haul valuables out of dark, dangerous places without getting caught.'}

  // To add the next one: upload its folder to your gamefiles folder (deploy again), then copy a line like this,
  // delete the // at the start, and fix the title and folder name. (The line above it needs a comma.)
  // ,{t:'mrport',  c:'#5a7a3b', url:STORE+'mrport/',  by:'Down1oads'}
  // ,{t:'catalog', c:'#7a3b5a', url:STORE+'catalog/', by:'webportlist'}
  // ,{t:'GTA',     c:'#7a6a3b', url:STORE+'htmlgta/', by:'Truf-Porter'}
  // ,{t:'Robot',   c:'#4a4a7a', url:STORE+'robot/',   by:'ninzpy'}
  // ,{t:'Horizon', c:'#3b7a7a', url:STORE+'horizon/', by:'nobuildersnotools'}
];
