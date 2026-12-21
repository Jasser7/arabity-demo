# عربيتي — Arabity (Demo)

نسخة الويب التجريبية المنشورة من تطبيق **عربيتي**، تطبيق Flutter عربي (RTL) لحساب مصاريف العربية واستهلاك البنزين والصيانة ومواعيد المستندات.

## التجربة الحية

https://jasser7.github.io/arabity-demo/

## الكود المصدري

الكود خاص، والديمو ده للتجربة بس.

> هذا المستودع يحتوي فقط على ملفات نسخة الويب المنشورة (GitHub Pages).

## ملاحظة عن بناء الويب / Web build note

جذر المستودع هو **ناتج** `flutter build web` (الكود المصدري خاص ومش في المستودع ده).
أي تعديل يدوي في `index.html` أو `manifest.json` أو `og.jpg` هنا لازم يتعمل كمان في مشروع Flutter الأصلي، وإلا أول rebuild هيمسحه.

The repository root is the **build output** of `flutter build web` (the Flutter source is private). Any manual edit to `index.html`, `manifest.json` or `og.jpg` here must also be made in the original Flutter project, or the next build will overwrite it.
