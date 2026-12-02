# Training

> Teach the bot to sell and close better. Every customer message, the bot is shown the most relevant proven replies from this library and copies their approach. Add examples directly, or fix the bot's real replies with feedback. Export everything as JSONL to fine-tune a model later.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## List training examples

`GET /v1/training`



Parameters:
- `situation` (query, string): Filter by situation.

Example:
```bash
curl https://your-mllm-url/v1/training \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "list",
  "data": [
    {
      "id": 7,
      "object": "training_example",
      "situation": "price",
      "customer": "20 bucks is a lot for advil",
      "reply": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
      "note": "Breaks price into per-dose value, then closes.",
      "source": "manual",
      "active": true,
      "times_used": 12,
      "created_at": 1764547200.0,
      "updated_at": 1764547200.0
    }
  ],
  "total": 1,
  "by_situation": {
    "price": 1
  },
  "situations": {
    "greeting": "First message / greeting",
    "discovery": "Finding out what they need",
    "recommend": "Recommending a product",
    "price": "Price objection",
    "objection": "Other objection (not now, thinking about it...)",
    "closing": "Closing the sale",
    "product_question": "Product question",
    "follow_up": "Follow-up / re-engaging",
    "support": "Support / problem",
    "other": "Other"
  }
}
```

## Add a training example

`POST /v1/training`




Body:
- `situation` (string): When this example applies. Auto-detected if omitted. One of: greeting, discovery, recommend, price, objection, closing, product_question, follow_up, support, other.
- `customer` (string, required): What the customer says.
- `reply` (string, required): The ideal reply the bot should learn from.
- `note` (string): Optional: why this reply works (the bot reads this too).
- `active` (boolean): Inactive examples are ignored.

Example:
```bash
curl -X POST https://your-mllm-url/v1/training \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "situation": "price",
    "customer": "20 bucks is a lot for advil",
    "reply": "Totally get it. You'\''re paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
    "note": "Breaks price into per-dose value, then closes."
  }'
```

Response:
```json
{
  "id": 7,
  "object": "training_example",
  "situation": "price",
  "customer": "20 bucks is a lot for advil",
  "reply": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
  "note": "Breaks price into per-dose value, then closes.",
  "source": "manual",
  "active": true,
  "times_used": 12,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Get a training example

`GET /v1/training/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl https://your-mllm-url/v1/training/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 7,
  "object": "training_example",
  "situation": "price",
  "customer": "20 bucks is a lot for advil",
  "reply": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
  "note": "Breaks price into per-dose value, then closes.",
  "source": "manual",
  "active": true,
  "times_used": 12,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Update a training example

`PATCH /v1/training/{id}`



Parameters:
- `id` (path, integer): The id.

Body:
- `situation` (string): When this example applies. Auto-detected if omitted. One of: greeting, discovery, recommend, price, objection, closing, product_question, follow_up, support, other.
- `customer` (string): What the customer says.
- `reply` (string): The ideal reply the bot should learn from.
- `note` (string): Optional: why this reply works (the bot reads this too).
- `active` (boolean): Inactive examples are ignored.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/training/12 \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "reply": "Totally get it. You'\''re paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?"
  }'
```

Response:
```json
{
  "id": 7,
  "object": "training_example",
  "situation": "price",
  "customer": "20 bucks is a lot for advil",
  "reply": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
  "note": "Breaks price into per-dose value, then closes.",
  "source": "manual",
  "active": true,
  "times_used": 12,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Delete a training example

`DELETE /v1/training/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl -X DELETE https://your-mllm-url/v1/training/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 7,
  "object": "training_example",
  "deleted": true
}
```

## Rate or fix a bot reply

`POST /v1/conversations/{id}/messages/{message_id}/feedback`

The fastest way to train: review real chats, then thumbs-up good replies or send a better one. Saved straight into the training library.

Parameters:
- `id` (path, integer): The id.
- `message_id` (path, integer): The bot message (role assistant).

Body:
- `good` (boolean): true = save this reply as a good example.
- `better_reply` (string): What the bot should have said instead.
- `note` (string): Optional: why it's better.
- `situation` (string): Optional; auto-detected. One of: greeting, discovery, recommend, price, objection, closing, product_question, follow_up, support, other.

Example:
```bash
curl -X POST https://your-mllm-url/v1/conversations/88/messages/502/feedback \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "better_reply": "No pressure. Most people grab one now so it'\''s in the cabinet when they need it. Want me to set one aside?",
    "note": "Soft urgency instead of giving up."
  }'
```

Response:
```json
{
  "object": "feedback",
  "saved": true,
  "training_example": {
    "id": 7,
    "object": "training_example",
    "situation": "price",
    "customer": "20 bucks is a lot for advil",
    "reply": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?",
    "note": "Breaks price into per-dose value, then closes.",
    "source": "feedback",
    "active": true,
    "times_used": 12,
    "created_at": 1764547200.0,
    "updated_at": 1764547200.0
  }
}
```

## Export for fine-tuning

`GET /v1/training/export`

Returns JSONL, one chat-format example per line ({messages:[system,user,assistant]}). Use it to fine-tune (e.g. a LoRA) once you have a few hundred good examples.


Example:
```bash
curl https://your-mllm-url/v1/training/export \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "messages": [
    {
      "role": "system",
      "content": "You are a top-performing sales rep..."
    },
    {
      "role": "user",
      "content": "20 bucks is a lot for advil"
    },
    {
      "role": "assistant",
      "content": "Totally get it. You're paying for 50 fast-acting doses, about 40 cents each, and it handles back pain and headaches. Want me to grab you a bottle?"
    }
  ],
  "situation": "price"
}
```