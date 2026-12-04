import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root=process.cwd(), out=path.join(root,'public'), domain='https://parimatch.center', affiliate='https://go.apswatchbracelet.com/parimatch-center', clarityId='z5d09ip6a0';
const langs=[
['ru','Русский','ru_RU'],['pl','Polski','pl_PL'],['en','English','en_US'],['pt','Português','pt_PT'],['uk','Українська','uk_UA'],['hi','हिन्दी','hi_IN'],['uz','O‘zbekcha','uz_UZ'],['kk','Қазақша','kk_KZ'],['tg','Тоҷикӣ','tg_TJ'],['de','Deutsch','de_DE'],['it','Italiano','it_IT'],['es','Español','es_ES'],['tr','Türkçe','tr_TR'],['az','Azərbaycanca','az_AZ'],['hy','Հայերեն','hy_AM'],['ro-MD','Română','ro_MD'],['fr','Français','fr_FR']
];
const L={
ru:{name:'Русский',bet:'Ставки',live:'Live',app:'Приложение',bonus:'Промокоды',login:'Вход',register:'Регистрация',read:'Открыть раздел',home:'Главная',why:'Что важно знать',steps:'Как это работает',compare:'Сравнение вариантов',faq:'Частые вопросы',cta:'Перейти на сайт Parimatch',updated:'Актуальная структура доступа и навигации',hero:'Центр доступа к Parimatch',lead:'Вход, приложение, зеркало, ставки и региональные версии: без лишних переходов и пож��q�^