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

Home'da Menyuni ko'rish Menu tabini, Stol band qilish esa Orqaga tugmali
vaqtinchalik sahifani ochadi. Pastda Bosh sahifa, Menyu va Buyurtmalarim tablari bor.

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
- Bandlovlar keyingi bosqichlarda quriladi. Hech qanday haqiqiy
  bandlov yoki oshxonaga xabar yuborilmaydi.
- Qo'lda chizilgan wireframe va UML suratlari hali qo'shilmagan.
