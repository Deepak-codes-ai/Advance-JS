// let user = {
//   username: "Deepak",
//   userEmail: "deepak@gmail.com",
//   userPhone: 9090909090
// }
// localStorage.setItem("User", JSON.stringify(user))

let getUserData = JSON.parse(localStorage.getItem("User"))
console.log(getUserData);
