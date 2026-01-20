const fibs = (n) => {
  let fib = [0];
  if (n > 1) {
    fib.push(1);
    for (let i = 2; i < n; i++) {
      fib.push(fib[i - 2] + fib[i - 1]);
    }
  }
  return fib;
}

const fibsRec = (n) => {
  const fib = [0];
  if (n === 1) {
    return fib;
  }

  const prev = fibsRec(n - 1);
  prev.forEach((number, i) => {
    const next = (prev[i] + prev[i - 1]) || 1;
    fib.push(next)
  })

  return fib; 
}