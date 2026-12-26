ALOK CHATWOOT EXTRACTOR V2.0
Brave / Chrome on Windows 11

INSTALL / UPDATE
1. Extract the ZIP into a permanent folder.
2. Open brave://extensions (Chrome: chrome://extensions).
3. Disable/remove the old V1 extension. Enable Developer mode.
4. Click Load unpacked and select alok-chatwoot-extractor-v2 (the folder containing manifest.json).
5. Pin the extension. Open your Chatwoot account dashboard and click its icon.

USE
1. Keep the original Chatwoot tab open and signed in. Click Connect to Chatwoot in the extractor.
2. Select WhatsApp, Messenger and Email inboxes. All accessible inboxes are initially checked, even custom ones. Correct each platform dropdown if required. Uncheck unrelated inboxes.
3. Choose Full conversation + message history, All statuses, All dates. Maximum default: 5000 TOTAL across selected inboxes. Start with 10 to check your installation.
4. Confirm you are authorized and click Start extraction. The list scan rotates through selected inboxes. It then retrieves older public messages for each conversation using pagination. Keep both tabs open; avoid closing or refreshing them. Pause/resume is in memory only.
5. Check message counts and History. Complete = history endpoint returned a terminal empty page after advancing, with no known missing seed messages or unknown privacy flags. No public messages / Partial / Failed = check Activity and error log. Retry incomplete histories when needed. It never claims complete if request failed.
6. Click View full chat for a transcript. Search and filter platform; table has 50 rows per page. Export Conversations + Chat Text CSV (one conversation per row, full transcript) or All Messages CSV (one message per row) or JSON backup. Export partial results at any time. For very long transcripts, prefer Messages CSV or JSON because spreadsheet cells have length limits. Import CSV in Google Sheets via File > Import. Use plain text columns for phone numbers and IDs.

SCOPE
Read-only same-origin GET using the existing application client if exposed, or ordinary same-origin authenticated fetch. No separate token, no password/cookie harvesting, no external server or database. No private notes, system activity or attachment downloads. Only public messages with explicit privacy flags; unknown flags are excluded and flagged. Email plain-text body preferred; HTML converted to text when available. Some messages may contain no text (e.g. attachment-only messages). Location is the stored city/country if present, never guessed or tracked. Phone/email are from contact data, when available. No direct Gmail/WhatsApp/Messenger access or recovery of deleted data. Date filter is last activity; selected full histories may include older messages. Platform classification can be manually corrected before extraction.

LIMITS
Maximum 5000 total is a cap, not a guaranteed count. Access depends on account role, inbox assignment, available history and Chatwoot version. If 401/403 appears, sign in and verify permission; no access bypass. Listing errors affect completeness; review log. Pagination can omit records if data changes or if server cursors are inconsistent. Large exports may take many requests and consume memory; use smaller batches if needed. Data remains in the dashboard memory until exported; there is no durable resume or restoration feature. Only authorized company users should export and store customer data. Avoid public sheet sharing.

VALIDATION
JavaScript syntax and mocked API tests passed (three channel types, privacy filtering, email body, pagination, contact fields, failure handling and CSV). Live Regent account not tested.
