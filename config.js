// 1) THE KIDS. One line per child. side: 'g' = girls, 'b' = boys.
//    code = the child's 4-number code, scrambled. Keep the real codes private.
//    This file is public on the web, so first name + one letter is safest.
window.KIDS = [
  { name: "Yousef M", ar: "يوسف", side: 'b', code: 'b0e008ccc563f138dc6bb9ee00e6fee1' },
  { name: "Mohamed K", ar: "محمد", side: 'b', code: '8fb861d6efa93b94931c6eb3ebc139d8' },
  { name: "Salma K", ar: "سلمى", side: 'g', grp: "big", code: 'de51b0e51b15a2dde1b7ccd6f52ae144' },
  { name: "Ahmed Mohamed Salih", ar: "أحمد", side: 'b', id: 'b-ahmed-a', code: '21f71e0b0964388705ce1686d19ec7d3' },
  { name: "Rodina M", ar: "رودينا", side: 'g', id: 'g-rodina-ahmed', code: 'c99b9c67e63a5a98411bae1808fc1d22' },
  { name: "Abdulrahman K", ar: "عبدالرحمن", side: 'b', code: 'f752bc30a7be1c16ed30d2e739d26495' },
  { name: "Lana K", ar: "لنا", side: 'g', code: '8cea512eccffecc52c34d5c69647fe96' },
  { name: "Tameem W", ar: "تميم", side: 'b', code: '4efbbe77710eb5c4fdd818349e1e89c4' },
  { name: "Taima W", ar: "تيماء", side: 'g', code: 'acb8e2e050714ee23ae45b6360c9c267' },
  { name: "Maryam K", ar: "مريم", side: 'g', code: '68803bf16e104f5b3fe6b8049a33c9c1' },
  { name: "Hadi O", ar: "هادي", side: 'b', code: '9226b4160ebc99d0ad6acf74daafead5' },
  { name: "Joud O", ar: "جود", side: 'g', code: 'db5cd04e0e5a2c3dacc15a0c054a1514' },
  { name: "Ahmed Moh", ar: "أحمد", side: 'b', code: 'b8f4df50712f643a6fef49830e563302' },
  { name: "Amal M", ar: "آمال", side: 'g', grp: "big", code: '4c6d14d708b423a5a2e6aa6d890a9dd2' },
  { name: "Wood O", ar: "وود", side: 'g', grp: "big", code: '6ff431152e8927e0d8c2a5ac1245306e' },
  { name: "Ahmed O", ar: "أحمد", side: 'b', code: '036e8d96793de989c52c0341e83dac8b' },
  { name: "Amal O", ar: "آمال", side: 'g', code: '0902c518b5145d0c9c822d12fb20bd6d' },
  { name: "Yumna", ar: "يمنى", side: 'g', grp: "big", code: '3b1289adad17b41081f0c81c7b9d455e' },
  { name: "Raseel B", ar: "رسيل", side: 'g', loc: "sa", code: '9a217c7fe1171861cf5ed83c1f112b05' },
  { name: "Mohamed B", ar: "محمد", side: 'b', loc: "sa", code: '95e82d4cd3c988ed88fb2a3323fea74b' },
  { name: "Ahmed R", ar: "أحمد", side: 'b', code: 'b65621f043e7cd1fa82e732e71b534af' },
  { name: "Sami R", ar: "سامي", side: 'b', code: '5cbbd0e14f8b0952af7e846714a59e1f' },
  { name: "Jawad R", ar: "جواد", side: 'b', code: 'a05cd34b55fde61411181a898b2a576f' },
];
// Grown-up code, scrambled. The real one stays private.
window.GROWN = '3201b48fa56f47bda3c643510fb95f4b';

// 2) The shared race between homes. These web keys are public by design;
//    the database is protected by firestore.rules. Empty apiKey = each device on its own.
window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyC6QZ__9N-k2W_MPGGiod-1qjgI4L4936M',
  authDomain: 'salah-stars-640b4.firebaseapp.com',
  projectId: 'salah-stars-640b4',
  appId: '1:796697317728:web:6c2375a143a41272f58e05',
};
