import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import ejs from 'ejs';
import path from 'path';
dotenv.config();

const transporter = nodemailer.createTransport({
    host:process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    service: process.env.SMTP_SERVICE,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
}); 
// render ejs mail template

const renderEmailTemplate = async (templateName: string, data: Record<string, any>): Promise<string> => {
    const templatePath = path.join(process.cwd(), 'src', 'utils', 'libs', 'sendmail', 'templates', `${templateName}.ejs`);
    return ejs.renderFile(templatePath, data);
}
// send mail function
export const sendMail=async(to:string,subject:string,templateName:string,data:Record<string,any>)=>{
    try{
        const html = await renderEmailTemplate(templateName, data);
        await transporter.sendMail({
            from: process.env.SMTP_USER,
            to,
            subject,
            html,
        });
        console.log(`Email sent to ${to} with subject "${subject}"`);
        return true;
    }catch(err){
        console.error('Error sending email:', err);
        return false;
    }
}