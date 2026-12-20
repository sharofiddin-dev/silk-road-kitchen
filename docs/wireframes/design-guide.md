# Ekranlarni qo'lda chizish uchun yo'riqnoma

Holat: loyiha uchun matnli qo'llanma. Bu fayl lab talab qilgan qo'lda chizilgan
suratlarning o'rnini bosmaydi. Har bir ekranni qog'ozga chizing va suratini shu
papkaga joylang. Rang yoki haqiqiy rasm kerak emas: qutilar, yozuvlar va tugmalar.

| Surat nomi | Yuqoridan pastga joylashadigan elementlar |
|---|---|
| `01-home.jpg` | Silk Road Kitchen; restoran rasmi uchun X quti; qisqa tavsif; Har kuni 11:00–23:00; Stol band qilish; Menyuni ko'rish; pastki tablar |
| `02-menu.jpg` | Menyu; toifa sarlavhalari; rasm, nom va UZS narxi bilan taom kartalari; pastki tablar |
| `03-dish-details.jpg` | Orqaga; taom rasmi; nomi; tavsifi; narxi; tayyorlash daqiqasi; buyurtma jarayonida bo'lsa Taomni qo'shish |
| `04-book-table.jpg` | Orqaga; sana; vaqt; mehmonlar soni; ism; telefon; Mavjudlikni tekshirish; mavjud/bo'sh stol yo'q xabari; boshqa vaqt yoki davom etish |
| `05-pre-order.jpg` | Orqaga; bandlov vaqti; 2 soatlik cheklov xabari; taomlar; minus/son/plus; har bir qator narxi; jami UZS; Tasdiqlash; Taomsiz davom etish |
| `06-booking-confirmed.jpg` | Bandlov tasdiqlandi; bandlov raqami; sana/vaqt; mehmonlar/stol; taomlar va jami (bo'lsa); Buyurtmalarimni ko'rish |
| `07-my-bookings.jpg` | Buyurtmalarim; bandlov kartalari; sana/vaqt; mehmonlar; holat; raqam; tafsilotlar; Bekor qilish; bo'sh holatda Stol band qilish |

Asosiy ekranlarda pastki tablar: Bosh sahifa, Menyu, Buyurtmalarim. Tafsilotlar
va bosqichli bandlov ekranlarida aniq Orqaga tugmasi bo'lsin. Tugmalarni katta,
matnni sodda qiling. Home namunasidagi soatlar prototip ma'lumoti.

## User flow — `08-user-flow.jpg`

Kelajakdagi juma kuni 19:00, 4 kishi, 1 palov va 2 salat. Sinovni bandlovdan
kamida 2 soat oldin bajaring. Har bir o'q ustiga harakatni yozing.

```mermaid
flowchart TD
    H[Bosh sahifa] -->|Stol band qilish| B[Sana, vaqt, 4 mehmon, ism va telefon]
    B -->|Mavjudlikni tekshirish| A{Mos bo'sh stol bormi?}
    A -->|Yo'q| N[Boshqa vaqt taklifi]
    N -->|Yangi vaqtni tanlash| B
    A -->|Ha: davom etish| D{Kamida 2 soat bormi?}
    D -->|Ha: taom tanlash| P[1 palov va 2 salat; jami UZS]
    P -->|Tasdiqlash; muddatni yana tekshirish| C[Bandlov va pre-order yaratiladi]
    D -->|Yo'q: boshqa vaqt tanlash| B
    D -->|Taomsiz davom etish| C
    C -->|Tasdiqlash raqamini ko'rish| S[Bandlov tasdiqlandi]
    S -->|Buyurtmalarimni ko'rish| M[Buyurtmalarim]
```

Tasdiqlashda vaqt o'tib ketgan yoki stol band bo'lib qolgan bo'lsa, yozma xabar
ko'rsating va qayta tanlashga olib boring. Muvaffaqiyatsiz holatda tasdiq ko'rsatmang.
PDFdagi chizma uchun shu oqimni qo'lda qayta chizing.
