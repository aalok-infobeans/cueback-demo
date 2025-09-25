const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const LanguageType = require('../../common/enumerations/LanguageType');

// Set/Update your tokens here
const tokens = {
  idToken:
    'eyJraWQiOiJiM3VpM1E3WWVUZVZzVzRVVEJYdmZCTmgxNFF2c1RmQmRjait0UFo4amtZPSIsImFsZyI6IlJTMjU2In0.eyJjdXN0b206YmlydGh5ZWFyIjoiMTk4MCIsInN1YiI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImNvZ25pdG86Z3JvdXBzIjpbIm1lbWJlcnMiXSwiZW1haWxfdmVyaWZpZWQiOnRydWUsImlzcyI6Imh0dHBzOlwvXC9jb2duaXRvLWlkcC5hcC1zb3V0aC0xLmFtYXpvbmF3cy5jb21cL2FwLXNvdXRoLTFfUjQ4aHZpM3o3IiwiY29nbml0bzp1c2VybmFtZSI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImdpdmVuX25hbWUiOiJTYW50b3NoIiwib3JpZ2luX2p0aSI6ImEyMTc4YTZmLTQzODMtNDMxMi05NjQwLWQyODQwZDRjMWVhNyIsImNvZ25pdG86cm9sZXMiOlsiYXJuOmF3czppYW06OjY1NTEyNzU0Njk3MTpyb2xlXC9Db2duaXRvX2RldmFwcGlkZW50aXR5QXV0aF9Sb2xlIl0sImF1ZCI6IjR1Zm9lZGQ0c28wanE5ajhmZDdrM29yb3VhIiwiZXZlbnRfaWQiOiJkZDdiMzhhMi1kOWU0LTQ1NTAtOGM0Yy04MDg4ZWZjMzM1ZDciLCJ0b2tlbl91c2UiOiJpZCIsImF1dGhfdGltZSI6MTY1NzUzMTM3MSwibmFtZSI6IlNhbnRvc2ggUGFyYXRlIiwiZXhwIjoxNjU3NTM0OTcxLCJpYXQiOjE2NTc1MzEzNzEsImZhbWlseV9uYW1lIjoiUGFyYXRlIiwianRpIjoiZDViZGM3YWEtMWZmOC00ZGU4LTkzNjMtMzJjMWIwYzI3ZDFjIiwiZW1haWwiOiJzYW50b3NoLnBhcmF0ZUBpbmZvYmVhbnMuY29tIn0.bPe0NxBS2ifF-nTtoQOuRGENlUmZvWe6wmh_6fAKHKA9thbFU3Wp3xNFAcx6xPxjglQG_IY3fMVACFcht9a1ymtE0wQEV15Sy12nFaqp1GozJsYy5hnN0bqeSw8SJdCpT_WCpwi2UPF3vhNfwNF3msl_eWbOix_SQHi78Xz7wUOWlxa1kfqHW72bNXqWiu20xcPxUuTfklnYFTltNeZqlQWIgkISBuk01xjL_-LCQrL2P81bOjJuLCV344hqIeAKWx6yhJmI7VfutiHPli2Imtwrrrw80u9XrN0NBJGAM6j8cMElpBXtZfE5927rifUSnZlKhuXiZbF4ZGrwdJ7Z1Q',
  refreshToken:
    'ddeyJjdHkiOiJKV1QiLCJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAifQ.uu93ncNMJQuXOeYIHR1c0dgpU-O0OCZWZNIj2hRIqjL53nF8p-OmtDxWAt0eEaN2fHAK-YKU4z0FxoD_z80YLzfJFFkZwZWIQHjuqdFvsJ_TuYxO4cHLvhju4JWgWo84_PKoJ5dgHeru1ULiLWV2LWe1WEDov1smehAQvz65kJP9PyT0joeVhh56A44XG71mOSYiE1GDv99zF59oTrjhbHAtTid9yyvelozndekXdaUt0QpPrue_7wLJ1GABl26SfBMKjIF1ELq8tzjgT0KmZr1GyGgx47ZF-wGkog-EV6J07vlHj45aB_LhspKeunv4zams9jqiUqtnxbLzU500cQ.vDPUikuovFfqcI90.ZmPsbXj4XCfpHYLZ5ZF6gIcGO0ApuU--y9WdGrqE-alMdoHPU3ylpNE_tRLd0Uf9w1A3JRk5PckiKRtI8nu58kpkg3uIkWfB3sv_T9FBooYdzzve5w7EHyQME5yy5OPgUfVe9AUrZqGNOGGSttXRV4ZJ-ZPTGoATfa8VgFdLYvADGAKULzSUfUCRIN2XGd-f-ST6FJXbemudk_QuP-3Scby1go72lB_5sdIjuiSIh3pI4Pcy3eyICGndXOyM5LQrz-mwN6hk5ZvZ0bjEEri5AKOeUg1NPCer_Mg83l-11kpWeSrrAyrj8TWubT58LN8vpKuDkP4jRGKELWupXLabzYW91DG-g1w6d8_KvSnBEE6n8pz0LC55CFaB2BAwRpossHMo0DmH-bRglRi1Q0R7eIDq1vHXyTGK9A9FeZa34j0mTKkQ6XR3Ezk0Dcm0CSehHMf_EwZT-a06U0DxjU3b3BtD5nw3f1AwM9hqQtJSuo-5wo-wYuFb9s2jhC76q3MunCppThZO-IJwzimJb9b6yCdWnLh_U_8uzLgh30JupYFl-rTz4MDFypiTaRu2e02mCuwunzVkNBC02-w2JiXb5HiHMq5KB-JZKsLUshRnJiq1VO44CmBk2EypPsWr0F5wrdQuAwcr3p1dUYaKPRVSyBxlvN0nubc8yDtrsuGoO9AImkv2H_PgDj_xZZbabj9H4gSuiiEtojSOHmab-sIvYZyEMiZTLO26XBCwszSchfy8yj3VV8owdZWr9u6hXlJTPNxRVlzaoPCc7irNcfkrPQjgVw3UJoKup4fIX1AFsm9HvWx3gOn1xZFu7nZb-GonUJ3FvigTC8nBvv7WToBODXsYTQQQrJ5zzgurJN_ZVf0CEHHVaAW4w9PByr4baSDluiNfHcM8zmyHGz2bybee55wxYW7ZwEI4AJmEr09Jz5E0-YrKzE-DXLUT6IdeP2RusAJVcwfnoFHHkgHlX500xFiwSftXzyP0UAhEnFW6_wz24HnHm4V2ffjjZn0ccQUyPpEncIekxNgDZoLTu_VuZZJJJZ7LrvzSXagv1obZhC7BXGV9VwgLN8EdbTkC4xHXJwLD9GvI-m1ZkPj9pYrjYJFXP8_n2Z80sueFXg5li6WQwAxSG4FOsdT6o5-e5lrzYAA5uPwm3a3TQjqZN0_KPitd0hlF6K_O7uyit2wkZzomKxKCTAcl7igKc00N2dFva9_-VRV-JofDxaHdy01ZiUEnpx2ULGBrJT3zDvHh8aMMRgN7Q5-9SMMmUMW9rEjSY3dCJxODcjS6nQ05Mof05ON5l5OaPtPWNSgMpNbtYcYdHalksjTaslvbAXzzbsc.9SUZ85KDfvYliceMlcGKzw',
};

