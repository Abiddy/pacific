import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const esc = (v: FormDataEntryValue | null) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set');
      return NextResponse.json({ error: 'Email is not configured' }, { status: 500 });
    }
    const resend = new Resend(process.env.RESEND_API_KEY);
    const formData = await req.formData();
    
    const firstName = esc(formData.get("first-name"));
    const lastName = esc(formData.get("last-name"));
    const email = esc(formData.get("email"));
    const phone = esc(formData.get("phone"));
    const vehicleMake = esc(formData.get("vehicle-make"));
    const vehicleModel = esc(formData.get("vehicle-model"));
    const vehicleYear = esc(formData.get("vehicle-year"));
    const vin = esc(formData.get("vin"));
    const insurance = esc(formData.get("insurance"));
    const subject = esc(formData.get("subject"));
    const message = esc(formData.get("message"));

    // Handle File Attachments
    const attachments = [];
    const fileFields = ["vinPicture", "damagedArea1", "damagedArea2"];
    
    for (const field of fileFields) {
      const file = formData.get(field) as File | null;
      if (file && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        attachments.push({
          filename: file.name,
          content: buffer,
        });
      }
    }

    const { data, error } = await resend.emails.send({
      from: 'Pacific Auto Body <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'Contactpacificab@gmail.com'],
      replyTo: String(formData.get('email') ?? ''),
      subject: `New Estimate Request: ${vehicleYear} ${vehicleMake} ${vehicleModel}`,
      attachments: attachments,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #000; border-bottom: 2px solid #eee; padding-bottom: 10px;">New Estimate Request</h2>
          
          <h3 style="color: #666; margin-top: 25px;">Customer Information</h3>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          
          <h3 style="color: #666; margin-top: 25px;">Vehicle Details</h3>
          <p><strong>Make:</strong> ${vehicleMake}</p>
          <p><strong>Model:</strong> ${vehicleModel}</p>
          <p><strong>Year:</strong> ${vehicleYear}</p>
          <p><strong>VIN:</strong> ${vin}</p>
          <p><strong>Insurance:</strong> ${insurance || 'Not provided'}</p>
          
          <h3 style="color: #666; margin-top: 25px;">Request Details</h3>
          <p><strong>Reason:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p style="background: #f9f9f9; padding: 15px; border-radius: 5px; border-left: 4px solid #ddd;">${message || 'No additional message provided'}</p>
          
          ${attachments.length > 0 ? `<p style="margin-top: 20px; font-style: italic;">Note: ${attachments.length} photo(s) attached to this email.</p>` : ''}
        </div>
      `,
    });

    if (error) {
      console.error('Resend Error:', error);
      return NextResponse.json({ error }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (err) {
    console.error('API Error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
