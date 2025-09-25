const AppType = require('../../common/enumerations/AppType');
const Platform = require('../../common/enumerations/PlatformType');
const LanguageType = require('../../common/enumerations/LanguageType');

// Set/Update your tokens here
const tokens = {
  idToken:
    'eyJraWQiOiJiM3VpM1E3WWVUZVZzVzRVVEJYdmZCTmgxNFF2c1RmQmRjait0UFo4amtZPSIsImFsZyI6IlJTMjU2In0.eyJjdXN0b206YmlydGh5ZWFyIjoiMTk4MCIsInN1YiI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImNvZ25pdG86Z3JvdXBzIjpbIm1lbWJlcnMiXSwiZW1haWxfdmVyaWZpZWQiOnRydWUsImlzcyI6Imh0dHBzOlwvXC9jb2duaXRvLWlkcC5hcC1zb3V0aC0xLmFtYXpvbmF3cy5jb21cL2FwLXNvdXRoLTFfUjQ4aHZpM3o3IiwiY29nbml0bzp1c2VybmFtZSI6IjUwNmU0ZjJkLTBkYTctNDkzZi04MmNhLTAwZjEyM2M1NzM2OCIsImdpdmVuX25hbWUiOiJTYW50b3NoIiwib3JpZ2luX2p0aSI6IjRiYmJiNmZmLTNhMzUtNGZlYy05YWViLWMwYWY3MzMxMDVkMCIsImNvZ25pdG86cm9sZXMiOlsiYXJuOmF3czppYW06OjY1NTEyNzU0Njk3MTpyb2xlXC9Db2duaXRvX2RldmFwcGlkZW50aXR5QXV0aF9Sb2xlIl0sImF1ZCI6IjR1Zm9lZGQ0c28wanE5ajhmZDdrM29yb3VhIiwiZXZlbnRfaWQiOiI5MWJiOWQ4Yy1hZDVjLTQ4MzgtODMwZC04ZDc1ZTRkMDkyYmQiLCJ0b2tlbl91c2UiOiJpZCIsImF1dGhfdGltZSI6MTY2MDEzNzE2MCwibmFtZSI6IlNhbnRvc2ggUGFyYXRlIiwiZXhwIjoxNjYxMjU3MjUzLCJpYXQiOjE2NjEyNTM2NTMsImZhbWlseV9uYW1lIjoiUGFyYXRlIiwianRpIjoiMTBkMmM3ZGItZjU3Ni00YjI2LThiYmMtYWJlZWY5YmQyZDhmIiwiZW1haWwiOiJzYW50b3NoLnBhcmF0ZUBpbmZvYmVhbnMuY29tIn0.tO7hpeeyDqGNZECF-d8fHe_qfmUuYBxvdJvenZbQ4gQjPQcVh6rEdidifgelziamumTl7QCFqhQpHZyE90pW6wq1hAQZstmt9NfFpalte5Pb6KGx6wCgMEcIYyhS0ilghD8KM8HQn00ZlPixb4kYdOHEWwDTYZC6C2bO0Ccj-Avc9obMUhkSCaWvs8mOmoC4ZjDLvzrPHj0mmf_tUA35NyOwPws1r8_PMhksDRuVhgo6dWxH1hxlN28g2ipIep2C91sHthOdCFaXSWg_EYb9BPTVnmfYrdg0dk6U6ecrpw_oVJYTpdMapTH2zmy_OSraRW9EdcmorU7D43dJofx9KQ',
  refreshToken:
    'eyJjdHkiOiJKV1QiLCJlbmMiOiJBMjU2R0NNIiwiYWxnIjoiUlNBLU9BRVAifQ.yuAzKrUcgaPsejOyHK4YSxhiOXZeJgyVRl6yZ3q3-CkTnTq8-es3SsQ1OHL6_sFnNDoWTfIKERyZAQtJVOB1Tonu8yZa5XjTK8s9tITIXrEkyOhYlP6_h-Klwfr34ZfRxaZEypN8HRQ-XXiyJvMdCoefCgajYeWWRr2RUopb-CHo2JeoKXwq96t3CREDPg3aqx_6a2ljC6yjo19UqaNM5ro825g83zoGX7GHwGFXhJ7Sir3FVCG9BX_yuo4hvyDiVBpGqieqXZ5glHfszdSdf1blAubh-E5nCrNFykHpIyVgKoqq2vqM2spAPC_EmN0SIdXPLi5OH0N7VqW227ABbw.exG2SXHqTAxCOH3R.-NKCX4H7ho5TSm8M_c-OieYUkeNlZ3o20NhZtlulmsMRKE3ADxkdy3_ZP3X54eBgnMdyQGbwXpKURtOi0R6L6IwBPZNfeeYIEtrOyiZLj4RN0Ir0_9-mkR8c-yx6sWZOG-0IMKRz6Iu7t_JtJg6kslc7OseP8HJT6e4DHWVYFkwQ3Fu67lVXshSTuIWbpwCgJ-zRZkcp7BSXAU63rqIq8GypwHzSpPcrsJ3j5ktl_fTpfVcthlaIzDLj0s1t4aMflFuGtBDxdXLKU44lTNRjt9opGZWjwOegS4tDOUME-9OpLaMKaoql0ZUipLT8wX6RVdJoOZHdKN98UJYGoUua-557BPYF2wf_gRpgptCr-sE_JZhYkdcslNHYyyC6CL8JiBq4SeU4MTk8GfqBQZ_5JF5_zNmWZPvdtLT7LAfUg62RLO3XWO_KXWt_Q3MMUd9DooKvsl4lnqL8HksjrqBEML1JZecWZL8GuUyNH4e_7gGvy6_xNv0jQCHHtn4wJIu4cl-lBtAoZzLfIsqzVwsUNnPUySOFOCioY33mHZzWg4MHiAVf8J-6NLonEfa8XDn6fBtypQablhfW4U80UPqcmbCjc3RSG1Yq6_EOiMYdgYTT9veTDFbzDx3TpLdd18aaoULxxLKTK6jqNrMyFlDwP__UKaJz0p2_nVxmjCbcP4uqwLfxQyNuSuakqz_vfyZmCwWR11rT07njyMs2UMKnsn2bDRKdOT9qypoBEBnA-d3S3vt5IdN0eqvD_rzJ9PNtL7egA7wSR6lOgABI_Htw4ogu2Ca1YZEXD2h9-h7YHQ42OA1-3qmYkfJWtfFIDZ6phqhRSBBLAaBRsS3Eoh7nwqWxr7oYciBh8-f4kg2ps9OeshVgTvagxC96m4nyTU7-EGeex6IkjD9_rHhOub5TQJtltilsgjFtBjmfmGEN9Av-LpqkbGYXIhEcrs1qITMAWUbj_yk2Em8tQmx2RHTIShZOLCpgdlU1RzPDsoeisUVBPBywpmw_WuDCat6dlbThnNK_f9tGrAMk_BL-GioozSvkfVvODxj3QZqMLVNU4JuDbfR7XxUQRFwqjr2FkG6zMuTexPbreuqnyIyTvN3UFprMYgfUrobIm4u70Vl5gR4qfyQApngCqnVl-KlIjy2wK9HCEBK5OUiksv09dloi8jFkyDo6uNB_y8kIoWa2HEfDMnNEQl0rWWISD92zI9p05AR3tm7clUyacazUmPRReVTPd-IngL_F22-nmLCNmDMjzLb7jra10LE0Fcw6Isgowo76OQ3b_IQCUrLx_RgiHDlTfwADPBQyDx_5kIUdTRtj6LVqb_TGqE4zpj7VUhg.sIyq_OSFmwRTs7ANamb2qA',
};

