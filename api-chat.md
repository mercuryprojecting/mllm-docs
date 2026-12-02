# Chat

> Talk to the bot from anywhere: a website chat widget, another messaging channel, or a test script. Keep the returned conversation_id and send it back with each next message.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Send a message to the bot

`POST /v1/chat`

handoff=true means the bot passed the chat to a human. paused=true means a human has the chat and the bot didn't reply.


Body:
- `message` (string, required): What the customer said.
- `conversation_id` (integer): Continue an existing conversation. Omit to start a new one.
- `customer` (object): Optional {name, phone, email}. Matched to an existing contact by phone/email, else created.
- `channel` (string): Label for where it came from, e.g. "website". Default "api".

Example:
```bash
curl -X POST https://your-mllm-url/v1/chat \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "how much is a full detail?",
    "customer": {
      "name": "Marcus",
      "phone": "+17135550142"
    },
    "channel": "website"
  }'
```

Response:
```json
{
  "object": "chat_reply",
  "conversation_id": 88,
  "message_id": 502,
  "reply": "Our Signature Detail is $189: full interior and exterior. Want me to put you down for Saturday?",
  "handoff": false,
  "paused": false
}
```