# four-devisor-problem-in-js
This is a **classic divisor-counting problem** with an important mathematical shortcut 👍
Let’s solve it **efficiently** and **cleanly**.

---

## 🔍 Key Insight (Very Important)

A number has **exactly 4 divisors** **if and only if** it is of **one of these two forms**:

1. **p³**, where `p` is a **prime number**

   * Divisors: `1, p, p², p³`
2. **p × q**, where `p` and `q` are **distinct prime numbers**

   * Divisors: `1, p, q, p*q`

👉 This allows us to **avoid checking all divisors up to n**, which would be too slow.

---

## 🧠 Strategy

For each number `n` in `nums`:

1. Try to find **exactly two non-trivial divisors** (besides `1` and `n`)
2. If more than 2 are found → skip
3. If exactly 2 are found → add
   `1 + divisor1 + divisor2 + n` to answer

Time complexity stays **efficient** because we only check up to `√n`.

---

## ✅ JavaScript Solution

```js
var sumFourDivisors = function(nums) {
    let totalSum = 0;

    for (let n of nums) {
        let divisors = new Set([1, n]);

        for (let i = 2; i * i <= n; i++) {
            if (n % i === 0) {
                divisors.add(i);
                divisors.add(n / i);
            }
            if (divisors.size > 4) break;
        }

        if (divisors.size === 4) {
            for (let d of divisors) {
                totalSum += d;
            }
        }
    }

    return totalSum;
};
```

---

## 🧪 Example Walkthrough

### Example 1

```js
nums = [21, 4, 7]
```

* `21` → divisors `{1, 3, 7, 21}` → ✔ sum = 32
* `4` → `{1, 2, 4}` ❌
* `7` → `{1, 7}` ❌

**Output:** `32`

---

### Example 2

```js
nums = [21, 21]
```

Each `21` contributes `32`

**Output:** `64`

---

### Example 3

```js
nums = [1, 2, 3, 4, 5]
```

No number has exactly 4 divisors

**Output:** `0`

---

## ⏱️ Complexity

* **Time:** `O(n √m)` where `m ≤ 10⁵`
* **Space:** `O(1)` extra (small divisor set)

---


Just tell me! 😊
