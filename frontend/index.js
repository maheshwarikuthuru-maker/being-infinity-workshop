var users = [
  {
    "name": "John Doe",
    "gender": "Male",
    "image": "john.png"
  },
  {
    "name": "Jane Doe",
    "gender": "Female",
    "image": "jane.png"
  }
];

var curID = 0;

var userName = document.getElementById("user-name");
var userGender = document.getElementById("user-gender");
var userImage = document.getElementById("user-image");

function showUser() {
  userName.innerHTML = users[curID].name;
  userGender.innerHTML = users[curID].gender;
  userImage.src = users[curID].image;
}

function toggleUser() {
  curID = 1 - curID;
  showUser();
}
function randomUser() {
  fetch("https://randomuser.me/api/")
    .then(function(res) {
      return res.json();
    })
    .then(function(data) {
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");
        var userImage = document.getElementById("user-image");
        userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
        userImage.src = data.results[0].picture.large;
    })
    .catch(function(err) {
      console.log("error occured:" + err);
    });
}