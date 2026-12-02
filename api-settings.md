# Settings

> Everything that shapes how the bot talks and sells. Sections: business, policies, tone, sales, rules, search, model. PATCH only the fields you want to change; see the field reference below.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Get all settings

`GET /v1/settings`




Example:
```bash
curl https://your-mllm-url/v1/settings \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "settings_bundle",
  "business": {
    "...": "..."
  },
  "tone": {
    "...": "..."
  }
}
```

## Get one section

`GET /v1/settings/{section}`



Parameters:
- `section` (path, string): business | policies | tone | sales | rules | search | model

Example:
```bash
curl https://your-mllm-url/v1/settings/business \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "settings",
  "section": "business",
  "name": "Gulf Coast Detailing",
  "tagline": "Showroom shine, at your driveway",
  "hours": "Mon–Sat 8am–6pm"
}
```

## Update a section

`PATCH /v1/settings/{section}`

Unknown fields and invalid enum values are rejected with a 400 that names the field.

Parameters:
- `section` (path, string): Section to update.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/settings/business \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gulf Coast Detailing",
    "tagline": "Showroom shine, at your driveway",
    "hours": "Mon–Sat 8am–6pm"
  }'
```

Response:
```json
{
  "object": "settings",
  "section": "business",
  "name": "Gulf Coast Detailing",
  "...": "..."
}
```