// replacements
// <!--{{Prompt copy}}, {{Prompt image}}-->

const writingReminderHtmlSinglePromptV1 = `
    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;background-color:#FFEEB1;">
        <tbody>
            <tr>
                <td>
                    <p>
                        <table align="center" border="0" cellpadding="12px" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;background-color:#FFEEB1;">
                                    <tbody>
                                        <tr>
                                            <td style="text-align: center;">
                                                <p><img src="http://cdn.mcauto-images-production.sendgrid.net/0483f951c0423ebe/5ee8d76a-db48-49a9-a48f-4dd93a4675a1/192x192.png"style="text-decoration: none; height:64px; width:auto; "onerror="this.style.display='none'"/></p>
                                                <p style="font-family:Lora,Georgia,serif;font-style:normal;font-size:32px;line-height:125%;font-weight:500;color:#4D3C00"><span style="font-size:0px;color: #ffeeb1;">Prompt:</span><br> {{promptQuestion}}</p>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                    </p>
                    <p style="max-width:600px;"><img src="{{promptImage}}"style="text-decoration:none;width:100%;height:240px;object-fit:cover;"onerror="this.style.display='none'"/>
                    </p>
                    <p>
                        <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;background-color:#FFEEB1;">
                                    <tbody align="center">
                                        <tr align="center">
                                            <td align="center">
                                                <p style="text-align:center;max-width:400px;"><img src="http://cdn.mcauto-images-production.sendgrid.net/0483f951c0423ebe/1263103c-aa61-4518-bd83-755efdb37341/1248x217.png"style="text-decoration:none;width:100%;height:100%;object-fit:cover;"onerror="this.style.display='none'"/>
                                                </p>
                                                <p style="font-family:Inter,sans-serif;font-weight:500;font-style:normal;font-size:23px;line-height:125%;color:#4D3C00;text-align:center;padding-left:24px;padding-right:24px;">to save your response instantly!
                                                </p>
                                                <p style="text-align:center;padding-top:32px;"><a href="{{promptUrl}}" target="_blank" style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;color:#4D3C00;text-align:center;">Or, see Prompt on site</a>
                                                </p>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                    </p>
                </td>
            </tr>
        </tbody>
    </table> `;

module.exports = writingReminderHtmlSinglePromptV1;
