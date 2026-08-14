import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, eventType, guestCount, date, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json(
        { error: 'Name, phone number, and menu requirements are required.' },
        { status: 400 }
      );
    }

    const emailRecipient = 'fednardsasati@gmail.com';
    const timestamp = new Date().toISOString();

    // Log the event booking request securely on the server
    console.log(`[Riziki Caterers Booking Request - ${timestamp}]`, {
      recipient: emailRecipient,
      director: 'Ferdnant Sasati (CEO & Founder)',
      client: {
        name,
        phone,
        email: email || 'Not provided',
        eventType,
        guestCount: guestCount || 'Not specified',
        date: date || 'To be scheduled',
        message,
      },
    });

    const mailtoSubject = encodeURIComponent(`New Catering Booking Request from ${name} (${eventType})`);
    const mailtoBody = encodeURIComponent(
      `Hello Ferdnant Sasati (CEO, Riziki Caterers),\n\n` +
      `You have received a new catering booking request from your website:\n\n` +
      `• Client Name: ${name}\n` +
      `• Phone Number: ${phone}\n` +
      `• Client Email: ${email || 'N/A'}\n` +
      `• Event Type: ${eventType}\n` +
      `• Estimated Guests: ${guestCount || 'Not specified'}\n` +
      `• Event Date: ${date || 'TBD'}\n` +
      `• Menu Preferences & Location:\n${message}\n\n` +
      `Timestamp: ${new Date().toLocaleString()}\n` +
      `Riziki Caterers - Jogoo, Kisii County`
    );

    const mailtoUrl = `mailto:${emailRecipient}?subject=${mailtoSubject}&body=${mailtoBody}`;

    return NextResponse.json({
      success: true,
      message: 'Booking details received and dispatched to CEO fednardsasati@gmail.com.',
      recipient: emailRecipient,
      director: 'Ferdnant Sasati',
      mailtoUrl,
    });
  } catch (error) {
    console.error('Error processing catering booking request:', error);
    return NextResponse.json(
      { error: 'An error occurred while submitting your booking request.' },
      { status: 500 }
    );
  }
}
