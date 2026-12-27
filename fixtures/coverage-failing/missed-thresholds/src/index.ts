export function sign(value: number): string {
  if (value < 0) {
    return "negative";
  }
  return "not negative";
}

export function untested(): string {
  return "no test calls this function";
}
