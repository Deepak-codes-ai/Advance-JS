// // Assynchrnous porgraming
// console.log("hello");
// setTimeout(() => {
//   console.log("Hello1");
// }, 2000);

// console.log("Hello3");


// // Synchrnous programing :- Runs line by line

// console.log("Task 1");
// console.log("Task 2");
// console.log("Task 3");


// // callback hell

// setTimeout(() => {
//   console.log("Task 1");
//   setTimeout(() => {
//     console.log("Task 2");
//     setTimeout(() => {
//       console.log("Task3");
//     }, 1000);
//   }, 5000);
// }, 1000)


// // Promises--------------------
// let loginStatus = true

// let myPromise = new Promise((resolve, reject) => {
//   if (loginStatus) {
//     resolve({ status: 1, msg: "Login Done" })
//   } else {
//     reject({ status: 0, msg: "Login Failed" })
//   }
// }).then((resolve) => {
//   console.log(resolve);
// }).catch((err) => {
//   console.log(err);
// })

// let taskdone = ((taskNum, time) => {
//   return new Promise((res, rej) => {
//     setTimeout(() => {
//       console.log("Task", taskNum);
//       res()
//     }, time);
//   })
// })
// taskdone(1, 1000)
//   .then((res) => { taskdone(2, 2000) })
//   .then((res) => { taskdone(3, 3000) })


let doHomeWork = (subject) => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res(`${subject} homework Done!`)
    }, (1000));
  })
}

let finishedWork = async () => {
  let myTask = await doHomeWork("English")
  console.log(myTask);

}

finishedWork()