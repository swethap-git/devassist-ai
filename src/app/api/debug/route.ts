export async function POST(req:Request) {
    console.log("Req",req);
    const body=await req.json();
    console.log("Body",body);
    const error=body.error;
    return Response.json({
        response:`
        Explanation:
        This error may happen because of undefined data.

        Possible Cause:
        API response not loaded properly.

        Suggested Fix:
        Use optional chaining or default values.

        Received Error:
        ${error}
        `,
    });
}