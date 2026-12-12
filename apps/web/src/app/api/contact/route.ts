import { NextRequest, NextResponse } from 'next/server';
import { sendContactFormEmail } from '@/lib/email/resend';
import { createServiceClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, subject, message } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, subject, and message are required' },
        { status: 400 }
      );
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Input length validation
    if (name.length > 200 || subject.length > 500 || message.length > 10000) {
      return NextResponse.json(
        { error: 'Input too long' },
        { status: 400 }
      );
    }

    // Send the email
    await sendContactFormEmail({
      name,
      email,
      company: company || undefined,
      subject,
      message,
    });

    // Also log it as a ticket so contact-form submissions show up in the admin
    // inbox (/admin/tickets), not just email. Best-effort: never fail the
    // request if this insert errors (the email already went out).
    try {
      const supabaseAdmin = createServiceClient();

      // Link to a registered user if the sender matches one, so their ticket
      // sorts to the top of the inbox (same signal as inbound email).
      let userId: string | null = null;
      const { data: existingUser } = await supabaseAdmin
        .from('users')
        .select('id')
        .eq('email', email)
        .limit(1)
        .maybeSingle();
      if (existingUser) userId = existingUser.id;

      const ticketMessage =
        `From: ${name} <${email}>\n` +
        (company ? `Company: ${company}\n` : '') +
        `Subject: ${subject}\n\n` +
        message;

      const { error: ticketError } = await supabaseAdmin.from('feedback').insert({
        user_id: userId,
        user_email: email,
        type: 'question',
        status: 'new',
        message: ticketMessage,
        metadata: {
          source: 'contact_form',
          name,
          company: company || null,
          original_subject: subject,
          submitted_at: new Date().toISOString(),
        },
      });
      if (ticketError) {
        console.error('Contact form: failed to create ticket (non-fatal):', ticketError);
      }
    } catch (ticketErr) {
      console.error('Contact form: ticket insert threw (non-fatal):', ticketErr);
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
