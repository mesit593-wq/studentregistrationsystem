
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;

    if (name === "" || email === "" || department === "") {
        document.getElementById("message").innerHTML =
            "Please fill all fields!";
    } 
    else {
        document.getElementById("message").innerHTML =
            "Registration Successful! Welcome " + name;
    }

});
