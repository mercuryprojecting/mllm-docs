# Settings fields

> All settings sections.

Base URL: `https://your-mllm-url`. Auth: `Authorization: Bearer mllm_live_...`

## business
- `name` (string): Business name. Used in the bot's intro.
- `tagline` (string): One line that sums up the business.
- `description` (string): What the business does and who it serves.
- `hours` (string): Opening hours, e.g. "Mon–Fri 9am–6pm".
- `location` (string): City / address.
- `service_area` (string): Where you serve or ship.
- `phone` (string): Business phone.
- `email` (string): Business email.
- `website` (string): Website URL.
- `extra` (string): Anything else the bot should know (promos, how ordering works...).
## policies
- `shipping` (string): Shipping & delivery policy.
- `returns` (string): Returns policy.
- `refunds` (string): Refund policy.
- `cancellations` (string): Cancellation policy.
- `payment` (string): Accepted payment methods.
- `other` (string): Warranty, guarantees, other policies.
## tone
- `assistant_name` (string): What the bot calls itself.
- `preset` (string): Voice.
- `style` (string): Direct tells the customer what it'll do; consultative asks first.
- `questions` (string): How often it asks questions.
- `push` (string): How hard it sells.
- `emojis` (string): Emoji use.
- `length` (string): Reply length.
- `sign_off` (string): Sign the first text with the assistant's name.
- `always_say` (string): Words/phrases to use, one per line.
- `never_say` (string): Words/phrases to never use, one per line.
- `examples` (string): 2–3 example exchanges showing exactly how it should sound. Most powerful setting.
- `custom` (string): Any other instructions about how it talks.
## sales
- `intro` (string): First-text intro. Placeholders: {business} {assistant} {tagline}.
- `intro_style` (string): How it opens when the customer texts first.
- `featured` (string): Main product/offer to pitch first.
- `how_to_buy` (string): How customers buy (link, store, etc). Empty = bot confirms the order and hands off to your team.
- `outreach` (string): Template for texting a contact first. Placeholders: {first_name} {name} {business} {assistant} {interest}.
- `objections` (string): How it handles 'not interested' / 'too expensive'.
- `collect_name` (string): Collect the customer's name.
- `collect_email` (string): Collect email (only at checkout, and only when how_to_buy is set).
- `collect_interest` (string): Save what they're interested in to the contact's notes.
## rules
- `goal` (string): Bot mode / goal. 'support' = support bot. Prefer PUT /v1/mode.
- `dos` (string): Things it should always do, one per line.
- `donts` (string): Things it should never do, one per line.
- `on_topic` (string): 'yes' = politely refuse anything unrelated to the business.
- `off_topic_message` (string): What it says to off-topic requests.
- `ask_first` (string): Ask before handing a chat to a human.
- `handoff_triggers` (string): Situations that may need a human, one per line.
- `offer_message` (string): How it offers a human.
- `handoff_message` (string): What it says when handing off.
## search
- `web_enabled` (string): Allow looking up product facts on the web.
- `sites_enabled` (string): Allow looking things up on your approved sites.
- `sites` (string): Approved websites, one per line.
- `auto_lookup` (string): Automatically look up factual questions before answering.
- `max_results` (integer): Results per lookup (2–6).
## model
- `temperature` (number): Creativity, 0.3 strict – 0.8 loose. Default 0.6.
- `memory_size` (integer): How much of the conversation the bot remembers. Default 8192.