const commonHeaders = {
  refreshtoken: tokens.refreshToken,
  platform: Platform.Web,
  apptype: AppType.Alumni,
  'Accept-Language': LanguageType.English,
  Accept: 'application/json',
};

const AddMemoryRequestObject = {
  subject: 'Pachmari Tour Part II',
  description: 'Pachmari Trip  Part II was awesome',
  isImage: true,
  isDigitalArchive: true,
  whoCanSee: 1,
  whoElseWasThere: true,
  location: 'Indore',
  isTag: false,
  allowComment: true,
  isCollaborator: false,
  promptType: 1,
  promptId: 1245,
  status: 1,
  mindpopId: 123,
  ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2022-07-08T10:23:50.078Z',
};

const UpdateMemoryRequestObject = {
  subject: 'Hills Tour updated',
  description: 'Hills trip was awesome',
  isImage: true,
  isDigitalArchive: true,
  whoCanSee: 1,
  whoElseWasThere: true,
  location: 'Indore',
  isTag: false,
  allowComment: true,
  isCollaborator: false,
  promptType: 1,
  promptId: 1245,
  status: 1,
  mindpopId: 123,
  ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
  date: '2022-07-08T10:23:50.078Z',
};
const UpdateMemoryStatusRequestObject = {
  ownerId: '506e4f2d-0da7-493f-82ca-00f123c57368',
  status: 2,
};

module.exports = {
  AddMemoryRequestObject,
  commonHeaders,
  tokens,
  UpdateMemoryRequestObject,
  UpdateMemoryStatusRequestObject,
};
