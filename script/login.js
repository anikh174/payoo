document.getElementById('login-btn').addEventListener('click', function(){
    //1- get the mobile number input
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    //2- get the pin input
    const pinInput = document.getElementById('input-pin');
    const pin = pinInput.value;
    console.log(pin);

    //match number & pin
if(contactNumber == '01518953763' && pin == '1234'){

    //if value true
    alert('Login Successful');

    window.location.assign('/home.html');
}
else{

    //if value false
    alert('Login Failed');
    return;
}
});