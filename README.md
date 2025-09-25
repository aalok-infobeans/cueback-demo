# backend-api

Backend API repository.

## Setting up

_`Node version`_
Backend is running with node version `v18.19.0` and npm `v10.2.3`

## Unit Testing

The project can be tested using the [JEST] test runner.

Run the following command to run tests

```sh
        $ npm test
```

### General approach to testing:

- Most of the business logic reside inside core/\*\* or the Usecase files
- Mocks can be created for services, repos, in order to avoid the actual functionality from getting
  executing. These mocks are found inside `_TestMocks_` folder
- Hence unit testing the functions in each core file is highest priority, followed by usecases
  Tests will go into `tests` folder, with corresponding sub folder structure as followed outside.
  Eg: `api/users/accounts/GetAccountUseCase.js` will have its unit tests in `tests/api/users/accounts/GetAccountUseCase.test.js`

### API Documentation

- API Documentation can be access through Basic Auth credential and url `http://localhost:8000/api-docs`
- Add new api in swagger documentation through `router.swagger.js` file  
  Eg `api/users/accounts/router.swagger.js`
-

### Developer guideline

- Never use `var`, use only `let` and `const` to define variables
- Use distructuring, option chaining
- Format document with Prettier-Code formatter
- Rules followed ESLint - airbnb
- Do regular npm audit
