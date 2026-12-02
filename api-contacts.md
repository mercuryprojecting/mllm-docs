# Contacts

> Your leads/CRM. People who text the bot are added automatically.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## List contacts

`GET /v1/contacts`



Parameters:
- `limit` (query, integer): Max items (1–200, default 50).
- `offset` (query, integer): Skip this many items.
- `status` (query, string): Filter by status.
- `q` (query, string): Search name, phone, email, notes, tags.

Example:
```bash
curl https://your-mllm-url/v1/contacts?limit=20 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "list",
  "data": [
    {
      "id": 41,
      "object": "contact",
      "name": "Marcus Reed",
      "phone": "+17135550142",
      "email": "marcus@example.com",
      "status": "qualified",
      "tags": [
        "ceramic",
        "repeat"
      ],
      "notes": "Interested in: ceramic coating",
      "source": "imessage",
      "opted_in": true,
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

## Create a contact

`POST /v1/contacts`




Body:
- `name` (string): Full name.
- `phone` (string): E.164 format, e.g. +17135550142.
- `email` (string): Email.
- `status` (string): Lead status. One of: new, contacted, qualified, customer, lost, opted_out.
- `tags` (array): List of tags (or a comma-separated string).
- `notes` (string): Free-form notes.
- `opted_in` (boolean): They agreed to receive texts. Required before texting them first.

Example:
```bash
curl -X POST https://your-mllm-url/v1/contacts \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Marcus Reed",
    "phone": "+17135550142",
    "email": "marcus@example.com",
    "status": "qualified",
    "tags": [
      "ceramic",
      "repeat"
    ],
    "notes": "Interested in: ceramic coating",
    "opted_in": true
  }'
```

Response:
```json
{
  "id": 41,
  "object": "contact",
  "name": "Marcus Reed",
  "phone": "+17135550142",
  "email": "marcus@example.com",
  "status": "qualified",
  "tags": [
    "ceramic",
    "repeat"
  ],
  "notes": "Interested in: ceramic coating",
  "source": "imessage",
  "opted_in": true,
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0
}
```

## Get a contact

`GET /v1/contacts/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl https://your-mllm-url/v1/contacts/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 41,
  "object": "contact",
  "name": "Marcus Reed",
  "phone": "+17135550142",
  "email": "marcus@example.com",
  "status": "qualified",
  "tags": [
    "ceramic",
    "repeat"
  ],
  "notes": "Interested in: ceramic coating",
  "source": "imessage",
  "opted_in": true,
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0
}
```

## Update a contact

`PATCH /v1/contacts/{id}`

Send only the fields you want to change.

Parameters:
- `id` (path, integer): The id.

Body:
- `name` (string): Full name.
- `phone` (string): E.164 format, e.g. +17135550142.
- `email` (string): Email.
- `status` (string): Lead status. One of: new, contacted, qualified, customer, lost, opted_out.
- `tags` (array): List of tags (or a comma-separated string).
- `notes` (string): Free-form notes.
- `opted_in` (boolean): They agreed to receive texts. Required before texting them first.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/contacts/12 \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Marcus Reed"
  }'
```

Response:
```json
{
  "id": 41,
  "object": "contact",
  "name": "Marcus Reed",
  "phone": "+17135550142",
  "email": "marcus@example.com",
  "status": "qualified",
  "tags": [
    "ceramic",
    "repeat"
  ],
  "notes": "Interested in: ceramic coating",
  "source": "imessage",
  "opted_in": true,
  "created_at": 1764547200.0,
  "updated_at": 1764550800.0
}
```

## Delete a contact

`DELETE /v1/contacts/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl -X DELETE https://your-mllm-url/v1/contacts/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 41,
  "object": "contact",
  "deleted": true
}
```