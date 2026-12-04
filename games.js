// ===== YOUR GAME LIST =====
// t = title, c = cover colour, by = credit shown on the game page
// built:'snake' etc = built-in games
// url:'games/NAME.html' = a game's index.html that you copied into your repo's games folder (with the owner's OK)
// url:'https://...' + ext:true = opens the game on its owner's own site in a new tab
var GAMES = [
  {t:'Snake',        c:'#2e8b57', built:'snake', n:true},
  {t:'Breakout',     c:'#c0392b', built:'breakout'},
  {t:'Memory Match', c:'#8e44ad', built:'memory'},

  // ---- Ports you have permission for. Credit shows on each game page. ----
  {t:'REPO', c:'#7a3b3b', url:'games/reo/index.html', by:'Vanta-git'}

  // To add the next one: copy its index.html to games/NAME.html in your repo, then copy a line like this,
  // delete the // at the start, and fix the title and file name. (Put a comma after the line above it.)
  // ,{t:'mrport',  c:'#5a7a3b', url:'games/mrport.html',  by:'Down1oads'}
  // ,{t:'catalog', c:'#7a3b5a', url:'games/catalog.html', by:'webportlist'}
  // ,{t:'GTA',     c:'#7a6a3b', url:'games/htmlgta.html', by:'Truf-Porter'}
  // ,{t:'Robot',   c:'#4a4a7a', url:'games/robot.html',   by:'ninzpy'}
  // ,{t:'Horizon', c:'#3b7a7a', url:'games/horizon.html', by:'nobuildersnotools'}
];
