# V.V.M Electrical Trading LLC

## GitHub Pages-এ আপলোড

1. ZIP ফাইলটি Extract করুন। এই ফোল্ডারের ভিতরে `index.html` ও `assets` পাশাপাশি থাকবে।
2. GitHub repository-তে **Add file → Upload files** খুলুন।
3. Extract করা ফোল্ডারের ভেতরের সব ফাইল ও `assets` ফোল্ডার একসঙ্গে টেনে দিন। `index.html` যেন repository-র প্রথম স্তরে থাকে। ZIP বা বাইরের ফোল্ডার আপলোড করলে হবে না।
4. **Commit changes** চাপুন। পুরোনো সাইট আপডেট করলে আগে তার একটি ব্যাকআপ রাখুন। আগে থেকে কাস্টম ডোমেইন সেট করা থাকলে তার `CNAME` ফাইলটি রাখুন।
5. নতুন সাইটের জন্য **Settings → Pages → Deploy from a branch** বেছে নিন। যে branch-এ ফাইল রেখেছেন (সাধারণত `main`) এবং **/(root)** নির্বাচন করে **Save** দিন। আগেই Pages চালু থাকলে তার প্রকাশিত ফোল্ডারে ফাইল রাখলেই হবে।
6. প্রকাশ শেষ হলে Pages-এর দেওয়া ঠিকানা খুলুন। হোমপেজ, পণ্যের তালিকা, কোটেশন ও WhatsApp নম্বর দুটো দেখে নিন।

## অ্যানিমেশন

- হোমপেজে প্রতি ৫ সেকেন্ডে পণ্য বদলায়। মাউস পণ্যের ওপর রাখলেও অটোপ্লে চলবে। মাঝের Pause বা Play বাটন দিয়ে এটি নিয়ন্ত্রণ করা যায়।
- ফোন বা কম্পিউটারে Reduce Motion চালু থাকলে **Play animations** চাপলে এই ট্যাবে অ্যানিমেশন শুরু হবে।
- পপআপ খুললে স্লাইডশো সাময়িক থামবে। পপআপ বন্ধ করলে আবার চলবে, যদি আগে থেকেই Pause করা না থাকে।

## Site files

- `index.html` contains the home page, category section, shop information and contacts.
- `products.html` contains the catalogue and search.
- `app.js` contains the 23 products, six categories, slideshow and quote list.
- `motion.js` controls the WhatsApp popup, card motion and scroll effects.
- `style.css` and `motion.css` contain the responsive layout and animations.
- `assets/` contains local product artwork, logo, QR code, web fonts and license files.

No build step, external scripts, database or API key is required. All asset paths are relative. Open the extracted index.html for a quick local preview. A published site provides the same browser session across pages so quote selections can follow the visitor.

The floating WhatsApp button uses the contact choices in the quote form on each page. The primary number is +971 52 732 8986 and the alternate number is +971 52 654 2779. If these change, update both pages, the contact links, QR code and the defaults in app.js together. Opening WhatsApp prepares a draft. The visitor decides when to send it.
