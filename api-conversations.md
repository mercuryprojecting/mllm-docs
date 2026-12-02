# Conversations

> Every chat across iMessage, API and test.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## List conversations

`GET /v1/conversations`



Parameters:
- `status` (query, string): open | needs_human | closed
- `channel` (query, string): imessage | api | website | test ...
- `contact_id` (query, integer): Only this contact's chats.
- `limit` (query, integer): Max items.
- `offset` (query, integer): Skip items.

Example:
```bash
curl https://your-mllm-url/v1/conversations \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "list",
  "data": [
    {
      "id": 88,
      "object": "conversation",
      "contact_id": 41,
      "channel": "imessage",
      "status": "open",
      "bot_paused": false,
      "last_message": "Want me to put you down for Saturday?",
      "created_at": 1764547200.0,
      "updated_at": 1764550800.0
    }
  ],
  "total": 1,
  "limit": 50,
  "offset": 0,
  "has_more": false
}
```

## Get a conversation with messages

`GET /v1/conversations/{id}`

Message roles: user (customer), assistant (bot), human_agent (you).

Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl https://your-mllm-url/v1/conversations/88 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 88,
  "object": "conversation",
  "contact_id": 41,
  "channel": "imessage",
  "status": "open",
  "bot_paused": false,
  "last_message": "Want me to put you down for Saturday?",
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0,
  "messages": [
    {
      "id": 501,
      "role": "user",
      "content": "how much is a full detail?",
      "created_at": 1764547200.0
    },
    {
      "id": 502,
      "role": "assistant",
      "content": "Our Signature Detail is $189. Want me to put you down for Saturday?",
      "created_at": 1764547203.0
    }
  ]
}
```

## Update status / pause the bot

`PATCH /v1/conversations/{id}`



Parameters:
- `id` (path, integer): The id.

Body:
- `status` (string): Conversation status. One of: open, needs_human, closed.
- `bot_paused` (boolean): true = bot stops replying in this chat.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/conversations/88 \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "closed",
    "bot_paused": false
  }'
```

Response:
```json
{
  "id": 88,
  "object": "conversation",
  "contact_id": 41,
  "channel": "imessage",
  "status": "open",
  "bot_paused": false,
  "last_message": "Want me to put you down for Saturday?",
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0,
  "messages": [
    {
      "id": 501,
      "role": "user",
      "content": "how much is a full detail?",
      "created_at": 1764547200.0
    },
    {
      "id": 502,
      "role": "assistant",
      "content": "Our Signature Detail is $189. Want me to put you down for Saturday?",
      "created_at": 1764547203.0
    }
  ]
}
```

## Reply as a human

`POST /v1/conversations/{id}/messages`

Sends your message (over iMessage for iMessage chats) and pauses the bot in that chat.

Parameters:
- `id` (path, integer): The id.

Body:
- `content` (string, required): Your message.

Example:
```bash
curl -X POST https://your-mllm-url/v1/conversations/88/messages \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Hey Marcus, this is Logan, I can fit you in at 10am Saturday."
  }'
```

Response:
```json
{
  "id": 88,
  "object": "conversation",
  "contact_id": 41,
  "channel": "imessage",
  "status": "open",
  "bot_paused": false,
  "last_message": "Want me to put you down for Saturday?",
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0,
  "messages": [
    {
      "id": 501,
      "role": "user",
      "content": "how much is a full detail?",
      "created_at": 1764547200.0
    },
    {
      "id": 502,
      "role": "assistant",
      "content": "Our Signature Detail is $189. Want me to put you down for Saturday?",
      "created_at": 1764547203.0
    }
  ]
}
```