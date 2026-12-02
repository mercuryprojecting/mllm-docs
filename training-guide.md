# Train it to close

> Training examples and feedback.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`

Situations: greeting, discovery, recommend, price, objection, closing, product_question, follow_up, support, other

Add: `POST /v1/training`. Fix a reply: `POST /v1/conversations/{id}/messages/{message_id}/feedback`. Export: `GET /v1/training/export`.