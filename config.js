// 1) THE KIDS. One line per child. side: 'g' = girls, 'b' = boys.
//    code = the child's 4-number code, scrambled. Keep the real codes private.
//    This file is public on the web, so first name + one letter is safest.
window.KIDS = [
  { name: "Yousef M", ar: "يوسف", side: 'b', code: 'b0e008ccc563f138dc6bb9ee00e6fee1' },
  { name: "Mohamed K", ar: "محمد", side: 'b', code: '8fb861d6efa93b94931c6eb3ebc139d8' },
  { name: "Salma K", ar: "سلمى", side: 'g', code: 'de51b0e51b15a2dde1b7ccd6f52ae144' },
  { name: "Ahmed M", ar: "أحمد", side: 'b', id: 'b-ahmed-a', code: '21f71e0b0964388705ce1686d19ec7d3' },
  { name: "Rodina M", ar: "رودينا", side: 'g', id: 'g-rodina-ahmed', code: 'c99b9c67e63a5a98411bae1808fc1d22' },
  { name: "Abdulrahman K", ar: "عبدالرحمن", side: 'b', code: 'f752bc30a7be1c16ed30d2e739d26495' },
  { name: "Lana K", ar: "لنا", side: 'g', code: '8cea512eccffecc52c34d5c69647fe96' },
];

// 2) Shared race between homes: paste your Firebase web keys here (see README).
//    While apiKey is empty, progress stays on each device.
window.FIREBASE_CONFIG = { apiKey: '', authDomain: '', projectId: '', appId: '' };
