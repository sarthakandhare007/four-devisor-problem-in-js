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
