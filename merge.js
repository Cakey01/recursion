const splitArr = (array) => {
  return [array.slice(0, Math.floor(array.length / 2)), array.slice(Math.floor(array.length / 2))]
}

const merge = (left, right) => {
  const merged = [];
  let l = 0;
  let r = 0;
  while (l < left.length && r < right.length) {
    if (left[l] <= right[r]) {
      merged.push(left[l]);
      l++;
    } else {
      merged.push(right[r]);
      r++;
    }
  }
  merged.push(...left.slice(l), ...right.slice(r));

  return merged;
}

const mergeSort = (array) => {
  if (array.length < 2) {
    return array;
  } else {
    const split = splitArr(array);
    const left = mergeSort(split[0])
    const right = mergeSort(split[1])
    return merge(left, right);
  }
}