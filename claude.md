# Use with Claude

> Connect MLLM to Claude.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`

## Connector
1. Dashboard → API & Keys → Create key.
2. Claude → Settings → Connectors → Add custom connector. URL: `https://your-mllm-url/mcp?key=mllm_live_...`
3. Enable MLLM in a chat.

## Tools
- `get_bot_status`: Get bot status
- `get_mode`: Get mode
- `set_mode`: Set mode
- `get_all_settings`: Get all settings
- `get_settings_section`: Get one section
- `update_settings_section`: Update a section
- `list_products`: List products
- `create_product`: Create a product
- `get_product`: Get a product
- `update_product`: Update a product
- `delete_product`: Delete a product
- `list_faqs`: List FAQ
- `create_faq`: Create a faq
- `get_faq`: Get a faq
- `update_faq`: Update a faq
- `delete_faq`: Delete a faq
- `list_contacts`: List contacts
- `create_contact`: Create a contact
- `get_contact`: Get a contact
- `update_contact`: Update a contact
- `delete_contact`: Delete a contact
- `research_product`: Re-research a product online
- `list_training_examples`: List training examples
- `add_training_example`: Add a training example
- `get_training_example`: Get a training example
- `update_training_example`: Update a training example
- `delete_training_example`: Delete a training example
- `give_reply_feedback`: Rate or fix a bot reply
- `export_training`: Export for fine-tuning
- `chat_with_bot`: Send a message to the bot
- `list_conversations`: List conversations
- `get_conversation`: Get a conversation with messages
- `update_conversation`: Update status / pause the bot
- `reply_as_human`: Reply as a human
- `text_contact_first`: Text a contact first