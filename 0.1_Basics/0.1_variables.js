const Account_id = 1234
let Account_Email = "example@gmail.com"
var AccountPassword = "password"
Account_city = "Karachi"
let Account_state;

// Account_id = 1

/*
dont use var, as it got issues wiht the scope, hence we tend to use let.
*/


Account_Email = "changed@gmail.com"
Account_city = "Lahore"
AccountPassword = "test"

console.table([AccountPassword, Account_Email, Account_city, Account_state])

