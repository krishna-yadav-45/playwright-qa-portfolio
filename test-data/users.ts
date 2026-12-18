export const validUser = {
  username: process.env.APP_USER ?? 'standard_user',
  password: process.env.APP_PASSWORD ?? 'secret_sauce',
};

export const negativeLoginCases = [
  {
    name: 'locked out user',
    username: 'locked_out_user',
    password: 'secret_sauce',
    error: 'Sorry, this user has been locked out.',
  },
  {
    name: 'wrong password',
    username: 'standard_user',
    password: 'wrong_pass',
    error: 'Username and password do not match',
  },
  {
    name: 'empty username',
    username: '',
    password: 'secret_sauce',
    error: 'Username is required',
  },
  {
    name: 'empty password',
    username: 'standard_user',
    password: '',
    error: 'Password is required',
  },
];
