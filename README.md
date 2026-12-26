# A little letter

## Run on your Mac (Node 20+)
    npm install
    npm run dev        # http://localhost:3000

## Your files (exact names, lowercase)
- `public/images/dishi.jpg`
- `public/audio/background.mp3` ("They Call This Love", a copy you obtained legally)

## GitHub
Create a **Private** repository (the letter has a phone number), then:

    git init && git add . && git commit -m "letter"
    git branch -M main
    git remote add origin https://github.com/YOUR_NAME/dishi-letter.git
    git push -u origin main

## Vercel
1. vercel.com > Add New > Project > import the repo.
2. Before deploying, add the environment variable `SITE_PASSWORD`.
3. Deploy. The browser asks for a username (type anything) and that password.

Without `SITE_PASSWORD` the live site stays locked. Changing it needs a redeploy.
A private repo does not make a Vercel site private; the password does.

## Notes
- iPhone ignores volume fades (play, pause and mute work).
- No analytics or messaging. Fonts load from Google Fonts.
