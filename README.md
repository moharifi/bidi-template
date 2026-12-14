# Bidi Template

عند إدراج رقم طلب أو اسم إنجليزي داخل رسالة عربية، قد تظهر الأقواس وعلامات الترقيم في مواضع مربكة. تفصل المكتبة اتجاه كل قيمة متغيّرة عن النص المحيط بها باستخدام محارف Unicode غير المرئية.

A small plain-text template tag for mixed Arabic and Latin messages. Wraps each inserted value with a Unicode directional isolate, keeping punctuation in the surrounding sentence. Works without a DOM or runtime dependencies.

## Quick start · تجربة

```sh
git clone https://github.com/moharifi/bidi-template.git
cd bidi-template
node --test
```

```js
import {bidi, template, isolate, stripDirection} from './index.js';

const order = 'AB-42';
const message = bidi`تم شحن طلبك (${order}).`;
const label = template('rtl', 'ltr');
const mixed = label`${'ريم'} — ${'+123-456'}`;
const code = isolate('A/12', 'ltr');
console.log(stripDirection(message)); // تم شحن طلبك (AB-42).
```

## How to choose

- `bidi` uses first-strong isolation (FSI) for every value. Use explicit `ltr` for phone numbers or codes that have no strong letters.
- `template(...directions)` accepts positional hints. Remaining values default to `auto`.
- `isolate(value, direction)` handles individual strings, numbers and bigints. Each nonempty line is wrapped independently. An existing isolate is replaced, so pass raw values.
- `stripDirection` removes direction marks, embeddings, overrides and isolates. It preserves joining characters and vowel marks.

Use the output for plain-text display in a renderer that supports Unicode isolates. For the web, set textContent or use a native bdi element. This library does no HTML escaping. Keep the original data for storage, identifiers and exact comparisons. A receiver that strips format controls may display the message differently.

تُستخدم النتيجة للعرض. احتفظ بالقيمة الأصلية للبحث والنسخ الآلي والمقارنة. اختبر النتيجة داخل التطبيق المستهدف لأن دعم محارف الاتجاه يختلف.

Run tests with Node.js 20+. Contributions in Arabic or English are welcome. Provide the exact code points and an example of the intended display. [MIT](LICENSE).
