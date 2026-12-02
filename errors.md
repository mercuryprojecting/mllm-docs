# Errors

> Error format.

Base URL: your MLLM server URL (dashboard → API & Keys). Auth: `Authorization: Bearer mllm_live_...`

| Status | type | Meaning |
|---|---|---|
| 400 | `invalid_request_error` | Missing/invalid field. `param` names the field. |
| 401 | `authentication_error` | Missing, invalid or revoked API key. |
| 404 | `not_found` | That object doesn't exist. |
| 409 | `lookup_disabled` | The action needs web lookup turned on. |
| 429 | `rate_limit_error` | Over 120 requests/minute for this key. Wait and retry. |
| 4xx | `outreach_error` | Text-first failed: not opted in, opted out, no phone, or iMessage not set up. |
| 503 | `ai_unavailable` | The AI server is offline. Check GET /v1/status. |