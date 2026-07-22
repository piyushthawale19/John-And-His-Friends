/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  //Write your code here , just console.log
  arr
    .filter((item) => item.profession === "developer")
    .map((item) => console.log(item));
}

function PrintDeveloperbyForEach() {
  //Write your code here , just console.log
  arr.forEach((item) => {
    if (item.profession === "developer") {
      console.log(item);
    }
  });
}

function addData() {
  const newPerson = { id: 4, name: "lisa", age: "22", profession: "designer" };
  arr.push(newPerson);
  console.log(arr);
}

function removeAdmin() {
  //Write your code here, just console.log
  arr = arr.filter((item) => item.profession !== "admin");
  console.log(arr);
}

function concatenateArray() {
  //Write your code here, just console.log
  const newArray = [
    { id: 7, name: "ravi", age: "28", profession: "developer" },
    { id: 5, name: "kumar", age: "24", profession: "admin" },
    { id: 6, name: "lokesh", age: "28", profession: "manager" },
  ];
   arr = arr.concat(newArray);
  console.log(arr);
}
