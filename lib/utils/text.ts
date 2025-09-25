export function sanitizeCodeFence(output: string) {
  let result = output.trim();

  if (!result.length) {
    return result;
  }

  const fencePattern = /^```[\w-]*\s*\n([\s\S]*?)\n?```$/;
  const match = result.match(fencePattern);
  if (match) {
    result = match[1].trim();
  }

  // Handle cases where multiple fences exist; take first code block.
  if (!match && result.includes('```')) {
    const segments = result.split('```').map((segment) => segment.trim());
    for (const segment of segments) {
      if (!segment) continue;
      const lines = segment.split('\n');
      if (lines.length && /^[\w-]+$/.test(lines[0])) {
        lines.shift();
      }
      result = lines.join('\n').trim();
      if (result) break;
    }
  }

  return result;
}
