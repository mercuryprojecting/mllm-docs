# Bot mode

> Switch between a sales bot and a support bot.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Get mode

`GET /v1/mode`




Example:
```bash
curl https://your-mllm-url/v1/mode \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "mode",
  "mode": "sales",
  "sales_goal": "sell"
}
```

## Set mode

`PUT /v1/mode`




Body:
- `mode` (string, required): Sales bot or support bot. One of: sales, support.
- `sales_goal` (string): Sales mode only: what a win is. One of: sell, book, leads.

Example:
```bash
curl -X PUT https://your-mllm-url/v1/mode \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "mode": "sales",
    "sales_goal": "sell"
  }'
```

Response:
```json
{
  "object": "mode",
  "mode": "sales",
  "sales_goal": "sell"
}
```