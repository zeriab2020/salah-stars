# Salah and Quran Stars

Five daily prayers on Raleigh time, and the 30 juz with Sheikh Alzain Mohamed Ahmed, or one of eight other sheikhs. Girls have a pink side with balloons, boys a blue side with race cars.

**Kids:** open the link, tap Girls or Boys, tap your name, type your 4-number code.
**Example with made-up progress:** add `#demo` to the link (grown-up PIN 1234).

## Add the kids' names
Each child is one line in `config.js`: name, side (`'g'` girls, `'b'` boys) and a scrambled code. The real 4-number codes are never in this folder; keep that list private. The file is public, so use first name + one letter. If you change a name's spelling or side, it needs a new scrambled code.

Or in the app: Grown-ups > Add a child. It makes a code for you. (That child appears on other devices only with the shared race on.)

## Put it online (GitHub Pages)
1. Create a repo and upload everything in this folder.
2. Settings > Pages > Deploy from a branch > `main` / root > Save.
3. On each tablet open the link and choose Add to Home Screen. On iPhone and iPad this also stops Safari from clearing saved progress.

## One race for all homes (on)
The app saves to the free Firebase project `salah-stars-640b4` (Google account of the owner, Spark plan, no card). Rules are in `firestore.rules`; if you change that file, paste it in Firebase > Firestore > Rules and publish.

The 4-number codes keep kids out of each other's names. They are not strong security: someone technical with the link could read or change records, so share the link only with the families and keep nothing private in the app.

## Adhan and bell
`adhan.mp3` is the first half minute of an adhan from islamweb.net, which allows non-commercial use when the source is named. Keep the app free and the credit in Grown-ups. A device can use a short bell instead.

On by itself at all five prayers while the app is open and someone has tapped it once. With the app closed, use Grown-ups > Get 60 days of calendar alerts.

## Progress is never erased by an update
- Work is saved per child under a fixed id. When you rename a child, keep the `id:` on their line in `config.js` (or add it), so their work stays attached.
- Progress is saved on the device and online. It comes back after a child opens their name again on any device, even the place inside a half-read page. Grown-ups > Save a backup makes an extra copy.
- The downloaded file and the website keep separate progress. Move it with Save a backup, then Add from a backup.

## Music
`song.mp3` is "Ramadana Sudani" by Avadaz, used with their permission as confirmed by the app's owner. It plays on the first pages only, and stops when a child enters their code, at the bell, or after 3 minutes. Each device can switch it off with the Music button.

## Sources
- Recitation (9 sheikhs to choose from) and ayah timing: mp3quran.net, streamed live (internet needed to listen).
- Quran text: Uthmani script from the `quran-json` package (CC-BY-4.0), 6,236 ayahs.
- Prayer times: Adhan JS, 15°/15°, standard Asr, the coordinates used by the Islamic Association of Raleigh.
- Fonts: Baloo Bhaijaan 2 and Amiri Quran (SIL Open Font License).
