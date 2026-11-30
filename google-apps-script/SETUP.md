# Connect RSVP & Wishes to Google Sheets

Sheet: https://docs.google.com/spreadsheets/d/14obkRbsRUWC5mqdq_tSTaEwvsBScQSd04LL3Gdzp-Vw/edit

1. Open the sheet → **Extensions → Apps Script**.
2. Delete everything in `Code.gs` and paste the contents of `google-apps-script/code.gs`. Save.
3. (Optional) Select `setupSheets` in the toolbar and click **Run**. Approve the permissions.
   This creates the **RSVP** and **Wishes** tabs with headers right away.
   If you skip it, they are created automatically on the first submission.
4. **Deploy → New deployment** → type **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web App URL (`https://script.google.com/macros/s/.../exec`).
6. The URL is hard-coded in `GOOGLE_SCRIPT_URL` in `src/config.ts`. If you create a new deployment, replace it there and push.

Tabs created:

| Tab     | Columns |
| ------- | ------- |
| RSVP    | Timestamp, Full Name, Phone, Attendance, No. of Guests, Note, Invited As |
| Wishes  | Timestamp, Name, Message, Invited As |

If you edit the script later: **Deploy → Manage deployments → Edit → Version: New version**, so the URL stays the same.
