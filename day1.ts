import { readFileSync } from 'fs';

function readFileLines(filePath: string): string[] {
  try {
    const fileContent = readFileSync(filePath, 'utf-8');
    return fileContent.split('\n');
  } catch (error) {
    console.error(`Error reading file: ${error}`);
    throw error;
  }
}

const parseInput = (input: string): {direction: string, count: number} => {
  return {direction: input.charAt(0), count: parseInt(input.slice(1))};
}

const inputs = readFileLines('day1.data');

let zeroes = 0;
let value = 50;

inputs.forEach(i => {
  let { direction, count } = parseInput(i);
  count = count % 100;
  value = direction === 'R' ? value + count : value - count;
  if (value < 0) {
    value += 100;
  } else if (value > 99) {
    value -= 100;
  }
  if (value === 0) {
    zeroes += 1;
  }
});

console.log(`answer = ${zeroes}`);