// src/utils/transcriptParser.js
// Sends a PDF / image / DOCX file to the Anthropic API and returns
// a structured array of course objects.

import Anthropic from '@anthropic-ai/sdk';
import { annotateCourse } from './gpaUtils';

const client = new Anthropic({
  apiKey: process.env.REACT_APP_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true, // safe for personal / internal tools
});

const SYSTEM_PROMPT = `You are a high-school transcript parser.
Extract ALL course grade records from the provided document.
Return ONLY a valid JSON array — no markdown fences, no preamble, no trailing text.
Each element must have exactly these keys:
  "course"  : string  (course name as printed)
  "grade"   : string  (A+, A, A-, B+, B, B-, C+, C, C-, D+, D, D-, F, WP, WF, I, NM)
  "credits" : number  (semester credits; default 5 if not stated; use 2.5 for quarter courses)
  "year"    : number  (9, 10, 11, or 12 — infer from grade level header)
  "sem"     : number  (1 or 2 — infer from "Semester 1 / First Semester" vs "Semester 2 / Second Semester")
If a grade cannot be determined, use "NM". If year or sem cannot be determined, use 0.`;

/**
 * Convert a File to base64.
 */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Parse a transcript file via Claude.
 * @param {File} file
 * @returns {Promise<Array>} annotated course objects
 */
export async function parseTranscript(file) {
  const base64 = await fileToBase64(file);
  const mediaType = file.type || 'application/octet-stream';

  let contentBlock;

  if (mediaType === 'application/pdf') {
    contentBlock = {
      type: 'document',
      source: { type: 'base64', media_type: 'application/pdf', data: base64 },
    };
  } else if (mediaType.startsWith('image/')) {
    contentBlock = {
      type: 'image',
      source: { type: 'base64', media_type: mediaType, data: base64 },
    };
  } else {
    // For .docx and other binary types — send as document with fallback
    contentBlock = {
      type: 'document',
      source: { type: 'base64', media_type: 'application/pdf', data: base64 },
    };
  }

  const response = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 2048,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: [
          contentBlock,
          { type: 'text', text: 'Parse this transcript and return the JSON array.' },
        ],
      },
    ],
  });

  const text = response.content
    .map((b) => (b.type === 'text' ? b.text : ''))
    .join('')
    .replace(/```json|```/g, '')
    .trim();

  const parsed = JSON.parse(text);

  if (!Array.isArray(parsed)) throw new Error('Unexpected response format');

  return parsed.map((raw, i) => annotateCourse(raw, i));
}
