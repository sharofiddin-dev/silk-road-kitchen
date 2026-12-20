# Lab13 topshirish ro'yxati

## Ishlayotgan ilovani tekshirish

Terminalni ichki `restaurant-starter` papkasida (`package.json` yonida) oching.
5-bosqich uchun hali o'rnatilmagan bo'lsa:

```powershell
npx expo install @react-native-async-storage/async-storage
npm test
npx tsc --noEmit
npx expo export --platform web
npm run web
```

1. Kelajakdagi juma 19:00 ga 4 kishilik stol tanlang. Taom qo'shish uchun
   shu vaqtdan kamida 2 soat oldin tasdiqlang.
2. 1 palov va 2 achchiq-chuchuk tanlang: jami 85 000 so'm, pishirish boshlanishi 18:00.
3. Buyurtmalarimni oching. Sahifani qayta yuklab, bandlov saqlanganini tekshiring.
   Web'da bir xil manzil va portdan foydalaning; boshqa origin alohida xotiraga ega.
4. Bekor qilishni avval rad eting, keyin tasdiqlang. Bandlov Tarix'da qolishi,
   stol bo'shashi va qayta yuklaganda bekor holati saqlanishi kerak.
5. Android va iPhone'da mavjud qurilmalar bilan sinang; qilinmagan sinovni
   o'tgan deb yozmang. Natijalarni feature validation.md fayllarida qayd eting.

## Dizayn dalillari

- Qo'lda chizilgan Home va qolgan ekranlar hamda user flow suratlari:
  `docs/wireframes/`. Chizish uchun `design-guide.md` bor.
- Qo'lda chizilgan UML class va sequence diagrammalari suratlari:
  `docs/uml/class-diagram.png`, `docs/uml/sequence-diagram.png`.
- Menyudagi AI rasmlar bu qo'lda chizilgan diagramma talablarini almashtirmaydi.

## GitHub va eClass

- Yakuniy kod, `package-lock.json`, `assets`, `specs`, `docs` va ishga tushirish
  yo'riqnomasini GitHub repozitoriyga joylang; o'qituvchi kira olishini tekshiring.
- `node_modules`, `.expo`, `dist` va shaxsiy `.env` fayllarini yuklamang.
- Ishlayotgan ilovadan skrinshot oling: masalan, bandlov/taomlar tasdiqi yoki
  qayta yuklashdan keyingi Buyurtmalarim.
- eClass'ga GitHub repo havolasi va ilova skrinshotini yuboring.
- App Store/Google Play nashri bu lab uchun talab qilinmagan.

Hozirgi holat: 5-bosqich kodi tayyor, paketlar o?rnatilgan, 44 test, TypeScript
va web export o?tdi. Brauzer click/reload va native sinovlar, chizmalar, skrinshot
va GitHub/eClass topshirish ishlari qolgan. Bu fayl topshirildi degan da?vo emas.
