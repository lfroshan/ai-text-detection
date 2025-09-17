# API Testing Examples

## Test Health Endpoint

```bash
curl http://localhost:3000/api/v1/system-health
```

Expected Response:

```json
{
  "message": "system is up and running",
  "status": "200"
}
```

## Test AI Detection Endpoint

### Example 1: AI-like text

```bash
curl -X POST http://localhost:3000/api/v1/detect \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Furthermore, it is important to note that artificial intelligence technologies have demonstrated significant potential in various applications. Moreover, these systems can process large amounts of data efficiently. In addition, they provide consistent and reliable results across different scenarios."
  }'
```

### Example 2: Human-like text

```bash
curl -X POST http://localhost:3000/api/v1/detect \
  -H "Content-Type: application/json" \
  -d '{
    "text": "Honestly, I was kinda surprised when I saw the results - like, who wouldve thought that would work? Anyway, my friend Sarah told me about this thing last week and I decided to give it a shot. Pretty cool stuff!"
  }'
```

Expected Response Format:

```json
{
  "likely_ai": true,
  "confidence": 85,
  "rationale": "The text exhibits formal structure and transitional phrases typical of AI generation"
}
```

## Test Search Similar Content

```bash
curl -X POST http://localhost:3000/api/v1/search-similar \
  -H "Content-Type: application/json" \
  -d '{
    "query": "repetitive patterns"
  }'
```

Expected Response:

```json
{
  "query": "repetitive patterns",
  "results": [
    {
      "content": "Common characteristics of AI-generated text: - Repetitive sentence structures and patterns...",
      "metadata": {}
    }
  ]
}
```

## Error Testing

### Missing text field

```bash
curl -X POST http://localhost:3000/api/v1/detect \
  -H "Content-Type: application/json" \
  -d '{}'
```

Expected Response:

```json
{
  "error": "Missing text field in request body"
}
```

### Empty text

```bash
curl -X POST http://localhost:3000/api/v1/detect \
  -H "Content-Type: application/json" \
  -d '{"text": ""}'
```

Expected Response:

```json
{
  "error": "Text field cannot be empty"
}
```
