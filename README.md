# AI Under Lens (React)

```
npm install
npm run dev      # local
npm run build    # dist/ folder for hosting
```

Routes: / , /about/ , /research/ , /leadership/ , /yrp/ , /universities/ , /industry/ , /refer/ , /apply/ , /contact/

## Live करने से पहले
- `src/unseen.js` — FAQ के जवाब, dropdown options और एक कटी हुई line अस्थायी हैं।
- `src/assets/students.jpg` — screenshot से काटी गई photo है, असली file से बदलो।
- Forms कुछ भेजते नहीं, सिर्फ़ user के device पर record download करते हैं।
- Hosting पर सभी routes को index.html पर भेजना ज़रूरी है (Netlify: public/_redirects, Vercel: vercel.json शामिल हैं)।
