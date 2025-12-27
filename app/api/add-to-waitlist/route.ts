
import { google } from 'googleapis';
import { NextResponse } from 'next/server';

// This is the main function that will be executed when a POST request is made to this endpoint.
export async function POST(request: Request) {
  // Destructure the 'email' field from the JSON body of the request.
  const { email } = await request.json();

  // If the email is not provided, return a 400 Bad Request response.
  if (!email) {
    return NextResponse.json({ error: 'Email is required' }, { status: 400 });
  }

  try {
    // Authenticate with the Google Sheets API using the service account credentials.
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    // Create a new Google Sheets API client.
    const sheets = google.sheets({ version: 'v4', auth });

    // Retrieve the current values from the spreadsheet to determine the next available ID.
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: 'Sheet1!A:A', // Assuming the IDs are in column A of "Sheet1"
    });

    // Calculate the next ID based on the number of existing rows.
    const nextId = (response.data.values ? response.data.values.length : 0) + 1;

    // Append the new row to the spreadsheet with the next ID, email, and current timestamp.
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.SPREADSHEET_ID,
      range: 'Sheet1!A1', // Append to the first empty row in "Sheet1"
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[nextId, email, new Date().toISOString()]],
      },
    });

    // Return a 200 OK response if the row was added successfully.
    return NextResponse.json({ message: 'Successfully added to the waitlist!' });
  } catch (error: any) {
    // Log more specific error details to the server console for debugging.
    console.error('Error adding to the waitlist. Details:', {
      name: error.name,
      message: error.message,
      stack: error.stack
    });
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
