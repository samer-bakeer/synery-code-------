استخدام الترجمة اليدوية (Manual Translation)

توضح هذه الصفحة كيف تستخدم الترجمة المكتوبة يدوياً بدون تعليقات داخل ملفات الكود.

الدوال المتاحة:
- `translate(key: string, locale?: 'en' | 'ar')`
  - ترجع النص المترجم للمفتاح المحدد. إذا لم يمرر `locale` فالقيمة الافتراضية هي `'en'`.
  - مثال: `translate('nav.home', 'ar')` => "الرئيسية"

- `useTranslation()` (هوك React)
  - يعيد `{ t }` حيث `t(key)` تعتمد على اللغة الحالية من `LanguageContext`.
  - مثال داخل مكون React:

    const { t } = useTranslation();
    return <h1>{t('hero.title')}</h1>

ملاحظات:
- جميع الترجمات مكتوبة يدوياً في `src/translations/index.ts`.
- لا توجد ترجمة آلية أثناء التشغيل؛ كل النصوص ثابتة ويمكن تعديلها يدوياً في الملف.
- لا تضع تعليقات في ملف الترجمات إن أردت أن تكون نظيفاً؛ هذا الملف يحتوي فقط على كائنات النصوص.

نموذج استدعاء يدوي في أي مكان (بدون React):

import { translate } from '@/translations';

console.log(translate('footer.description', 'ar'));


إذا تريد أن أغيّر أي نصوص يدوياً داخل `src/translations/index.ts` أقدر أعدلها لك — قل لي ما النصوص التي تريد تغييرها.