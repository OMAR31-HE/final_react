// countLabel(1, 'member') -> "1 member", countLabel(4, 'member') -> "4 members"
export function countLabel(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`;
}
