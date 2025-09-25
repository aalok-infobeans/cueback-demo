// replacements : {{notificationSection}} - can be comment section, reply section or reaction section {{notificationFooterCountSection}}
// {{memoryTitle}} {{memoryImage}}
const dailyRecapWrapper = `<table align="center" border="0" cellpadding="12px" cellspacing="0" role="presentation" width="100%" style="margin-left:auto;margin-right:auto;width:100%;max-width:600px;padding-left:1rem;padding-right:1rem;background-color:#ffffff;border-bottom:solid;border-width:4px;border-color:#ABC1ED;">
            <tbody>
              <tr>
                <td style="text-align: center;">
                <p style="font-family:Lora,Georgia,serif;font-style:normal;font-size:22px;line-height:125%;font-weight:500;color:#0A0B0E;text-align:center;">You have unread notifications</p>
                  <p style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;margin-top:8px;color:#2E313E">Here's a peek:</p>
                  <table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin:auto;background-color:rgb(241,245,249);border-radius:12px;padding:12px">
                        <tbody>
                            <tr>
                                <td>
                                
                                    
                                    {{notificationSection}} 
                                    {{notificationFooterCountSection}}
                                    
                                    
                      <p><a href="https://mystoriesmatter.com/notifications" target="_blank" style="p-x:16px;p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 16px;min-width:120px;border-radius:9999px;background-color:#0A0B0E;text-align:center;font-size:17px;color:#fff;"><span></span><span style="p-x:16px;p-y:12px;max-width:100%;display:inline-block;line-height:120%;font-weight:400;text-decoration:none;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9px">See all notifications</span><span></span></a>
                        </p>
                                    
                                </td>
                            </tr>
                        </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
    </table>`;

module.exports = dailyRecapWrapper;
