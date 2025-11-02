# bm3# راهنمای پروژه (Project Guide for Jules)

## ۱. هدف پروژه (Project Goal)

ساخت یک مینی‌اپ فارکستر (Farcaster Mini App) به نام "**BM**".
کاربران باید بتوانند یک دکمه را فشار دهند تا "حضور" خود را ثبت کنند ("BM" بزنند). این کار باید از طریق ارسال یک تراکنش بسیار کم‌هزینه (مثلاً 0.00001 ETH) به یک اسمارت کانترکت انجام شود.

## ۲. پشته‌ی فناوری (Tech Stack)

* **فرانت‌اند:** Next.js (TypeScript, App Router)
* **کتابخانه UI:** OnchainKit
* **بلاکچین:** Base Mainnet
* **دیپلوی:** Vercel

## ۳. نیازمندی‌های اسمارت کانترکت (Solidity)

* نام کانترکت: `BMContract`
* باید یک تابع `public payable` به نام `sendBM()` داشته باشد.
* **مهم:** تابع باید چک کند که مبلغ ارسالی **بزرگتر از صفر** باشد (`require(msg.value > 0, "BM must be > 0");`). (ما حداقل 0.001 ETH را نمی‌خواهیم).
* باید یک تابع `withdraw()` (فقط برای `owner`) برای برداشت وجوه جمع‌شده داشته باشد.
* باید یک Event به نام `BMSent(address user, uint256 amount)` منتشر کند.

## ۴. نیازمندی‌های فرانت‌اند (Next.js + OnchainKit)

* **فایل `app/layout.tsx`:**
    * باید `<OnchainKitProvider>` را با `miniKit={{ enabled: true }}` تنظیم کند.
    * باید `chain` را **فقط** روی `base` (از `wagmi/chains`) تنظیم کند. (فقط Base Mainnet).
* **فایل `app/page.tsx`:**
    * باید یک رابط کاربری ساده با عنوان "BM" و ظاهری مدرن (تم تیره) داشته باشد.
    * یک فیلد ورودی (input) برای مبلغ تراکنش (پیش‌فرض `0.00001` ETH).
    * یک کامپوننت `<TransactionButton>` از OnchainKit که تابع `sendBM()` را فراخوانی کند.
    * باید از `<SafeArea>` (از `onchainkit/minikit`) استفاده کند.

## ۵. لینک‌های مستندات رسمی (Official Guides)

* Farcaster Mini Apps: `https://docs.farcaster.xyz/miniapps/getting-started`
* OnchainKit: `https://onchainkit.xyz/docs`
* Base Network: `https://docs.base.org/`

## ۶. درس‌های آموخته شده (Critical Build Fixes)

Jules، پروژه‌ی قبلی ما به دلیل خطاهای Build در Vercel شکست خورد. لطفاً برای جلوگیری از تکرار آن، **حتماً** این اصلاحات را اعمال کن:

1.  **رفع خطای `ERESOLVE` (تداخل پکیج):**
    * یک فایل `vercel.json` در روت پروژه بساز و `installCommand` را روی **`npm install --force`** تنظیم کن.
2.  **رفع خطای `Module not found` (تداخل Webpack):**
    * فایل `next.config.mjs` را طوری تنظیم کن که پکیج‌های زیر را به `webpack` به عنوان **`external`** اضافه کند:
        * `@coinbase/onchainkit`
        * `wagmi`
        * `viem`
3.  **رفع خطای `react-native` (تداخل Webpack):**
    * در همان فایل `next.config.mjs`، پکیج‌های غیرضروری (`react-native-async-storage` و `pino-pretty`) را نادیده بگیر (Alias to `false`).
4.  **رفع خطای `TypeError` (کدنویسی):**
    * در هنگام نمایش خطا در `app/page.tsx`، هرگز از `error.shortMessage` استفاده نکن. **فقط از `error.message` استفاده کن.**
