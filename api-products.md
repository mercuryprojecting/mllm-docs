# Products

> The catalog the bot sells from. Prices are quoted exactly as written.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`


## List products

`GET /v1/products`



Parameters:
- `limit` (query, integer): Max items (1–200, default 50).
- `offset` (query, integer): Skip this many items.
- `active` (query, boolean): Filter by active.

Example:
```bash
curl https://your-mllm-url/v1/products?limit=20 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "object": "list",
  "data": [
    {
      "id": 12,
      "object": "product",
      "name": "Signature Detail",
      "price": "$189",
      "category": "Detailing",
      "description": "Full interior + exterior, clay bar, wax",
      "researched_info": "",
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

## Create a product

`POST /v1/products`




Body:
- `name` (string, required): Product name.
- `price` (string): Display price, e.g. "$49.99" or "$30/mo". Empty = bot won't quote a price.
- `category` (string): Optional grouping.
- `description` (string): What it is. Leave empty and the bot researches it online (web lookup must be on).
- `active` (boolean): Inactive products are hidden from customers.
- `sort` (integer): Order; lowest first. The first active product is pitched first.

Example:
```bash
curl -X POST https://your-mllm-url/v1/products \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Signature Detail",
    "price": "$189",
    "category": "Detailing",
    "description": "Full interior + exterior, clay bar, wax",
    "active": true
  }'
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
  "researched_info": "",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Get a product

`GET /v1/products/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl https://your-mllm-url/v1/products/12 \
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
  "researched_info": "",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Update a product

`PATCH /v1/products/{id}`

Send only the fields you want to change.

Parameters:
- `id` (path, integer): The id.

Body:
- `name` (string): Product name.
- `price` (string): Display price, e.g. "$49.99" or "$30/mo". Empty = bot won't quote a price.
- `category` (string): Optional grouping.
- `description` (string): What it is. Leave empty and the bot researches it online (web lookup must be on).
- `active` (boolean): Inactive products are hidden from customers.
- `sort` (integer): Order; lowest first. The first active product is pitched first.

Example:
```bash
curl -X PATCH https://your-mllm-url/v1/products/12 \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Signature Detail"
  }'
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
  "researched_info": "",
  "active": true,
  "sort": 0,
  "created_at": 1764547200.0,
  "updated_at": 1764547200.0
}
```

## Delete a product

`DELETE /v1/products/{id}`



Parameters:
- `id` (path, integer): The id.

Example:
```bash
curl -X DELETE https://your-mllm-url/v1/products/12 \
  -H "Authorization: Bearer $MLLM_KEY"
```

Response:
```json
{
  "id": 12,
  "object": "product",
  "deleted": true
}
```