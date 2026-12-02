# Product research

> 

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## Re-research a product online

`POST /v1/products/{id}/research`

Looks the product up and saves a factual summary to researched_info. Requires web lookup.

Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl -X POST https://your-mllm-url/v1/products/12/research \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 12,
  "object": "product",
  "name": "Signature Detail",
  "price": "$189",
  "category": "Detailing",
  "description": "Full interior + exterior, clay bar, wax",
  "researched_info": "A full interior and exterior detail...",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```