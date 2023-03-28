import sendgrid from '@sendgrid/mail'
import * as httpStatus from 'http-status';
import {NextApiRequest, NextApiResponse} from "next";

interface SendRequest extends NextApiRequest {
    body: {
        email: string,
        subject: string,
        name?: string,
        message?: string
    }
}

const apiKey: String | undefined = process.env.SENDGRID_API_KEY

if (typeof apiKey === "string") {
    sendgrid.setApiKey(apiKey);
}

export default async function sendEmail(req: SendRequest, res: NextApiResponse) {

    // console.log("REQ.BODY", req.body);
    const msg = {
        // to: `${req.body.email}`,
        to: "contact@chaindatax.com",
        from: "contact@chaindatax.com",
        subject: "new contact request",
        text: `${req.body.email}`,
        html: `<div>new request from ${req.body.name} ${req.body.email}, about ${req.body.subject}</div><div>${req.body.message}</div>`,
    }

    // console.log(JSON.stringify(msg, null, 4))
    try {
        await sendgrid.send(msg)
        return res.status(httpStatus.OK).json({success: true})

    } catch (error: any) {
        console.error("error sending email ", error);
        return res.status(error.statusCode || httpStatus.INTERNAL_SERVER_ERROR).json({error: error.message});
    }

    //
    // // console.log(msg)
    // sendgrid.send(msg).then(() => {
    //     console.log("email sent")
    // }).catch((error: any) => {
    //     console.error(error);
    //     return res.status(error.statusCode || httpStatus.INTERNAL_SERVER_ERROR).json({error: error.message});
    // })
    // return res.status(httpStatus.OK).json({success: true})
    // // return res.status(200).redirect("/?success=true");
}

