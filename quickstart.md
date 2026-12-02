# Quickstart

> Set up and test the bot with curl.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`

## 1. Create an API key

In your MLLM dashboard open **API & Keys** and click **Create key**. Copy it now: it's only shown once. Your server URL is on the same page.

```bash
export MLLM_URL=https://your-mllm-url
export MLLM_KEY=mllm_live_your_key_here
```

## 2. Check the bot is online

Always start here. `ai_connected` must be `true` for the bot to reply.

```bash
curl https://your-mllm-url/v1/status \
  -H "Authorization: Bearer $MLLM_KEY"
```

## 3. Tell it about the business

Settings are grouped into sections. `PATCH` only the fields you want to change.

```bash
curl -X PATCH https://your-mllm-url/v1/settings/business \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"Gulf Coast Detailing","tagline":"Showroom shine, at your driveway","service_area":"Greater Houston"}'
```

## 4. Add a product

The bot only quotes products and prices you've added. Leave `description` empty and it researches the product online.

```bash
curl -X POST https://your-mllm-url/v1/products \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"Signature Detail","price":"$189","description":"Full interior + exterior, clay bar, wax"}'
```

## 5. Text the bot

Talk to it like a customer would. Pass the returned `conversation_id` to continue the same chat.

```bash
curl -X POST https://your-mllm-url/v1/chat \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{"message":"hey how much is a full detail?"}'
```

## 6. Teach it a better reply

Not happy with an answer? Send the reply you wanted. It's saved to training and used next time a customer says something similar.

```bash
curl -X POST https://your-mllm-url/v1/conversations/88/messages/502/feedback \
  -H "Authorization: Bearer $MLLM_KEY" \
  -H "Content-Type: application/json" \
  -d '{"better_reply":"Our Signature Detail is $189 and takes about 3 hours. Want me to put you down for Saturday?"}'
```