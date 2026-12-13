# DMOS Online → Offline Library

DMOS Online means the DMOS Online GPT plugin. This is a reviewed file/text handoff, with no account, network call or live synchronization in Offline.

## Single card

Ask the plugin for `LIBRARY COPY`. In Offline open Library → Paste DMOS card. Paste the full block once and choose Preview. The existing editor opens with Title, Category, Rules workspace, Content and source `DMOS Online`. Edit, cancel or Save. Preview and cancellation write nothing. Save creates a new Library entry in the campaign selected at Preview. Changing campaigns requires reopening the preview. Party and combat are untouched.

```text
DMOS-LIBRARY 1
Title: Bridge Warden
Category: NPC
Rules: Archivist

Role: guard captain
Goal: keep the bridge open.

AC: 16
HP: 32
```

The marker, English keys and rules values `Archivist`, `Sage`, `Oracle` are stable in every UI language. LF and CRLF work. Title/category/content may contain Unicode. Title: 1–150 characters; category: 1–50; body: 1–20,000. Empty content, missing headers, unsupported versions/rules and oversized input are rejected. Text is rendered literally, including HTML-like text. Original paragraphs and numerals remain intact.

نمونهٔ فارسی:

```text
DMOS-LIBRARY 1
Title: لارک، کمین‌گر ژرفا
Category: Monster
Rules: Archivist

لارک، کمین‌گر ژرفا
انسان‌نمای آبزی متوسط

AC: 16
HP: 110
سرعت: ۳۰ فوت؛ شنا ۴۰ فوت
STR 14 (+2) | DEX 18 (+4) | CON 16 (+3)

اکشن‌ها
خنجر قلاب‌دار: +7 برای اصابت؛ 1d6+4 آسیب سوراخ‌کننده.
```

## Structured batches

The separate DMOS Online inbox accepts `dmos-library` version 1 JSON with 1–50 records. Preview shows target campaign, create/update/skip controls and duplicate before/after text. Updates are explicit. Changing target campaign prevents applying duplicate matches from another campaign.

See [complete examples](examples/dmos-library.json) for PC, NPC, Monster, Encounter, Item, Location and Prompt records. Fields are `id`, `title`, `type`, `body`, `mode`, `source`, `provenance`; optional `artwork` has `prompt` and `references`. Artwork references are descriptive strings, not downloaded images. Upload/reuse images in Artwork & links after import.

PC records require explicit `mechanics` with `hp`, `maxHp`, `ac`, `level`, and all six `abilities`. Incomplete PCs are rejected instead of guessing a sheet. This structured PC import differs deliberately from the single Library card flow, which always stays in Library.

Prompt records and artwork prompts do not trigger generation. Copy the editable prompt to a chosen service and upload its result. Source edition and provenance are retained; importing never switches campaign rules.

## فارسی

در پلاگین GPT ‏DMOS Online فرمان `LIBRARY COPY` بخواهید. در کتابخانهٔ آفلاین، «چسباندن کارت DMOS» را باز کنید و بلوک کامل را بچسبانید. پیش‌نمایش همان ویرایشگر مدخل را باز می‌کند. تا ذخیره را نزنید چیزی نوشته نمی‌شود. با عوض‌شدن کارزار باید پیش‌نمایش را دوباره باز کنید. این مسیر به گروه و نبرد دست نمی‌زند.

سرآیندها و مقدار قواعد در همهٔ زبان‌ها ثابت‌اند. متن فارسی، بندها و رقم‌ها حفظ می‌شوند. برای دستهٔ چندتایی از صندوق ساختاریافته و نمونهٔ JSON استفاده کنید. به‌روزرسانی مورد تکراری فقط با انتخاب صریح انجام می‌شود. تصویر و همگام‌سازی زنده منتقل نمی‌شوند؛ تصاویر را بعداً محلی اضافه کنید.
