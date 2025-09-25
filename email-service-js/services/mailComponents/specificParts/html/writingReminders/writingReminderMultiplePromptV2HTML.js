// replacements
// <!--{{Prompt copy}}, {{Prompt image}}-->

const writingReminderHtmlMultiplePromptV2 = ` <table align="center" border="0" cellpadding="0" cellspacing="24px" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;padding-left:1rem;padding-right:1rem;background-color:#FFEEB1;">
        <tbody>
            <tr>
                <td style="text-align: center;">
                    <p style="font-family:Lora,Georgia,serif;font-style:normal;font-size:22px;line-height:125%;margin:16px 0;margin-bottom:16px;font-weight:500;color:#4D3C00;text-align:center;">We think you'll like:</p>
                    <p><img src="{{categoryEmoji1}}"style="text-decoration: none; height:64px; width:auto;margin-top:12px;"onerror="this.style.display='none'"/></p>
                    <p style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;color:#4D3C00">{{promptQuestion1}}</p>
                    <p><a href="{{promptUrl1}}" target="_blank" style="p-x:16px;p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 16px;min-width:120px;border-radius:9999px;background-color:#0A0B0E;text-align:center;font-size:17px;color:#fff;"><span></span><span style="p-x:16px;p-y:12px;max-width:100%;display:inline-block;line-height:120%;font-weight:400;text-decoration:none;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9px">Respond to Prompt</span><span></span></a></p
                </td>
            </tr>
        </tbody>
    </table> 
    <table align="center" border="0" cellpadding="4px" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;padding-left:1rem;padding-right:1rem;background-color:#FFEEB1;">
    <!--divider-->
        <tbody>
            <tr>
                <td>
                    <div style="border:solid;border-width:2px;border-color:#AD8700;">
                    </div>
                </td>
            </tr>
        </tbody>
    </table>
    <table align="center" border="0" cellpadding="0" cellspacing="24px" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;padding-left:1rem;padding-right:1rem;background-color:#FFEEB1;">
        <tbody>
            <tr>
                <td style="text-align: center;">
                    <p><img src="{{categoryEmoji2}}"style="text-decoration: none; height:64px; width:auto;margin-top:12px;"onerror="this.style.display='none'"/></p>
                    <p style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;color:#4D3C00">{{promptQuestion2}}</p>
                    <p><a href="{{promptUrl2}}" target="_blank" style="p-x:16px;p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 16px;min-width:120px;border-radius:9999px;background-color:#0A0B0E;text-align:center;font-size:17px;color:#fff;"><span></span><span style="p-x:16px;p-y:12px;max-width:100%;display:inline-block;line-height:120%;font-weight:400;text-decoration:none;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9px">Respond to Prompt</span><span></span></a></p
                </td>
            </tr>
        </tbody>
    </table>`;

module.exports = writingReminderHtmlMultiplePromptV2;
