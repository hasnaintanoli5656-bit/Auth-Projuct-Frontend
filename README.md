# Stockroom – React frontend

Setup:
```
npm install
cp .env.example .env     # VITE_API_URL = your backend URL
npm run dev
```
Deploy: Vercel par import karein (Framework: Vite). `vercel.json` SPA routing handle karta hai.

## Admin kaise banayein
Backend mein role sirf database se set hota hai. MongoDB mein user ka `role` field `"admin"` kar dein, phir dobara login karein.

## Backend ke zaroori fixes
1. `src/routes/productRoute.js`: `productRoute.delete("delete", ...)` ko `productRoute.delete("/delete/:id", ...)` karein (abhi delete kaam nahi karta).
2. `src/controllers/userController.js` signup: `new User(body)` ki jagah sirf `{username, email}` lein, warna koi bhi signup par `role: "admin"` bhej kar admin ban sakta hai. `updateUser` mein bhi `role`/`password` block karein.
3. `src/controllers/productController.js`: `!body.stock` / `!body.price` se 0 reject hota hai; `body.stock === undefined` check karein.
4. `readUser`: response se `password`, `otp`, `forgetPassword` hata dein (`.select("-password -otp -otpExpire -forgetPassword")`).
5. `.env` kabhi share/commit na karein; MongoDB aur Gmail ke passwords aur JWT secret badal dein.
