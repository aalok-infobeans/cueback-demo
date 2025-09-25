const footerText = {
  SingleSection: ` <p
                    style="
                      font-family: Inter, sans-serif;
                      font-size: 15px;
                      line-height: 1.625;
                      margin: 16px 0;
                      margin-top: 0px;
                      margin-bottom: 0px;
                      white-space: normal;
                      color: rgb(76, 83, 103);
                      max-width: 600px;
                      margin: auto;
                    "
                  >
                    You are receiving this email from
                    <a
                      target="_blank"
                      style="
                        color: rgb(10, 77, 143);
                        text-decoration: none;
                        font-family: Inter, sans-serif;
                        font-size: 15px;
                      "
                      href="mailto:hello@mystoriesmatter.com"
                      >{{emailDisplayText}}</a
                    >
                    because you created an account on My Stories Matter. Click <a target="_blank"
              style="color:rgb(10,77,143);text-decoration:none" href="https://mystoriesmatter.com/settings">here</a> if you would like to manage your other email preferences. Click to <a target="_blank"
              style="color:rgb(10,77,143);text-decoration:none" href="{{unsubscribeETURL}}">unsubscribe</a> from {{emailType}}. Click to <a target="_blank"
              style="color:rgb(10,77,143);text-decoration:none" href="{{unsubscribeURL}}">unsubscribe</a> from all communications.
                  </p>`,
  MultiSection: ` <p
                    style="
                      font-family: Inter, sans-serif;
                      font-size: 15px;
                      line-height: 1.625;
                      margin: 16px 0;
                      margin-top: 0px;
                      margin-bottom: 0px;
                      white-space: normal;
                      color: rgb(76, 83, 103);
                      max-width: 600px;
                      margin: auto;
                    "
                  >
                    You are receiving this email from
                    <a
                      target="_blank"
                      style="
                        color: rgb(10, 77, 143);
                        text-decoration: none;
                        font-family: Inter, sans-serif;
                        font-size: 15px;
                      "
                      href="mailto:hello@mystoriesmatter.com"
                      >{{emailDisplayText}}</a
                    >
                    because you created an account on My Stories Matter. Click <a target="_blank"
              style="color:rgb(10,77,143);text-decoration:none" href="https://mystoriesmatter.com/settings">here</a> if you would like to manage your other email preferences. Click to <a target="_blank"
              style="color:rgb(10,77,143);text-decoration:none" href="{{unsubscribeURL}}">unsubscribe</a> from all communications.
                  </p>`,
};

module.exports = footerText;