const userSignUpRequestObject = {
  email: 'madhavrajput.1996@gmail.com',
  password: 'Madhav@1997',
  firstName: 'Aarav',
  lastName: 'Rajput',
  birthYear: '1996',
};
const confirmSignUpRequestObject = {
  email: 'santoshparate2001@gmail.com',
  code: '208657',
};
const userSignInRequestObject = {
  email: 'santosh.parate@infobeans.com',
  password: 'Abc@1234',
};
const resendCodeRequestObject = {
  email: 'santosh.parate@infobeans.com',
};
const forgotPasswordRequestObject = {
  email: 'santoshparate@infobeans.com',
};
const confirmPasswordRequestObject = {
  email: 'santosh.parate@infobeans.com',
  verificationCode: '834088',
  newPassword: 'Abc@1234',
};
const commonHeaders = {
  refreshtoken: tokens.refreshToken,
  platform: Platform.Web,
  apptype: AppType.Alumni,
  'Accept-Language': LanguageType.English,
  Accept: 'application/json',
};

const userChangePasswordRequestObject = {
  email: 'madhavrajput.1996@gmail.com',
  password: 'Madhav@1996',
  newPassword: 'Madhav@1997',
};

const addCognitoUserRequestObject = {
  cognitoUid: 'C56A4180-65AA-42EC-A945-5FD21DEC0534',
  status: 'CONFIRMED',
  firstName: 'Rohit',
  lastName: 'Sharma',
  primaryEmail: 'rohit123@gmail.com',
};

module.exports = {
  userSignUpRequestObject,
  userChangePasswordRequestObject,
  confirmSignUpRequestObject,
  userSignInRequestObject,
  resendCodeRequestObject,
  forgotPasswordRequestObject,
  confirmPasswordRequestObject,
  commonHeaders,
  tokens,
  addCognitoUserRequestObject,
};
