export function lookup<T extends object>(record: T, key: string): T[keyof T] | undefined {
  if (Object.prototype.hasOwnProperty.call(record, key)) {
    return record[key as keyof T]
  }
  return undefined
}
