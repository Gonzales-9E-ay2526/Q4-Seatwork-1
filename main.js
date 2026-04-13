function checkLogin() {
  
    let Username = document.getElementById("username").value; 
    let Password = document.getElementById("pass").value;

    let correctUser = "Admin";
    let correctPass = "12345";

    let status = "";

    if (Username === "" || Password === "") {
        status = "empty";
    } else if (Username === correctUser && Password === correctPass) {
        status = "success";
    } else {
        status = "failed";
    }

    switch (status) {
        case "success":
            window.alert("Welcome " + Username + "!");
            break;
        case "failed":
            window.alert("Incorrect Username and/or Password.");
            break;
        case "empty":
            window.alert("Please fill in all fields.");
            break;
    }
}