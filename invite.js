// Invite links: /l/CODE joins a leaderboard, /r/CODE is a referral. GitHub Pages serves 404.html for them.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var m = location.pathname.match(/^\/([lr])(?:\/([A-Za-z0-9-]*))?\/?$/);
  if (!m) { $('pal').src = '/assets/pets/sparkle-sick.webp'; return; }
  var board = m[1] === 'l';
  var code = (m[2] || '').replace(/-/g, '').toUpperCase();
  // Boards: 10 characters without 0, O, I, 1 or L (LeaderboardService.generateCode). Referrals: 8 characters.
  var ok = board ? /^[A-HJKMNP-Z2-9]{10}$/.test(code) : /^[A-Z0-9]{8}$/.test(code);
  if (!ok) {
    $('pal').src = '/assets/pets/sparkle-sick.webp';
    $('mtitle').textContent = 'This link doesn’t look right';
    $('mlead').textContent = 'Ask your friend to share it again.';
    return;
  }
  var half = board ? 5 : 4, text = code.slice(0, half) + '-' + code.slice(half);
  document.title = board ? 'Stepple Leaderboard' : 'Stepple Invite';
  if (!board) {
    $('title').textContent = 'You’ve got a Stepple invite!';
    $('lead').textContent = 'Use this code in Stepple to help your friend unlock a pet.';
  }
  (board ? ['Open Stepple and go to Compete', 'Tap Join with a Code', 'Enter the code above']
         : ['Open Stepple and go to Profile', 'Tap the gear, then Refer a Friend', 'Tap Got a Friend’s Code? and enter the code above'])
    .forEach(function (s) { var li = document.createElement('li'); li.textContent = s; $('steps').appendChild(li); });
  $('code').textContent = text;
  $('missing').hidden = true; $('invite').hidden = false;
  function copy(done) {
    if (!navigator.clipboard) { $('status').textContent = 'Select the code to copy it.'; return; }
    navigator.clipboard.writeText(text).then(function () { $('status').textContent = done; }, function () { $('status').textContent = 'Tap the code to copy it.'; });
  }
  $('code').addEventListener('click', function () { copy('Copied!'); });
  if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
    // Opening the same link again hands it to the app when it's installed.
    $('open').href = location.href; $('open').hidden = false;
    copy('Code copied. Paste it in the app.');
  }
})();
