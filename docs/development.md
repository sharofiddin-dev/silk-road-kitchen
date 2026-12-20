# Ishga tushirish va tekshirish

Interfeys foydalanuvchi talabiga ko'ra inglizcha. Taomlarning asl nomlari saqlandi;
toifalar, tavsiflar, xabarlar va yordamchi yorliqlar inglizchaga o'tkazildi.
Hozirgi tugmalar: Home -> Book a table -> Check availability -> Choose dishes ->
Confirm with food -> View my bookings. Bekor qilish: My Bookings -> Cancel booking.
Narxlar UZS bilan ko'rsatiladi. Quyidagi eski o'zbekcha tugma nomlari shu oqimning
oldingi yozuvlari; ayni interfeysda yuqoridagi inglizcha nomlar ishlatiladi.
Til o'zgarishidan keyin TypeScript, 44 test, web export va asosiy sahifalarning
inglizcha HTTP javoblari tekshirildi. Browser click/layout va native dalillar
avvalgidek alohida tekshiriladi.

Loyiha ichki restaurant-starter papkasida. Terminalni package.json yonida oching.

```powershell
npm install
npm test
npx tsc --noEmit
npx expo export --platform web
npm run web
```

Telefonda: npx expo start buyrug'i va SDK 57 bilan mos Expo Go orqali QR kodni oching.
Android/iPhone uchun mos Expo Go yoki development build talab qilinishi mumkin.

## Ilovadagi oqim

1. Home -> Stol band qilish. Kelajakdagi sana, vaqt, 1-6 mehmon, ism va +998 telefon kiriting.
2. Mavjudlikni tekshirish. Taomsiz tasdiqlash yoki Taom tanlashni tanlang.
3. Taomlar uchun kamida 2 soat qolgan bo'lsin. +/- bilan sonlarni tanlab tasdiqlang.
4. 19:00 uchun 1 palov + 2 achchiq-chuchuk = 85 000 so'm; pishirish boshlanishi 18:00.
5. Buyurtmalarimni ko'rish -> Tafsilotlar. Shu manzilda qayta yuklab saqlanganini tekshiring.
6. Bekor qilish avval tasdiq so'raydi. Saqlangach yozuv Tarix'da qoladi va stol bo'shaydi.

Bandlov va taomlar shu qurilmada saqlanadi. Draft forma qayta yuklashda tiklanmaydi.
Web'da bir xil manzil/port/profildan foydalaning; saqlash origin bo'yicha ajratilgan.
Xotirani tozalash bandlovlarni o'chiradi. Buzilgan ma'lumot avtomatik o'chirilmaydi:
yuklash xatosi va Qayta urinish ko'rsatiladi. Saqlash xatosida muvaffaqiyat chiqmaydi.
Oshxona xulosasi lokal demo; restoran bilan haqiqiy aloqa yoki to'lov yo'q.

## Tekshiruv natijalari

- npm test: 44 test o'tdi (14 bandlov, 13 oldindan buyurtma, 17 saqlash/bekor qilish).
- TypeScript va web export o'tdi; barcha 17 marshrut eksport qilindi.
- Offline Expo SDK moslik tekshiruvi o'tdi.
- AsyncStorage web API bilan ajratilgan adapter sinovida save/restore/cancel/table-release o'tdi.
- Home, Menu, dish/palov, booking, preorder, bookings HTTP 200 qaytardi.
- Haqiqiy brauzer click/reload/layout va Android/iPhone tekshiruvlari hali qayd etilmagan.
HTTP/adapter testlari brauzerda tugmalarni bosib ko'rishning o'rnini bosmaydi.

## Paketlar va rasmlar

AsyncStorage 2.2.0, React Native 0.86.3, Reanimated 4.5.1 va Worklets 0.10.1 o'rnatilgan.
Oldingi ERESOLVE muammosi uchun mos versiyalar package.json va lockfile'da belgilangan.
Yetti AI namuna rasmi 960x640 JPEG, jami taxminan 1,1 MB. Manbalar va promptlar:
assets/images/README.md. Ekran balandliklari: Menyu 156, Home 220, tafsilot 240 px.

## Topshirish

Qo'lda chizilgan wireframe/user flow/UML suratlari, ilova skrinshoti va GitHub havolasi
uchun docs/submission.md ro'yxatini bajaring. Bular va native tekshiruvlar hali qolgan.
