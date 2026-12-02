# MLLM API

> Overview of the MLLM API.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`

- [Status](api-status.md): Check the bot is online before doing anything else.
- [Bot mode](api-mode.md): Switch between a sales bot and a support bot.
- [Settings](api-settings.md): Everything that shapes how the bot talks and sells. Sections: business, policies, tone, sales, rules, search, model. PATCH only the fields you want to change; see the field reference below.
- [Products](api-products.md): The catalog the bot sells from. Prices are quoted exactly as written.
- [FAQ](api-faqs.md): Questions and the exact answers the bot should give.
- [Contacts](api-contacts.md): Your leads/CRM. People who text the bot are added automatically.
- [Product research](api-research.md): 
- [Training](api-training.md): Teach the bot to sell and close better. Every customer message, the bot is shown the most relevant proven replies from this library and copies their approach. Add examples directly, or fix the bot's real replies with feedback. Export everything as JSONL to fine-tune a model later.
- [Chat](api-chat.md): Talk to the bot from anywhere: a website chat widget, another messaging channel, or a test script. Keep the returned conversation_id and send it back with each next message.
- [Conversations](api-conversations.md): Every chat across iMessage, API and test.
- [Text first (outreach)](api-outreach.md): Start an iMessage conversation with a contact. Only for contacts who agreed to receive texts (opted_in=true) and haven't texted STOP. With an inbound-first iMessage line, the contact must have texted you before.