# Text first (outreach)

> Start an iMessage conversation with a contact. Only for contacts who agreed to receive texts (opted_in=true) and haven't texted STOP. With an inbound-first iMessage line, the contact must have texted you before.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Text a contact first

`POST /v1/contacts/{id}/outreach`



Parameters:
- `id` (path, integer): The id.

Body:
- `message` (string): The text to send. Omit to use the sales.outreach template.

Example:
```bash
curl -X POST https://your-mllm-url/v1/contacts/12/outreach \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hey Marcus! It'\''s Ava with Gulf Coast Detailing, still want that ceramic coating quote?"
  }'
```

Response:
```json
{
  "object": "outreach",
  "contact_id": 41,
  "conversation_id": 88,
  "message": "Hey Marcus! ...",
  "sent": true
}
```