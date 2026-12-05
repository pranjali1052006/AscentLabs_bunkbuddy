# Bunk Buddy

Bunk Buddy is a small, dependency-free attendance calculator. Enter the number of classes held and attended to see your attendance percentage instantly. At or above 75%, it shows how many classes you can safely miss; below 75%, it shows how many classes in a row you need to attend to recover.

## Run it

Open `index.html` in a modern browser. No install or build step is needed.

To run the calculation and input-validation tests, use Node.js 18 or newer:

```sh
node --test calculator.test.js
```

## Sample output

With **40 classes held** and **20 attended**, Bunk Buddy displays **50%** and:

> Attend the next 40 classes in a row to get back to 75%.

With **40 held** and **30 attended**, it displays **75%** and **0 classes can be safely bunked**. Empty, negative, fractional, or impossible totals are rejected. With no classes held, the percentage is shown as unavailable until a class has taken place.
