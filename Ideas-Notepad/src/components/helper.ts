function sortArrayByProperty<T extends Record<string, any>>(array: T[], property: keyof T) {
  let trueArrays: T[] = []
  let falseArrays: T[] = []

  array.forEach((item: T) => (item[property] === true) ? trueArrays.push(item) : falseArrays.push(item))
  return trueArrays.concat(falseArrays)
}

export {
  sortArrayByProperty
}
