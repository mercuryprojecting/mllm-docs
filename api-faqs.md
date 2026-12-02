# FAQ

> Questions and the exact answers the bot should give.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## List FAQ

`GET /v1/faqs`



Parameters:
- `limit` (query, integer): Max items (1–200, default 50).
- `offset` (query, integer): Skip this many items.
- `active` (query, boolean): Filter by active.

Example:
```bash
curl https://your-mllm-url/v1/faqs?limit=20 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "list",
  "data": [
    {
      "id": 3,
      "object": "faq",
      "question": "Do you come to me?",
      "answer": "Yes, anywhere in Greater Houston.",
      "active": true,
      "sort": 0,
      "created_at": 1764547200.0,
      "updated_at": 1764547200.0
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0,
  "has_more": false
}
```

## Create a faq

`POST /v1/faqs`




Body:
- `question` (string, required): The question.
- `answer` (string): Your exact answer.
- `active` (boolean): Inactive entries are ignored.
- `sort` (integer): Order.

Example:
```bash
curl -X POST https://your-mllm-url/v1/faqs \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Do you come to me?",
    "answer": "Yes, anywhere in Greater Houston.",
    "active": true
  }'
```

Response:
```json
{
  "id": 3,
  "object": "faq",
  "question": "Do you come to me?",
  "answer": "Yes, anywhere in Greater Houston.",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Get a faq

`GET /v1/faqs/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl https://your-mllm-url/v1/faqs/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 3,
  "object": "faq",
  "question": "Do you come to me?",
  "answer": "Yes, anywhere in Greater Houston.",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Update a faq

`PATCH /v1/faqs/{id}`

Send only the fields you want to change.

Parameters:
- `id` (path, integer): The id.

Body:
- `question` (string): The question.
- `answer` (string): Your exact answer.
- `active` (boolean): Inactive entries are ignored.
- `sort` (integer): Order.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/faqs/12 \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Do you come to me?"
  }'
```

Response:
```json
{
  "id": 3,
  "object": "faq",
  "question": "Do you come to me?",
  "answer": "Yes, anywhere in Greater Houston.",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Delete a faq

`DELETE /v1/faqs/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl -X DELETE https://your-mllm-url/v1/faqs/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 3,
  "object": "faq",
  "deleted": true
}
```