function validate(e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    const age = document.getElementById('age').value;
    const msgBox = document.getElementById('message');

    let message = '';

     if (Name === "") {
        message = 'Please enter your name';
        msgBox.style.color = 'grey';

     } else if (Birthday === '') {
        message = 'please enter your Birthdate';
        msgBox.style.color = 'red' ;

    } else if (number === '') {
        message= 'contact number should be of at lest 10 digit.';
        msgBox.style.color = 'blue' ;

    } else if (gender === '') {
        message= 'please enter your gender';
        msgBox.style.color = "yellow";
       
    } else {
        message = 'Login successful';
        msgBox.style.color = 'green';
    }

    msgBox.innerText = message;
}