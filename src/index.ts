import { NeuroLink } from '@juspay/neurolink';
import * as dotenv from 'dotenv';
import * as readlineSync from 'readline-sync';
import * as fs from 'fs';
import * as path from 'path';

dotenv.config();

async function summarizeText(text: string, wordLimit: number) {
  const neurolink = new NeuroLink();

  console.log('\nGenerating summary...');
  const result = await neurolink.generate({
    input: {
      text: `Summarize the following text in around ${wordLimit} words:\n\n${text}`,
    },
    provider: 'googlevertex',
    model: 'gemini-2.5-flash',
  });

  return result.content;
}

async function main() {
  try {
    const filePath = path.join(__dirname, '../input.txt');
    const textToSummarize = fs.readFileSync(filePath, 'utf-8');
    console.log('Successfully read text from input.txt');

    const wordLimitInput = readlineSync.question('Please enter the word limit for the summary: ');
    const wordLimit = parseInt(wordLimitInput, 10);

    if (isNaN(wordLimit) || wordLimit <= 0) {
      console.error('Invalid word limit. Please enter a positive number.');
      return;
    }

    const summary = await summarizeText(textToSummarize, wordLimit);
    console.log('\n--- Summary ---');
    console.log(summary);
    console.log('--- End of Summary ---\n');
  } catch (error) {
    console.error('\nAn error occurred:', error);
  }
}

main();
