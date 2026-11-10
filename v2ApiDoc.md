## 1. is-coupon  (coupon exits karta h ki nhi)

`GET /api/v2/metals/is-coupon`

---

## 2. apply cupon (apply cupon for purches metals)
```js
coupon ko apply karne ke liye purchage ke time par
```

`POST /api/v2/metals/apply-coupon`

---

## 2.1 apply cupon STATUS 
```js
coupon apply h ki nhi check karna 
```

`GET /api/v2/metals/apply-coupon`

---

## 3. metal Breakdown

`post /api/v2/metals/breakdown`

```josn
{
    "amount": 100,
    "metalType": "gold_22k"
}
```

```js
metalType: ["gold_24k", "gold_22k", "gold_18k", "silver", "platinum"];
```

---

## 4. Gold instant-buy (frontend same as before but path and backend logic changes)

`POST /api/v2/gold/instant-buy`

```josn
{
    "amount": 100,
    "caret": "22K"
}
```

```js
caret: ["24K", "22K", "18K"];
```

---

## 5. metal transactions

`POST /metals/all-metal-transactions?page=1&limit=20`

---

## 5. Gold instant-transactions-history

`POST /metals/transactions/:id/history`

```js
:id = transaction_id
```

---

## 6. invoice

`GET /metals/transactions/:id/invoice`

---


---


```js
npm install pdfkit date-fns
```