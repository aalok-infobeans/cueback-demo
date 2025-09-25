// replacements
// {{memoryImage}}
// {{memoryTitle}}
// {{memoryPreview}}
// {{appURL}}
// {{memoryID}}
// {{fromUserName}}

const sharedMemorySection = `<table align="center" border="0" cellpadding="0" cellspacing="0" role="presentation" width="100%" style="margin:auto;background-color:rgb(241,245,249);border-radius:12px;margin-top:24px;padding:12px;">
                        <tbody>
                            <tr>
                                <td>
                                <p style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;color:#2E313E;">Your friend <span style="font-family:Inter,sans-serif;font-weight:700;font-style:normal;font-size:19px;line-height:125%;color:#2E313E;">{{fromUserName}}</span> shared a memory with you. Take&nbsp;a look!</p>
                                <p>
                                    <table width="100%" align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" style="max-width:264px;">
                                    <tbody style="width:100%">
                                      <tr style="width:100%">
                                        <td>  
                                        <table align="center" role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width:37.5em;box-sizing:border-box;height:100%;width:100%;overflow:hidden;border-radius:0.5rem;border-width:2px;border-style:solid;border-color:#C1C3CA;background-color:rgb(255,255,255);box-shadow: 0px 6px 12px -6px rgba(46, 49, 62, 0.12), 0px 8px 24px -4px rgba(46, 49, 62, 0.12);">
                                          <tr style="width:100%">
                                            <td>
                                              <div style="background: linear-gradient(90deg, rgb(206, 238, 254) 1.74%, rgb(234, 207, 241) 33.98%, rgb(249, 230, 215) 66.73%, rgb(237, 239, 253) 100%); height: 120px; width: 100%; max-width: 100%;">
                                                    <img  style="display: block; outline: none; border: none; text-decoration: none; height: 120px; width: 100%; object-fit: cover;background:url('{{memoryImage}}'), linear-gradient(90deg, rgb(206, 238, 254) 1.74%, rgb(234, 207, 241) 33.98%, rgb(249, 230, 215) 66.73%, rgb(237, 239, 253) 100%);background-size:cover;background-repeat:no-repeat;max-width:100%;max-height:100%;background-position:center;"/>
                                            </div>
                                              <table align="center" role="presentation" cellspacing="0" cellpadding="8px" border="0" width="100%" style="max-width:37.5em;box-sizing:border-box;overflow:hidden;padding-left:0.75rem;padding-right:0.75rem;padding-top:0.5rem;">
                                                <tr style="width:100%;">
                                                  <td align="center">
                                                    <p style="font-family:Inter,sans-serif;font-size:19px;font-style:normal;font-weight:600;line-height:125%;margin:0px;margin-bottom:0.25rem;">{{memoryTitle}}</p>
                                                    <p style="font-family:Inter,sans-serif;font-size:19px;font-style:normal;font-weight:400;line-height:125%;margin:0px">{{memoryPreview}}</p>
                                                    <p><a href="{{appURL}}/memories/{{memoryID}}" target="_blank" style="p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 16px;min-width:120px;border-radius:9999px;border-width:2px;border-style:solid;border-color:#C1C3CA;background-color:rgb(243,245,247);text-align:center;color:rgb(76,83,103)"><span></span><span style="p-y:12px;max-width:100%;display:inline-block;line-height:120%;text-decoration:none;font-size:17px;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9px">View memory</span><span></span></a></p>
                                                  </td>
                                                </tr>
                                              </table>
                                            </td>
                                          </tr>
                                        </table> <!--memory end-->                                       
                                      </td>
                                    </tr>
                                  </table>
                                  </p>
                                </td>
                            </tr>
                        </tbody>
                      </table>`;

module.exports = sharedMemorySection;
