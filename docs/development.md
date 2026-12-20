# Ishga tushirish

Loyiha papkasi: `restaurant-starter/restaurant-starter` (ikkita ichma-ich papka).
Terminalni `package.json` turgan ichki papkada oching.

```powershell
npm install
npx expo install --check
npx tsc --noEmit
npx expo start
```

Brauzer uchun `w` tugmasini bosing. Android'da Expo Go, iPhone'da Camera orqali
QR kodni skanerlang. Telefon va kompyuter bir tarmoqda bo'lsin. Telefonda Expo Go
shu loyihaning Expo SDK versiyasini qo'llab-quvvatlashi kerak.

Home'da Menyuni ko'rish Menu tabini, Stol band qilish bandlov formasini ochadi.
Pastda Bosh sahifa, Menyu va Buyurtmalarim tablari bor.

Bandlovni tekshirish: kelajakdagi sanani YYYY-MM-DD shaklida yozing, vaqt va
mehmonlar sonini tanlang, ism va +998 telefon kiriting. Mavjudlikni tekshirish,
keyin Taomsiz tasdiqlash yoki Taom tanlash tugmasini bosing. Raqam, stol va 2 soatlik bandlov
xulosasi chiqadi. Bandlovlar ilova ichida navigatsiya qilganda saqlanadi, lekin
to'liq qayta yuklash/yopish ularni o'chiradi. Restoranga haqiqiy xabar yuborilmaydi.
Buyurtmalarim ro'yxati va doimiy saqlash hali keyingi bosqichda.

Qoidalar testi (o'rnatilgan Node.js 24 bilan): `npm run test:booking` — 14 ta test.

Oldindan buyurtma: kelish vaqtidan kamida 2 soat oldin Taom tanlash sahifasiga
o'ting, +/− bilan sonlarni tanlang, jami narxni tekshirib Taomlar bilan tasdiqlashni
bosing. 1 palov + 2 achchiq-chuchuk = 85 000 so'm. 19:00 kelish uchun 17:00 gacha
tasdiqlash mumkin, mahalliy oshxona xulosasida pishirish 18:00 da boshlanadi.
Taomsiz tasdiqlash ham bor. Xulosa demo bo'lib, haqiqiy oshxonaga yuborilmaydi.
Orqaga qaytish tanlovlarni saqlaydi; Home'dan yangi bandlov boshlash draftni tozalaydi.
`/preorder` bevosita ochilsa, avval forma to'ldirishni so'raydi.
`npm test` — jami 27 test; `npm run test:preorder` — 13 yangi test.

Menyu bosqichi: Menyu tabida 4 toifa va 6 ta taom bor. Kartani bosganda taomning
tavsifi, narxi va tayyorlash vaqti ochiladi. Orqaga tugmasi menyuga qaytaradi.
Masalan: `/dish/palov`. Home va menyuda ilovaga joylangan AI namuna rasmlari bor;
rasm manbalari va promptlar `assets/images/README.md` ichida.
Bu bosqichda taom buyurtma qilish hali qo'shilmagan.

## Hozirgi cheklovlar

Yangilanish (2026-12-20): foydalanuvchi `npm install` bajardi; paketlar va lockfile
mavjud. TypeScript tekshiruvi va web export o'tdi. Web server 8081-portda ishlaydi;
Home, Menu, Bookings va Booking sahifalari HTTP 200 qaytardi. Bu HTTP tekshiruvlar
tugmalarni brauzerda bosib ko'rish yoki Android/iPhone sinovlarini almashtirmaydi.
Expo offline moslik tekshiruvi React Native 0.86.3 ni kutmoqda (0.86.2 o'rnatilgan).
Reanimated/worklets transitive paketlarida ham peer moslik ogohlantirishi bor.
Native sinovdan oldin versiyalarni Expo tavsiyasiga moslash kerak.

Quyidagi tarmoq cheklovi faqat avvalgi agent o'rnatish urinishlariga tegishli:

- npm registrga kirish bu agent muhitida bloklangan. `create-expo-app` ishlamadi;
  uning o'rniga minimal konfiguratsiya qo'lda yozildi. Paketlar o'rnatilmadi,
  dastlab lockfile yaratilmagan edi. Keyingi tekshiruvlar natijasi yuqorida.
- Paket versiyalari Expo'ning rasmiy default shablonidan olindi:
  https://raw.githubusercontent.com/expo/expo/main/templates/expo-template-default/package.json
  (2026-12-20 kuni ko'rildi). Faqat shu bosqichga kerakli paketlar kiritildi.
- Kutubxonalar o'rnatilgach, Expo mosligini va haqiqiy runtime'ni tekshirish kerak.
- Yetti AI namuna rasmi ilovaga joylandi. Ular real restoran fotosuratlari emas.
- Bandlov va oldindan buyurtma lokal demo; doimiy saqlash keyingi bosqichda.
  Restoran yoki oshxonaga haqiqiy xabar yuborilmaydi.
- Qo'lda chizilgan wireframe va UML suratlari hali qo'shilmagan.
