// import { NextRequest, NextResponse } from 'next/server'

// export async function POST(request: NextRequest) {
//   try {
//     const { name, email, message } = await request.json()

//     // Validate the input
//     if (!name || !email || !message) {
//       return NextResponse.json(
//         { error: 'All fields are required' },
//         { status: 400 }
//       )
//     }

//     // Email validation
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
//     if (!emailRegex.test(email)) {
//       return NextResponse.json(
//         { error: 'Invalid email format' },
//         { status: 400 }
//       )
//     }

//     // Here you would typically:
//     // 1. Send an email using a service like SendGrid, Nodemailer, etc.
//     // 2. Save to a database
//     // 3. Send to a webhook
    
//     // For now, we'll just log the message and return success
//     console.log('Contact form submission:', {
//       name,
//       email,
//       message,
//       timestamp: new Date().toISOString()
//     })

//     // Simulate processing time
//     await new Promise(resolve => setTimeout(resolve, 1000))

//     return NextResponse.json(
//       { 
//         success: true, 
//         message: 'Thank you for your message! I\'ll get back to you soon.' 
//       },
//       { status: 200 }
//     )

//   } catch (error) {
//     console.error('Contact form error:', error)
//     return NextResponse.json(
//       { error: 'Something went wrong. Please try again later.' },
//       { status: 500 }
//     )
//   }
// }




import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email." }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Contact Message from ${name}`,
      html: `
        <h3>New Message via Portfolio Contact Form</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
      text: `
        Name: ${name}
        Email: ${email}

        Message:
        ${message}
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: "Message sent successfully!" });
  } catch (error) {
    console.error("Mail error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 }
    );
  }
}