Repro for https://github.com/langchain-ai/langchainjs/issues/9519

## Repro

```bash
$ bun run ./src/gemini.ts
Cache created: projects/149240385104/locations/global/cachedContents/7030122041982320640
{
  input_tokens: 1532,
  output_tokens: 2015,
  total_tokens: 3547,
  input_token_details: {
    text: 1532,
    cache_read: 1524,
  },
  output_token_details: {
    text: 259,
    reasoning: 1756,
  },
}

$  bun run ./src/claude.ts
{
  input_tokens: 13,
  output_tokens: 364,
  total_tokens: 377,
  input_token_details: {
    cache_creation: 0,
    cache_read: 1729,
  },
}
```
