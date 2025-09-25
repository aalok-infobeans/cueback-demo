// replacements {{commentorProfilePic}}
// {{commentorName}}
// {{commentText}}
// {{appURL}}
// {{commentID}}
// {{memoryID}}

const commentSection = `
<!--Notif preview start-->
                                    <table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0" border="0">
                                            <tbody style="width:100%">
                                              <tr style="width:100%">
                                                <td align="right" style="margin:0px;padding:0px;"><img src="{{memoryImage}}" width="40" height="40"
                                                    style="display:block;outline:none;border:none;text-decoration:none;border-radius:0.5rem;border-width:2px;border-style:solid;border-color:rgb(203,213,225);object-fit:cover"/>
                                                </td>
                                                <td align="left" style="margin:0px;width:100%;padding:0px">
                                                  <p
                                                    style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;margin-top:8px;color:#2E313E;margin:0px;margin-left:0.25rem;display:block;">
                                                    On your memory:</p>
                                                  <p
                                                    style="font-family:Inter,sans-serif;font-weight:700;font-style:normal;font-size:19px;line-height:125%;color:#2E313E;margin:0px;margin-left:0.25rem;display:block;">
                                                    {{memoryTitle}}</p>
                                                </td>
                                              </tr>
                                            </tbody>
                                    </table>

<table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0" border="0">
                        <tbody style="width:100%">
                          <tr style="width:100%">
                            <table align="center" role="presentation" cellSpacing="0" cellPadding="0" border="0"
                              width="100%"
                              style="max-width:37.5em;margin-top:0.75rem;width:100%;border-radius:0.75rem;border-width:2px;border-style:solid;border-color:rgb(203,213,225);background-color:rgb(255,255,255);padding:1.5rem">
                              <tr style="width:100%">
                                <td>
                                  <table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0"
                                    border="0">
                                    <tbody style="width:100%">
                                      <tr style="width:100%">
                                        <td><img src="{{commentorProfilePic}}"
                                            width="32" height="32"
                                            style="display:block;outline:none;border:none;text-decoration:none;border-radius:9999px;border-width:2px;border-style:solid;border-color:rgb(203,213,225);object-fit:cover" />
                                        </td>
                                        <td style="width:100%">
                                          <p
                                            style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;margin:0px;margin-left:0.5rem;display:block;text-align:left;">
                                            {{commentorName}}</p>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0"
                                    border="0">
                                    <tbody style="width:100%">
                                      <tr style="width:100%">
                                        <td>
                                          <p style="font-family:Inter,sans-serif;font-weight:400;font-style:normal;font-size:19px;line-height:125%;line-height:125%;margin:0px;margin-top:0.75rem;text-align:left;">
                                            {{commentText}} <span style="font-size:17px"><a href="{{appURL}}/memories/{{memoryID}}">See more</a></span></p>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                 <table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0" border="0" style="margin-top:0.75rem">
                                  <tbody style="width:100%">
                                    <tr style="width:100%">
                                      <td align="right"><a href="{{appURL}}/memories/{{memoryID}}?commentID={{commentID}}" target="_blank" style="p-y:12px;line-height:100%;text-decoration:none;display:inline-block;max-width:100%;padding:12px 0px;min-width:120px;border-radius:9999px;border-width:2px;border-style:solid;border-color:#C1C3CA;background-color:rgb(243,245,247);text-align:center;color:rgb(76,83,103)"><span></span><span style="p-y:12px;max-width:100%;display:inline-block;line-height:120%;text-decoration:none;font-size:17px;font-family:Inter,sans-serif;text-transform:none;mso-padding-alt:0px;mso-text-raise:9px">Reply</span><span></span></a></td>
                                    </tr>
                                  </tbody>
                                </table>
                                </td>
                              </tr>
                            </table>
                          </tr>
                        </tbody>
                      </table>`;

module.exports = commentSection;
