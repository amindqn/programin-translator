import * as yup from 'yup';

export const translationFormSchema = yup.object({
  sourceLanguage: yup.string().required('زبان مبدا را انتخاب کنید.'),
  targetLanguage: yup
    .string()
    .required('زبان مقصد را انتخاب کنید.')
    .notOneOf([yup.ref('sourceLanguage')], 'زبان مقصد باید با زبان مبدا متفاوت باشد.'),
  sourceCode: yup
    .string()
    .required('کد مبدا را وارد کنید.')
    .min(6, 'حداقل ۶ کاراکتر کد وارد کنید.'),
  instructions: yup.string().max(500, 'حداکثر ۵۰۰ کاراکتر توضیح می‌توان وارد کرد.').optional(),
});

export type TranslationFormSchema = yup.InferType<typeof translationFormSchema>;
