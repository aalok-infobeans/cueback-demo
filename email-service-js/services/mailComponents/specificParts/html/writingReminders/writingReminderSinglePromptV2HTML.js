// replacements
// <!--{{Prompt copy}}, {{Prompt image}}-->

const writingReminderHtmlSinglePromptV2 = `
    <table align="center" border="0" cellpadding="24px" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;max-width:600px;background-color:#ffffff;">
        <tbody>
            <tr>
                <td>
                    <p>
                        <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;">
                                    <tbody align="center">
                                        <tr align="center">
                                            <td align="center">
                                                <p style="text-align:center;max-width:400px;"><img src="http://cdn.mcauto-images-production.sendgrid.net/0483f951c0423ebe/0d6e5b64-160c-4656-b7df-d67bf2ab9e29/1221x217.png"style="text-decoration:none;width:100%;height:100%;object-fit:cover;"onerror="this.style.display='none'"/>
                                                </p>
                                                <p style="font-family: Lora;font-size: 22px;font-style: normal;font-weight: 500;line-height: 125%;letter-spacing: -0.22px;text-align:center;padding-left:24px;padding-right:24px;">to instantly save your response for:
                                                </p>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                    </p>
                    <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin:auto;background-color:#FFEEB1;border-radius:12px;padding:12px">
                        <tbody>
                            <tr>
                                <td>
                                    <!--prompt start-->
                                   <table width="100%" align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" style="max-width:400px;">
                                        <tbody>
                                            <tr>
                                                <td>
                                                    <div style="background-color:#ffffff;border-radius: 12px;border:solid;border-width:2px;border-color:#E2E4E9;overflow:hidden;box-shadow: 0px 6px 12px -6px rgba(46, 49, 62, 0.08), 0px 8px 24px -4px rgba(46, 49, 62, 0.04);">
                                                        <div style="
                                                        background-size: cover !important;
                                                        background-position: center;
                                                        padding-bottom: 42.8%;
                                                        background: linear-gradient(180deg, rgba(255, 255, 255, 0) 75%, #ffffff 100%),
                                                          url({{promptImage}}),
                                                          linear-gradient(
                                                            90deg,
                                                            #ceeefe 1.74%,
                                                            #eacff1 33.98%,
                                                            #f9e6d7 66.73%,
                                                            #edeffd 100%
                                                          );
                                                        background-position: center;
                                                        position: relative;
                                                        ">
                                                        </div>
                                                        <div style="text-align: center;display: grid;grid-auto-flow: row;padding-bottom:24px;">
                                                            <span style="font-family:Lora,serif;font-weight:400;font-size:22px;padding-bottom:24px;line-height:125%;margin-top:24px;color:#2E313E"><span style="color: white;font-size:0px">Prompt:</span><br> {{promptQuestion}}
                                                            </span>
                                                            <span><a href="{{promptUrl}}" target="_blank" style="p-x:16px;p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 16px;min-width:120px;border-radius:9999px;background-color:#0A0B0E;text-align:center;font-size:17px;color:#fff;"><span style="p-x:16px;p-y:12px;max-width:100%;display:inline-block;line-height:120%;font-weight:400;text-decoration:none;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9">Respond to Prompt</span></a>
                                                            </span>
                                                        </div>
                                                    </div>
                                                </td>
                                            <tr>
                                        </tbody>
                                   </table><!--prompt end-->
                                </td>      
                            </tr>
                        </tbody>
                    </table>
                    <p style="text-align:center;padding-top:12px;"><a href="{{promptUrl}}" target="_blank" style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;color:#4C5367;text-align:center;">Or, see Prompt on site</a>
                    </p>
                </td>
            </tr>
        </tbody>
    </table>`;

module.exports = writingReminderHtmlSinglePromptV2;
