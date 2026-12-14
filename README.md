# DMOS Offline

[![Downloads](https://img.shields.io/github/downloads/1arvinma/dmosoffline/total)](https://github.com/1arvinma/dmosoffline/releases)
[![Feedback](https://img.shields.io/badge/Feedback-GitHub_Issues-aaca79)](https://github.com/1arvinma/dmosoffline/issues/new/choose)

**Your campaign, at your table.** An offline tabletop campaign manager for Windows and Android. Prepare your world, invite players and run a session from one workspace. Campaign play requires no account, server, AI service or internet connection.

[Downloads](https://github.com/1arvinma/dmosoffline/releases) · [Feedback](https://github.com/1arvinma/dmosoffline/issues/new/choose) · [Contributing](CONTRIBUTING.md) · [راهنمای فارسی](#راهنمای-فارسی)

## Built for the table

| Tool | What you can do |
| --- | --- |
| Table | Open party HP, resources and GM reminders, advance initiative, follow the active scene and autosave quick notes. |
| Party & invites | Create characters, share standalone forms, import DMOS JSON or 5e Companion `.cah`, and review automatic HP, AC and passive Perception. |
| Combat | Track initiative, conditions, spell slots, resources, concentration, death saves, hit dice and rests. |
| Session Board | Arrange scenes in Prepare, Ready and Played with drag-and-drop or Move controls. Activate a scene without imposing a fixed order. |
| Journal & Library | Keep searchable campaign records, import notes as notes/scenes, and preview cards copied from the DMOS Online GPT plugin. |
| Visual library | Store original images locally, reuse artwork across records, keep alternatives, crop, rotate and make tokens. |
| Maps & player display | Calibrate a grid, place linked tokens, measure and reveal areas. Show an approved player view in a desktop window or phone view, updating it explicitly. |
| Journal relationships | Open Journal → Relationships to connect people, places and scenes with labeled relationships, privacy flags and source attribution. |
| Local references | Search local PDFs; use Archivist (2014), Sage (2024) or Oracle (EverFlame) workspaces and optional content packs. |
| Everyday tools | Quick dice, device music controls, printable/shareable sheets, screenshot feedback and local procedural inspiration. |

English and Persian interfaces include right-to-left layout, a bundled font, independent digit/content-language settings. Display preferences preserve saved writing and original source rules.

## Get started

1. Install **Windows Setup** or the **Android APK** from [Releases](https://github.com/1arvinma/dmosoffline/releases). Source may contain work ahead of published downloads.
2. Choose your language in the first-run guide. The optional tour opens real controls without adding example records.
3. Create a campaign, choose its rules workspace, and add or invite characters.
4. Prepare Session Board scenes and Library references. Open **Table** when play begins.
5. Export a backup outside the app. Use a **full portable campaign package** to include original artwork.

Help and the tour remain available in Settings and the phone's More page. After an update, startup help explains that update. Ordinary launches stay quiet.

## Bring your content

**Party:** Export party from Table or Party. Import character files adds selected characters to the current party; campaign import creates a separate copy. Review GM annotations before sharing. [Party format](docs/PARTY-FILES.md) · [Companion import](docs/COMPANION-IMPORT.md).

**Notes:** Upload/drop text, Markdown or Journal JSON into Journal. Preview each item as a note, scene, both or skip. Android also receives shared note files. [Note import](docs/NOTE-IMPORT.md).

**DMOS Online:** Request `LIBRARY COPY` in the DMOS Online GPT plugin. In Library choose **Paste DMOS card**, paste the entire block, Preview, edit and Save. This creates only a Library entry and leaves party/combat unchanged. No live sync exists. [Format and examples](docs/DMOS-ONLINE-HANDOFF.md).

**Books:** Add PDFs in Books & rules or compatible ZIPs in Content packs. Keep originals for transfers. Use and share content you are entitled to use and share. [Content packs](docs/CONTENT-PACKS.md).

**Artwork:** Full portable packages contain originals; reduced packages contain smaller images and identify omitted originals. Existing JSON backups carry campaign records and references, but do not contain image binaries or book PDFs.

## Player display and artwork

Review each reveal before showing it. The player view receives a flattened approved image and public caption, excluding hidden tokens, unrevealed areas and GM tools. Desktop can open a separate player window; phones use Player View and **Return to DM desk**. Map edits stay private until **Update player screen** is pressed.

Artwork generation is explicit and optional. The prompt/upload workflow prepares editable text and reference choices. Copy the prompt to your chosen service and upload the result. It does not automatically generate images or call a provider.

## Saves and updates

Confirmed actions save locally; Table notes autosave after a short pause. Recovery snapshots, Undo and conflict warnings help protect changes. Unsubmitted forms remain drafts. Exports are not encrypted. Device loss, clearing app storage or uninstalling can remove local data; keep an external backup.

Close DMOS and install Windows updates over the existing installation. Android updates must retain the app identity and signing key; keep app storage intact. [Upgrade guide](docs/UPGRADING.md).

## Feedback and development

[Report a bug](https://github.com/1arvinma/dmosoffline/issues/new/choose) with your version, platform, expected behavior and reproduction steps. Screenshot feedback includes a preview: check campaign secrets before sending. The download badge includes repeat asset downloads and does not measure active players.

See [contribution guidelines](CONTRIBUTING.md), [community guidelines](CODE_OF_CONDUCT.md) and [security policy](SECURITY.md).

Prerequisites: Node 22+, Python 3.11+, PowerShell. Preparation downloads resources; prepared app files run offline.

```powershell
python -m pip install -r requirements.txt
python scripts/prepare_content.py --download
node scripts/prepare-viewer.cjs
node scripts/assemble.cjs
node scripts/serve.cjs
node --test tests/*.test.cjs
python scripts/audit_release.py
```

Supply an existing EF PDF with `--ef-pdf PATH`. Windows: run `node scripts/package-windows.cjs`, then compile `native/windows/installer.iss` with Inno Setup. Android: see `scripts/build-android.ps1` (JDK 17+, SDK platform 36, build-tools 35.0.0). Release identity and version metadata are in `release.json`.

## Credits and licenses

**EF Alpha Races / The EverChanging EverFlame** is original work in progress by **Quest LLC / quest.rasht**. **Artwork by Mopodraws.** EF content and artwork: CC BY 4.0; preserve both credits and identify adaptations.

Code: Unlicense. SRD 5.1 and SRD 5.2.1: CC BY 4.0. Vazirmatn: SIL Open Font License 1.1. Dependencies retain their separate licenses. [Attribution](ATTRIBUTION.md) · [EF license](content/EF-LICENSE.md).

---

## راهنمای فارسی

**کارزار شما، پشت میز شما.** DMOS مدیر کارزار رومیزی آفلاین برای ویندوز و اندروید است. جهان را آماده کنید، بازیکنان را دعوت کنید و جلسه را از یک فضای کار اجرا کنید. بازی به حساب، سرور، سرویس هوش مصنوعی یا اینترنت نیاز ندارد.

### ابزارهای بازی

| بخش | کاربرد |
| --- | --- |
| میز بازی | دسترسی سریع به جان، منابع و یادآوری‌های گرداننده، نوبت نبرد، صحنهٔ فعال و یادداشت خودکارذخیره‌شونده. |
| گروه و دعوت | ساخت شخصیت، فرم مستقل بازیکن، ورود JSON و خروجی `.cah` برنامهٔ 5e Companion؛ بررسی محاسبهٔ جان، زره و ادراک منفعل. |
| نبرد | پیگیری ابتکار عمل، وضعیت، جایگاه افسون، منابع، تمرکز، نجات مرگ، تاس جان و استراحت. |
| تابلوی جلسه | مرتب‌کردن صحنه‌ها در آماده‌سازی، آماده و بازی‌شده با کشیدن یا کنترل جابجایی. اجرای صحنه ترتیب اجباری ایجاد نمی‌کند. |
| دفتر و کتابخانه | نگهداری مرجع و یادداشت، ورود یادداشت به‌عنوان صحنه، جست‌وجوی کارت و پیش‌نمایش خروجی پلاگین GPT ‏DMOS Online. |
| کتابخانهٔ دیداری | نگهداری اصل تصاویر روی دستگاه، استفادهٔ مشترک، نسخه‌های دیگر، برش، چرخش و ساخت توکن. |
| نقشه و نمای بازیکن | تنظیم شبکه، توکن پیوندخورده، سنجش فاصله و مه؛ نمایش تصویر تأییدشده با به‌روزرسانی دستی. |
| رابطه‌ها | پیوند افراد، مکان‌ها و صحنه‌ها با رابطهٔ نام‌دار، وضعیت خصوصی و منشأ محتوا. |
| کتاب‌ها | جست‌وجوی PDF محلی و فضای آرشیویست ۲۰۱۴، سیج ۲۰۲۴ یا اوراکل EverFlame؛ افزودن کتاب و بستهٔ سازگار. |
| ابزارهای روزانه | تاس سریع، کنترل موسیقی دستگاه، چاپ و اشتراک برگه، بازخورد با تصویر اختیاری و ایده‌ساز محلی. |

رابط فارسی راست‌به‌چپ، فونت همراه و چیدمان راست‌به‌چپ دارد. زبان رابط، زبان محتوای کارزار و شکل اعداد مستقل‌اند. تغییر نمایش، نوشتهٔ ذخیره‌شده و قواعد منبع را بازنویسی نمی‌کند.

### شروع کار

۱. نصب ویندوز یا APK اندروید را از [انتشارها](https://github.com/1arvinma/dmosoffline/releases) دریافت کنید. ممکن است کد مخزن از فایل منتشرشده جلوتر باشد.

۲. در راهنمای اولین اجرا زبان را انتخاب کنید. گردش آموزشی کنترل واقعی را باز می‌کند و دادهٔ نمونه اضافه نمی‌کند.

۳. کارزار بسازید، فضای قوانین را انتخاب و شخصیت‌ها را بسازید یا دعوت کنید.

۴. صحنه‌ها را روی تابلو و مرجع‌ها را در کتابخانه آماده کنید. هنگام بازی به میز بروید.

۵. بیرون از برنامه پشتیبان بگیرید. برای انتقال تصاویر، بستهٔ کامل قابل‌انتقال کارزار را انتخاب کنید.

راهنما و آموزش همیشه در تنظیمات و بخش «بیشتر» گوشی در دسترس‌اند. پس از به‌روزرسانی فقط تغییرات آن به‌روزرسانی نمایش داده می‌شوند. اجرای معمول پنجرهٔ راهنما باز نمی‌کند.

### ورود و انتقال محتوا

**گروه:** خروجی گروه از میز یا گروه، فایل قابل ورود می‌سازد. ورود فایل شخصیت موارد انتخابی را به گروه فعلی می‌افزاید؛ ورود کارزار نسخهٔ جدا می‌سازد. پیش از اشتراک، یادداشت خصوصی گرداننده را بررسی کنید. [فرمت گروه](docs/PARTY-FILES.md) و [ورود Companion](docs/COMPANION-IMPORT.md).

**یادداشت:** متن، مارک‌داون یا JSON دفتر را بارگذاری یا رها کنید. هر مورد را به یادداشت، صحنه، هردو یا ردکردن اختصاص دهید. اندروید یادداشت اشتراکی را هم می‌پذیرد. [راهنمای یادداشت](docs/NOTE-IMPORT.md).

**DMOS Online:** در پلاگین GPT ‏DMOS Online فرمان `LIBRARY COPY` بخواهید. در کتابخانه «چسباندن کارت DMOS» را بزنید، بلوک کامل را بچسبانید، پیش‌نمایش و ویرایش کنید و ذخیره کنید. این مسیر فقط مدخل کتابخانه می‌سازد و شخصیت یا شرکت‌کنندهٔ نبرد اضافه نمی‌کند. همگام‌سازی زنده وجود ندارد. کلیدهای فرمت و مقادیر قواعد انگلیسی و ثابت‌اند. [فرمت و نمونه‌ها](docs/DMOS-ONLINE-HANDOFF.md).

**کتاب و تصویر:** PDF را از کتاب‌ها و ZIP سازگار را از بسته‌های محتوا وارد کنید. اصل فایل را برای انتقال نگه دارید؛ فقط محتوایی را استفاده یا به اشتراک بگذارید که حق آن را دارید. بستهٔ کامل کارزار اصل تصاویر را دارد؛ بستهٔ کوچک‌تر تصاویر کم‌حجم و برچسب حذف اصل را دارد. پشتیبان JSON شامل داده و ارجاع کارزار است؛ باینری تصویر و PDF کتاب را در خود ندارد.

### نمایش بازیکن و ساخت تصویر

آشکارسازی را پیش از نمایش بررسی کنید. نمای بازیکن تصویر نهایی و توضیح عمومی را می‌گیرد؛ ابزار گرداننده، توکن پنهان و ناحیهٔ زیر مه نشان داده نمی‌شوند. در رایانه پنجرهٔ جدا برای نمایشگر دیگر باز کنید. در گوشی نمای بازیکن و «بازگشت به میز گرداننده» را به کار ببرید. ویرایش نقشه تا زدن «به‌روزرسانی صفحهٔ بازیکن» خصوصی می‌ماند.

ساخت تصویر خودکار نیست. ابزار پرامپت، متن و مرجع قابل ویرایش آماده می‌کند؛ آن را به سرویس دلخواه ببرید و نتیجه را بارگذاری کنید. در این مسیر درخواست ساخت تصویر به سرویس فرستاده نمی‌شود.

### ذخیره و به‌روزرسانی

کار تأییدشده محلی ذخیره می‌شود؛ یادداشت سریع میز پس از مکث کوتاه ذخیره می‌شود. نسخهٔ بازیابی، واگرد و هشدار تعارض به حفاظت از داده کمک می‌کنند. فرم تأییدنشده پیش‌نویس است. خروجی‌ها رمزگذاری نشده‌اند. پاک‌کردن داده، حذف برنامه یا از دست‌رفتن دستگاه ممکن است دادهٔ محلی را حذف کند؛ مرتب بیرون از برنامه پشتیبان بگیرید.

برنامه را ببندید و نصب تازه را روی نصب قبلی اجرا کنید. در اندروید شناسه و امضا باید یکسان بمانند؛ دادهٔ برنامه را پاک نکنید. [راهنمای ارتقا](docs/UPGRADING.md).

### بازخورد، توسعه و اعتبار

در [گزارش مشکل](https://github.com/1arvinma/dmosoffline/issues/new/choose) نسخه، دستگاه، نتیجهٔ مورد انتظار و مراحل تکرار را بنویسید. بازخورد داخل برنامه تصویر اختیاری با پیش‌نمایش دارد؛ رازهای کارزار را بررسی کنید. شمارندهٔ دریافت، دانلود فایل‌ها با احتساب تکرار است و تعداد بازیکنان فعال نیست.

توسعه به Node 22+، Python 3.11+ و PowerShell نیاز دارد. فرمان‌های آماده‌سازی و آزمون در بخش انگلیسی بالا آمده‌اند. آماده‌سازی منابع و وابستگی‌ها اینترنت می‌خواهد؛ برنامهٔ آماده آفلاین کار می‌کند. [مشارکت](CONTRIBUTING.md)، [اصول جامعه](CODE_OF_CONDUCT.md) و [سیاست امنیت](SECURITY.md) را ببینید.

**EF Alpha Races / The EverChanging EverFlame** اثر در حال توسعهٔ **Quest LLC / quest.rasht** است. **تصویرسازی: Mopodraws**. محتوا و تصویر EF با CC BY 4.0 ارائه می‌شوند؛ اعتبار هر دو را حفظ و تغییرات را مشخص کنید.

کد برنامه Unlicense، منابع SRD 5.1 و SRD 5.2.1 با CC BY 4.0 و فونت وزیرمتن با SIL OFL 1.1 هستند. وابستگی‌های دیگر مجوز خود را دارند. [اعتبارها](ATTRIBUTION.md) و [مجوز EF](content/EF-LICENSE.md).
