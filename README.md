# বাজার দর · Bazar Dor

বাংলাদেশের নিত্যপ্রয়োজনীয় পণ্যের দাম এক নজরে। পণ্য ও ক্যাটাগরি ব্রাউজ করুন, দাম ওঠানামা দেখুন এবং অ্যাকাউন্টে সাইন ইন করে বাজারভিত্তিক দাম তুলনা করুন।

[লাইভ সাইট](https://bazar-dor-five-mu.vercel.app)

## ফিচার

- প্রতিদিনের বাজারদর, বাংলা সংখ্যায় দাম ও পরিবর্তনের হার
- দাম সবচেয়ে বেশি বেড়েছে এবং কমেছে এমন ছয়টি করে পণ্য
- ক্যাটাগরি অনুযায়ী পণ্য এবং দামের সংখ্যাগত ক্রমে সাজানো
- সুরক্ষিত পণ্যের বিস্তারিত পেজে বাজারভিত্তিক সর্বনিম্ন, সর্বোচ্চ ও গড় দাম
- Better Auth দিয়ে ইমেইল ও পাসওয়ার্ড, Google ও GitHub সাইন ইন
- ব্যক্তিগত প্রোফাইল ও প্রদর্শিত নাম আপডেট
- মোবাইল, ট্যাবলেট ও ডেস্কটপ লেআউট, লোডিং skeleton ও বাংলা 404

## প্রযুক্তি

Next.js App Router, React, TypeScript, Tailwind CSS, daisyUI, Better Auth, SQLite, PostgreSQL এবং React Hot Toast।

## লোকাল সেটআপ

Node.js 24 বা নতুন সংস্করণ ব্যবহার করুন।

```sh
npm ci
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

`.env.example` থেকে `.env.local` তৈরি করুন। তৈরি করা মানটি `BETTER_AUTH_SECRET`-এ বসান। লোকাল SQLite-এর জন্য `DATABASE_URL` খালি রাখুন। এরপর চালান:

```sh
npm run db:migrate
npm run dev
```

[localhost:3000](http://localhost:3000)-এ অ্যাপ খুলুন।

## Production

1. Vercel-এর Node.js 24 runtime ব্যবহার করুন এবং production PostgreSQL database যুক্ত করুন।
2. Environment Variables-এ `DATABASE_URL`, `BETTER_AUTH_SECRET` এবং `BETTER_AUTH_URL` সেট করুন। শেষটির মান হবে production-এর HTTPS origin। নতুন production secret তৈরি করুন।
3. Production deploy করুন। Vercel-এর build command PostgreSQL schema প্রস্তুত করে। অন্য হোস্টে deploy করলে সেই database-এর connection string দিয়ে `npm run db:migrate` চালান।
4. Google ও GitHub অ্যাপের callback URL হিসেবে যথাক্রমে `<origin>/api/auth/callback/google` এবং `<origin>/api/auth/callback/github` যোগ করুন। প্রতিটি provider-এর client ID ও secret Vercel-এ যোগ করে redeploy করুন।

[Programming Hero-এর রেফারেন্স](https://github.com/ProgrammingHero1/B14-A7-Bazar-Dor) থেকে ডিজাইন, ছবি ও পণ্যের API নেওয়া হয়েছে।
