// replacements
// {{reactorProfilePicture}}
// {{reactorName}}
// {{reactionEmoji}}
// {{memoryTitle}}

const dailyRecapReactionSection = `<table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0" border="0">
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
                                        <td><img src="{{reactorProfilePicture}}"
                                            width="32" height="32"
                                            style="display:block;outline:none;border:none;text-decoration:none;border-radius:9999px;border-width:2px;border-style:solid;border-color:rgb(203,213,225);object-fit:cover" />
                                        </td>
                                        <td style="width:100%">
                                          <p
                                            style="font-size:1rem;line-height:1;margin:0px;margin-left:0.5rem;display:block">
                                            {{reactorName}}</p>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <table width="100%" align="center" role="presentation" cellSpacing="0" cellPadding="0"
                                    border="0">
                                    <tbody style="width:100%">
                                      <tr style="width:100%">
                                        <td>
                                          <p style="font-size:1.125rem;line-height:1.75rem;margin:0px;margin-top:0.75rem">
                                            Left a {{reactionEmoji}} on your memory <span style="font-size:22px;line-height:1.75rem;margin:16px 0;margin-bottom:16px;font-weight:600;color:rgb(10,11,14)">{{memoryTitle}}</span></p>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </table>
                          </tr>
                        </tbody>
                      </table>`;

module.exports = dailyRecapReactionSection;
