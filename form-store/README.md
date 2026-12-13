# حفظ طلبات الموقع (فورم الحجز + فورم التدريب)

الموقع ستاتيك على GitHub Pages، يعني مفيش سيرفر بيستقبل البيانات. الحل: الفورم بيفتح واتساب زي ما هو، وفي نفس اللحظة بيبعت نسخة من البيانات لـ Google Apps Script بيحفظها في Google Sheet خاص بصاحب الحساب.

- الملف اللي فيه الكود اللي بيتحفظ: `form-store/Code.gs`
- في الصفحات: ميتا `<meta name="form-store" content="">` في الهيدر، و`window.tawasolSave` في آخر كل صفحة.

## التركيب مرة واحدة

1. افتح https://script.google.com بحساب جوجل اللي عايز الشيت يبقى فيه.
2. **New project**.
3. امسح الكود اللي موجود، والصق كل اللي في `form-store/Code.gs`، واحفظ.
4. **Deploy > New deployment > Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy > Authorize access > اختار الحساب > Advanced > Go to project (unsafe) > Allow.
5. انسخ رابط الـ Web app (بينتهي بـ `/exec`).

## توصيل الرابط بالموقع

في `index.html` و `en.html` و `ru.html`، في الهيدر:

```html
<meta name="form-store" content="https://script.google.com/macros/s/XXXX/exec">
```

لو الميتا فاضية، مفيش أي حفظ بيحصل (وكل حاجة شغالة زي ما هي).

## البيانات بتروح فين

- أول طلب جديد بيعمل شيت اسمه **«طلبات موقع تواصل»** جوه حساب صاحب السكربت، وبيبعتله إيميل فيه رابط الشيت.
- تاب **حجز** لطلبات الحجز، وتاب **تدريب** لطلبات التدريب.
- الشيت خاص: مش مشترك ومش عام. الوصول ليه من تطبيق Google Sheets على الموبايل أو من drive.google.com.
- فيه تنبيه إيميل لكل طلب جديد (تقدر تقفله بـ `NOTIFY = false` في `Code.gs`).

## ملاحظات

- خانة `bot-field` المخفية (هانيبوت) بتتمنع من الحفظ، فالبوتات اللي بتملاها مش بتتسجل.
- الموبايل بيتخزن كنص عشان الصفر اللي في الأول ميتشالش.
- لو حصل تغيير في الكود: Deploy > Manage deployments > تعديل النسخة (أو New deployment) عشان اللايف يتحدّث.
