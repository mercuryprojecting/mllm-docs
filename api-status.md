# Status

> Check the bot is online before doing anything else.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Get bot status

`GET /v1/status`

state is ok, warn or down. ai_connected must be true for the bot to reply.


Example:
```bash
curl https://your-mllm-url/v1/status \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "status",
  "api_version": "1.0",
  "state": "ok",
  "ai_connected": true,
  "model": "mercury:12A",
  "imessage_enabled": true,
  "mode": "sales",
  "counts": {
    "conversations": 12,
    "needs_human": 1,
    "contacts": 9,
    "products": 3,
    "faqs": 5,
    "messages_today": 40
  }
}
```